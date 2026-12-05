"""Coordinator and runtime data for the Bosch Dishwasher integration."""

from __future__ import annotations

import asyncio
import contextlib
from dataclasses import dataclass, field
from datetime import datetime, timedelta
import logging
from typing import Any

from aiohomeconnect.client import Client as HomeConnectClient
from aiohomeconnect.model import (
    ArrayOfEvents,
    CommandKey,
    Event,
    EventKey,
    EventMessage,
    EventType,
    GetSetting,
    HomeAppliance,
    OptionKey,
    ProgramKey,
    SettingKey,
    Status,
    StatusKey,
)
from aiohomeconnect.model.error import (
    HomeConnectError,
    TooManyRequestsError,
    UnauthorizedError,
)
from aiohomeconnect.model.program import EnumerateProgram, ProgramDefinitionOption

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import (
    DataUpdateCoordinator,
    UpdateFailed,
)
from homeassistant.util import dt as dt_util

from .const import (
    API_DEFAULT_RETRY_AFTER,
    BSH_OPERATION_STATE_FINISHED,
    BSH_OPERATION_STATE_INACTIVE,
    BSH_EVENT_STATE_PRESENT,
    BSH_OPERATION_STATE_READY,
    DISHWASHER_APPLIANCE_TYPE,
    DOMAIN,
    OFFLINE_ISSUE_AFTER_HOURS,
    OFFLINE_ISSUE_ID,
)

from .local.bridge import Known, LocalBridge
from .local.finder import Finder
from .routing import RoutingClient

LOCAL_STORE_VERSION = 1

# One-off program events surfaced as an HA event entity.
PROGRAM_EVENT_TYPES: dict[EventKey, str] = {
    EventKey.BSH_COMMON_EVENT_PROGRAM_FINISHED: "finished",
    EventKey.BSH_COMMON_EVENT_PROGRAM_ABORTED: "aborted",
}

# Event keys whose values become meaningless once a program is no longer
# running. Home Connect does NOT push new values for these when the cycle
# ends — it just flips OperationState — so we clear them ourselves.
#
# NOTE: StartInRelative is deliberately NOT in this list. It arrives as a
# NOTIFY event BEFORE the OperationState transition to DelayedStart, so
# clearing on Ready (which the op_state still reports at that moment)
# would race-wipe the value right after we stored it.
_PROGRAM_RUNTIME_EVENT_KEYS: tuple[EventKey, ...] = (
    EventKey.BSH_COMMON_OPTION_PROGRAM_PROGRESS,
    EventKey.BSH_COMMON_OPTION_REMAINING_PROGRAM_TIME,
    EventKey.BSH_COMMON_OPTION_ESTIMATED_TOTAL_PROGRAM_TIME,
    EventKey.BSH_COMMON_OPTION_ELAPSED_PROGRAM_TIME,
)

# Relative-time option keys that must be converted to absolute timestamps
# at event receive time. If we recomputed utcnow() + delta on every
# coordinator update, the absolute time would drift forward by the
# update-tick interval, misleading the user about cycle end / delayed start.
_RELATIVE_TIME_EVENT_KEYS: frozenset[EventKey] = frozenset(
    {
        EventKey.BSH_COMMON_OPTION_REMAINING_PROGRAM_TIME,
        EventKey.BSH_COMMON_OPTION_START_IN_RELATIVE,
    }
)

_IDLE_OPERATION_STATES: frozenset[str] = frozenset(
    {
        BSH_OPERATION_STATE_INACTIVE,
        BSH_OPERATION_STATE_READY,
        BSH_OPERATION_STATE_FINISHED,
    }
)

_LOGGER = logging.getLogger(__name__)

EVENT_STREAM_RECONNECT_DELAY = 30
EVENT_STREAM_MAX_BACKOFF = 300

type BoschDishwasherConfigEntry = ConfigEntry["HomeConnectRuntimeData"]


@dataclass
class HomeConnectApplianceData:
    """All state we track for a single dishwasher."""

    info: HomeAppliance
    settings: dict[SettingKey, GetSetting] = field(default_factory=dict)
    status: dict[StatusKey, Status] = field(default_factory=dict)
    events: dict[EventKey, Event] = field(default_factory=dict)
    commands: set[CommandKey] = field(default_factory=set)
    programs: list[EnumerateProgram] = field(default_factory=list)
    options: dict[OptionKey, ProgramDefinitionOption] = field(default_factory=dict)
    # Absolute timestamps computed at event-receive time for relative-time
    # event keys (see _RELATIVE_TIME_EVENT_KEYS). Keeps TIMESTAMP-class
    # sensors stable across coordinator updates.
    computed_timestamps: dict[EventKey, datetime] = field(default_factory=dict)
    # Last one-off program event ("finished"/"aborted") and a counter that
    # grows each time one arrives, so the event entity fires exactly once.
    last_program_event: str | None = None
    program_event_seq: int = 0
    # Delay (seconds) the "Start program" button sends as StartInRelative.
    start_delay_s: int = 0
    # When the appliance was first seen unreachable (None while connected).
    offline_since: datetime | None = None
    # Every value the LAN connection reported, by key — including keys the
    # cloud API never exposes (maintenance reminders, counters, …).
    raw: dict[str, Any] = field(default_factory=dict)


class HomeConnectApplianceCoordinator(
    DataUpdateCoordinator[HomeConnectApplianceData]
):
    """Per-appliance coordinator with event-key-scoped listeners."""

    config_entry: BoschDishwasherConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: BoschDishwasherConfigEntry,
        client: HomeConnectClient,
        appliance: HomeAppliance,
    ) -> None:
        """Initialize coordinator for a single dishwasher."""
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN}-{appliance.ha_id}",
            update_interval=timedelta(minutes=30),
        )
        self.client = RoutingClient(client, self)
        self.data = HomeConnectApplianceData(info=appliance)
        # Set when a LAN connection is configured for this appliance.
        self.local: LocalBridge | None = None
        # Option definitions by program, so a program the appliance re-sends
        # (every LAN reconnect sends everything) costs no cloud call.
        self._options_by_program: dict[
            ProgramKey, dict[OptionKey, ProgramDefinitionOption]
        ] = {}
        # After a 429 the cloud is left alone until Home Connect says it may
        # be asked again; asking anyway only gets more 429s.
        self._cloud_paused_until: datetime | None = None

    @property
    def local_talking(self) -> bool:
        """True while the LAN connection to the appliance is up."""
        return self.local is not None and self.local.talking

    @property
    def reachable(self) -> bool:
        """Reachable over the cloud or the LAN."""
        return bool(self.data.info.connected) or self.local_talking

    @property
    def transport(self) -> str:
        """How the appliance is being reached right now."""
        if self.local_talking:
            return "local"
        return "cloud" if self.data.info.connected else "offline"

    @callback
    def local_state_changed(self) -> None:
        """The LAN link went up or down."""
        self._async_track_connectivity()
        self.async_update_listeners()

    @callback
    def async_add_listener(
        self,
        update_callback: CALLBACK_TYPE,
        context: Any = None,
    ) -> CALLBACK_TYPE:
        """Listen for updates, optionally filtered by EventKey context."""
        return super().async_add_listener(update_callback, context)

    def _record_computed_timestamp(self, event_key: EventKey, value: Any) -> None:
        """Freeze a relative-seconds value into an absolute timestamp.

        Home Connect emits BSH.Common.Option.RemainingProgramTime and
        BSH.Common.Option.StartInRelative as seconds-from-now. We resolve
        them to absolute datetimes at the moment the event arrives so the
        sensor state doesn't drift forward on every subsequent update.
        """
        if event_key not in _RELATIVE_TIME_EVENT_KEYS:
            return
        if value in (None, 0, "0"):
            self.data.computed_timestamps.pop(event_key, None)
            return
        try:
            seconds = int(value)
        except (TypeError, ValueError):
            self.data.computed_timestamps.pop(event_key, None)
            return
        if seconds <= 0:
            self.data.computed_timestamps.pop(event_key, None)
            return
        self.data.computed_timestamps[event_key] = dt_util.utcnow() + timedelta(
            seconds=seconds
        )

    @callback
    def _async_dispatch_event_keys(self, keys: set[EventKey]) -> None:
        """Run listeners whose context matches any of the given event keys."""
        for update_callback, context in list(self._listeners.values()):
            if context is None:
                update_callback()
                continue
            if isinstance(context, EventKey):
                if context in keys:
                    update_callback()
            elif isinstance(context, (tuple, set, list)):
                if any(k in keys for k in context):
                    update_callback()

    @callback
    def _async_track_connectivity(self) -> None:
        """Raise/clear a repair issue when the appliance stays unreachable.

        An appliance that drops off Wi-Fi only shows up as a Connected sensor
        going off; in 2026-08 one sat offline for 44 h unnoticed.
        """
        info = self.data.info
        issue_id = OFFLINE_ISSUE_ID.format(ha_id=info.ha_id)
        if self.reachable:
            if self.data.offline_since is not None:
                self.data.offline_since = None
                ir.async_delete_issue(self.hass, DOMAIN, issue_id)
            return
        now = dt_util.utcnow()
        if self.data.offline_since is None:
            self.data.offline_since = now
            return
        hours = (now - self.data.offline_since).total_seconds() / 3600
        if hours >= OFFLINE_ISSUE_AFTER_HOURS:
            ir.async_create_issue(
                self.hass,
                DOMAIN,
                issue_id,
                is_fixable=False,
                severity=ir.IssueSeverity.WARNING,
                translation_key="appliance_offline",
                translation_placeholders={
                    "name": info.name or info.ha_id,
                    "since": dt_util.as_local(self.data.offline_since).strftime(
                        "%Y-%m-%d %H:%M"
                    ),
                },
            )

    @property
    def cloud_paused(self) -> bool:
        """True while Home Connect has rate-limited us."""
        until = self._cloud_paused_until
        return until is not None and dt_util.utcnow() < until

    def pause_cloud(self, err: TooManyRequestsError) -> int:
        delay = err.retry_after or API_DEFAULT_RETRY_AFTER
        self._cloud_paused_until = dt_util.utcnow() + timedelta(seconds=delay)
        _LOGGER.warning(
            "Home Connect rate limit reached; no cloud calls until %s",
            dt_util.as_local(self._cloud_paused_until).strftime("%Y-%m-%d %H:%M"),
        )
        return delay

    async def _async_update_data(self) -> HomeConnectApplianceData:
        """Refresh from the cloud; tolerate a cloud failure while on the LAN.

        While the LAN connection is up it already holds the whole state and
        pushes every change, so the periodic poll leaves the cloud alone.
        """
        if self.local_talking and self.data.programs:
            self._async_track_connectivity()
            return self.data
        if self.cloud_paused:
            if self.local_talking:
                return self.data
            raise UpdateFailed("Home Connect rate limit; waiting before asking again")
        try:
            return await self._async_update_from_cloud()
        except UpdateFailed as err:
            if not self.local_talking:
                raise
            _LOGGER.debug("cloud refresh failed, staying on the LAN: %s", err)
            self._async_track_connectivity()
            return self.data

    async def _async_update_from_cloud(self) -> HomeConnectApplianceData:
        """Refresh all dishwasher state from the cloud API."""
        ha_id = self.data.info.ha_id

        try:
            self.data.info.connected = (
                await self.client.get_specific_appliance(ha_id)
            ).connected
            self._async_track_connectivity()
            settings = await self.client.get_settings(ha_id)
            status = await self.client.get_status(ha_id)
            commands = await self.client.get_available_commands(ha_id)
            all_programs = await self.client.get_all_programs(ha_id)
        except UnauthorizedError as err:
            self.config_entry.async_start_reauth(self.hass)
            raise ConfigEntryAuthFailed from err
        except TooManyRequestsError as err:
            delay = self.pause_cloud(err)
            raise UpdateFailed(
                f"Home Connect rate-limited; retry in {delay}s"
            ) from err
        except HomeConnectError as err:
            raise UpdateFailed(f"Cannot refresh dishwasher: {err}") from err

        self.data.settings = {item.key: item for item in settings.settings}
        self.data.status = {item.key: item for item in status.status}
        self.data.commands = {item.key for item in commands.commands}
        self.data.programs = [
            program
            for program in all_programs.programs
            if program.key and program.key != ProgramKey.UNKNOWN
        ]

        # Store active/selected program keys in the events dict so select entities
        # can read them at initial load (before any SSE event arrives).
        if all_programs.active and all_programs.active.key:
            active_key = EventKey.BSH_COMMON_ROOT_ACTIVE_PROGRAM
            self.data.events[active_key] = Event(
                key=active_key,
                raw_key=active_key.value,
                timestamp=0,
                level="",
                handling="",
                value=all_programs.active.key.value,
                name=None,
                display_value=None,
                unit=None,
            )
        if all_programs.selected and all_programs.selected.key:
            selected_key = EventKey.BSH_COMMON_ROOT_SELECTED_PROGRAM
            self.data.events[selected_key] = Event(
                key=selected_key,
                raw_key=selected_key.value,
                timestamp=0,
                level="",
                handling="",
                value=all_programs.selected.key.value,
                name=None,
                display_value=None,
                unit=None,
            )

        active_or_selected = all_programs.active or all_programs.selected
        if active_or_selected and active_or_selected.key:
            self.data.options = await self._fetch_program_options(
                active_or_selected.key, fresh=True
            )
            for option in active_or_selected.options or []:
                event_key = EventKey(option.key)
                if event_key is EventKey.UNKNOWN:
                    continue
                self.data.events[event_key] = Event(
                    key=event_key,
                    raw_key=option.key,
                    timestamp=0,
                    level="",
                    handling="",
                    value=option.value,
                    name=option.name,
                    display_value=option.display_value,
                    unit=option.unit,
                )
                self._record_computed_timestamp(event_key, option.value)
        else:
            self.data.options = {}

        self._clear_stale_runtime_events(set())

        return self.data

    async def _fetch_program_options(
        self, program_key: ProgramKey, *, fresh: bool = False
    ) -> dict[OptionKey, ProgramDefinitionOption]:
        """Program option definitions, from the cloud only when needed.

        `fresh` (the periodic poll) always asks; a program change asks only
        for a program not seen before.
        """
        known = self._options_by_program.get(program_key)
        if known is not None and not fresh:
            return known
        if self.cloud_paused:
            return known if known is not None else self.data.options
        try:
            program = await self.client.get_available_program(
                self.data.info.ha_id, program_key=program_key
            )
        except TooManyRequestsError as err:
            self.pause_cloud(err)
            return known if known is not None else self.data.options
        except HomeConnectError as err:
            # Keep what we had: wiping it would make every option entity
            # unavailable just because the cloud is down.
            _LOGGER.debug("Cannot fetch options for %s: %s", program_key, err)
            return known if known is not None else self.data.options
        options = {opt.key: opt for opt in program.options or []}
        self._options_by_program[program_key] = options
        return options

    async def async_apply_event_message(
        self, message: EventMessage, *, from_lan: bool = False
    ) -> None:
        """Apply an event message (cloud SSE or LAN) and dispatch listeners.

        `from_lan`: the LAN connection sends everything it holds each time it
        connects and every change after that, so nothing it says is a reason
        to ask the cloud for anything.
        """
        data = self.data
        touched: set[EventKey] = set()

        if message.type == EventType.DISCONNECTED:
            data.info.connected = False
            self._async_track_connectivity()
            self.async_update_listeners()
            return

        if message.type in (EventType.CONNECTED, EventType.PAIRED):
            data.info.connected = True
            self._async_track_connectivity()
            if not self.local_talking:
                await self.async_request_refresh()
            else:
                self.async_update_listeners()
            return

        items = self._safe_items(message.data)

        # Note: aiohomeconnect's StatusKey/EventKey/SettingKey/OptionKey
        # enums return the <cls>.UNKNOWN member for unrecognised raw keys
        # instead of raising ValueError, so we must filter UNKNOWN
        # explicitly — otherwise stray events would overwrite each other
        # on the single UNKNOWN dict slot.
        if message.type == EventType.STATUS:
            for event in items:
                status_key = StatusKey(event.key)
                if status_key is StatusKey.UNKNOWN:
                    continue
                data.status[status_key] = Status(
                    key=status_key,
                    raw_key=status_key.value,
                    value=event.value,
                    name=event.name,
                )
                event_key = EventKey(event.key)
                if event_key is not EventKey.UNKNOWN:
                    touched.add(event_key)
        elif message.type == EventType.NOTIFY:
            program_changed = False
            programs_before = {
                key: getattr(data.events.get(key), "value", None)
                for key in (
                    EventKey.BSH_COMMON_ROOT_ACTIVE_PROGRAM,
                    EventKey.BSH_COMMON_ROOT_SELECTED_PROGRAM,
                )
            }
            for event in items:
                setting_key = SettingKey(event.key)
                if setting_key is not SettingKey.UNKNOWN:
                    data.settings[setting_key] = GetSetting(
                        key=setting_key,
                        raw_key=setting_key.value,
                        value=event.value,
                        name=event.name,
                    )
                    event_key = EventKey(event.key)
                    if event_key is not EventKey.UNKNOWN:
                        touched.add(event_key)
                    continue
                event_key = EventKey(event.key)
                if event_key is EventKey.UNKNOWN:
                    continue
                data.events[event_key] = event
                self._record_computed_timestamp(event_key, event.value)
                touched.add(event_key)
                if event_key in programs_before:
                    program_changed = program_changed or (
                        isinstance(event.value, str)
                        and event.value != programs_before[event_key]
                    )
            if program_changed:
                await self._refresh_options_after_program_change()
        elif message.type == EventType.EVENT:
            for event in items:
                event_key = EventKey(event.key)
                if event_key is EventKey.UNKNOWN:
                    continue
                if (
                    event_key in PROGRAM_EVENT_TYPES
                    and event.value == BSH_EVENT_STATE_PRESENT
                ):
                    data.last_program_event = PROGRAM_EVENT_TYPES[event_key]
                    data.program_event_seq += 1
                data.events[event_key] = event
                self._record_computed_timestamp(event_key, event.value)
                touched.add(event_key)

        self._clear_stale_runtime_events(touched)

        # Deliberately NOT async_set_updated_data(): that reschedules the
        # periodic refresh, and while a program runs Home Connect pushes a
        # progress event every minute — so the 30-min safety poll never
        # fired and a missed SSE event (e.g. DoorState -> Closed) stayed
        # wrong for the whole cycle. `data` is mutated in place.
        self.async_update_listeners()

        # OperationState transitions are where missed cloud events hurt most
        # (door shown open while running). Re-sync the full status then —
        # unless the LAN is up: it misses nothing, and on 2026-12-03/04 a
        # reconnecting LAN link re-sent OperationState every few seconds and
        # each one cost a cloud refresh until the daily quota was gone.
        if (
            EventKey.BSH_COMMON_STATUS_OPERATION_STATE in touched
            and not from_lan
            and not self.local_talking
        ):
            await self.async_request_refresh()

        if touched:
            self._async_dispatch_event_keys(touched)

    def _clear_stale_runtime_events(self, touched: set[EventKey]) -> None:
        """Drop program-runtime events once OperationState leaves a running state.

        Home Connect only emits ProgramProgress / RemainingProgramTime while a
        cycle is active and silently stops updating them when it ends — so
        without this, sensors would keep reporting the last known values (e.g.
        92% / 11 min) forever after the dishwasher finishes.
        """
        op_status = self.data.status.get(StatusKey.BSH_COMMON_OPERATION_STATE)
        if op_status is None or not isinstance(op_status.value, str):
            return
        if op_status.value not in _IDLE_OPERATION_STATES:
            return
        for stale_key in _PROGRAM_RUNTIME_EVENT_KEYS:
            if self.data.events.pop(stale_key, None) is not None:
                touched.add(stale_key)
            self.data.computed_timestamps.pop(stale_key, None)

    @staticmethod
    def _safe_items(payload: ArrayOfEvents | None) -> list[Event]:
        """Return items from an ArrayOfEvents payload, tolerating None."""
        if payload is None:
            return []
        return list(payload.items or [])

    async def _refresh_options_after_program_change(self) -> None:
        """Reload option definitions after the active/selected program changes."""
        for event_key in (
            EventKey.BSH_COMMON_ROOT_ACTIVE_PROGRAM,
            EventKey.BSH_COMMON_ROOT_SELECTED_PROGRAM,
        ):
            event = self.data.events.get(event_key)
            if event is None or not isinstance(event.value, str):
                continue
            try:
                program_key = ProgramKey(event.value)
            except ValueError:
                continue
            self.data.options = await self._fetch_program_options(program_key)
            return
        self.data.options = {}


GlobalListener = tuple[CALLBACK_TYPE, tuple[EventKey, ...]]


class HomeConnectRuntimeData:
    """Runtime data shared across the integration's platforms."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: BoschDishwasherConfigEntry,
        client: HomeConnectClient,
    ) -> None:
        """Initialize runtime data."""
        self.hass = hass
        self.entry = entry
        self.client = client
        self.appliance_coordinators: dict[str, HomeConnectApplianceCoordinator] = {}
        self.global_listeners: dict[int, GlobalListener] = {}
        self._next_listener_id = 0
        self._event_task: asyncio.Task | None = None
        self._local_store: Store[dict[str, Any]] = Store(
            hass, LOCAL_STORE_VERSION, f"{DOMAIN}.{entry.entry_id}.local"
        )
        self._finder: Finder | None = None
        self.local_stored: dict[str, Any] = {}

    async def async_setup_local(self) -> None:
        """Start LAN connections for every appliance we hold a key for."""
        self.local_stored = await self._local_store.async_load() or {}
        knowns = {
            ha_id: known
            for ha_id, stored in self.local_stored.items()
            if ha_id in self.appliance_coordinators
            and (known := Known.from_stored(stored)) is not None
        }
        if not knowns:
            return
        self._finder = Finder(self.hass, self._on_found)
        try:
            await self._finder.start()
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("mDNS discovery unavailable: %s", err)
        identifier = f"ha-{self.entry.entry_id[:8]}"
        for ha_id, known in knowns.items():
            coordinator = self.appliance_coordinators[ha_id]
            coordinator.local = LocalBridge(
                self.hass,
                coordinator,
                known,
                self._finder,
                on_moved=self._save_local,
                identifier=identifier,
            )
            coordinator.local.start()

    @callback
    def _on_found(self) -> None:
        for coordinator in self.appliance_coordinators.values():
            if coordinator.local is not None:
                coordinator.local.found()

    @callback
    def _save_local(self) -> None:
        for ha_id, coordinator in self.appliance_coordinators.items():
            if coordinator.local is not None:
                self.local_stored[ha_id] = coordinator.local.known.as_stored()
        self._local_store.async_delay_save(lambda: self.local_stored, 5)

    async def async_store_local(self, stored: dict[str, Any]) -> None:
        """Persist freshly fetched LAN credentials (from the options flow)."""
        self.local_stored = stored
        await self._local_store.async_save(stored)

    async def setup_appliance_coordinators(self) -> None:
        """Discover dishwashers and create per-appliance coordinators."""
        try:
            appliances = await self.client.get_home_appliances()
        except UnauthorizedError as err:
            raise ConfigEntryAuthFailed from err
        except HomeConnectError as err:
            raise ConfigEntryNotReady(
                f"Cannot list Home Connect appliances: {err}"
            ) from err

        for appliance in appliances.homeappliances:
            _LOGGER.debug(
                "Found Home Connect appliance: ha_id=%s type=%s name=%s",
                appliance.ha_id,
                appliance.type,
                appliance.name,
            )
            if appliance.type.lower() != DISHWASHER_APPLIANCE_TYPE.lower():
                _LOGGER.debug("Skipping non-dishwasher appliance: %s (%s)", appliance.name, appliance.type)
                continue
            coordinator = HomeConnectApplianceCoordinator(
                self.hass, self.entry, self.client, appliance
            )
            self.appliance_coordinators[appliance.ha_id] = coordinator

        if not self.appliance_coordinators:
            _LOGGER.warning(
                "No dishwashers found in this Home Connect account. "
                "Found appliances: %s. The integration will still load and "
                "listen for new appliances being paired.",
                [f"{a.name} ({a.type})" for a in appliances.homeappliances],
            )

    @callback
    def async_add_global_listener(
        self,
        update_callback: CALLBACK_TYPE,
        event_keys: tuple[EventKey, ...],
    ) -> CALLBACK_TYPE:
        """Register a callback that fires when any listed global event arrives."""
        listener_id = self._next_listener_id
        self._next_listener_id += 1
        self.global_listeners[listener_id] = (update_callback, event_keys)

        @callback
        def _remove() -> None:
            self.global_listeners.pop(listener_id, None)

        return _remove

    @callback
    def _dispatch_global_event(self, event_key: EventKey) -> None:
        """Fire any global listeners interested in this event key."""
        for callback_fn, keys in list(self.global_listeners.values()):
            if event_key in keys:
                callback_fn()

    def start_event_listener(self) -> None:
        """Start the SSE event-stream task."""
        self._event_task = self.entry.async_create_background_task(
            self.hass,
            self._event_listener(),
            f"{DOMAIN}-event-listener-{self.entry.entry_id}",
        )

    async def async_shutdown(self) -> None:
        """Cancel the SSE task on unload and wait for it to finish."""
        for coordinator in self.appliance_coordinators.values():
            if coordinator.local is not None:
                await coordinator.local.stop()
                coordinator.local = None
        if self._finder is not None:
            await self._finder.stop()
            self._finder = None
        if self._event_task and not self._event_task.done():
            self._event_task.cancel()
            with contextlib.suppress(asyncio.CancelledError, Exception):
                await self._event_task
        self._event_task = None

    async def _event_listener(self) -> None:
        """Long-lived task that consumes Home Connect SSE events."""
        backoff = EVENT_STREAM_RECONNECT_DELAY
        resync = False
        while True:
            try:
                async for message in self.client.stream_all_events():
                    if resync:
                        # Events emitted while the stream was down are not
                        # replayed by Home Connect; pull the full state.
                        resync = False
                        for coordinator in list(
                            self.appliance_coordinators.values()
                        ):
                            await coordinator.async_request_refresh()
                    if message is None:
                        # aiohomeconnect >= 0.42 yields None once the stream
                        # is open. Passing it on crashed the listener, so
                        # from HA 2026.12 the stream reopened every 30 s and
                        # never delivered an event.
                        continue
                    backoff = EVENT_STREAM_RECONNECT_DELAY
                    try:
                        await self._handle_event_message(message)
                    except Exception:  # noqa: BLE001
                        # One bad message must not tear the stream down:
                        # every reopen is another call to Home Connect.
                        _LOGGER.exception(
                            "Could not handle Home Connect event %s", message
                        )
            except UnauthorizedError:
                _LOGGER.warning("Home Connect SSE unauthorized; starting reauth")
                self.entry.async_start_reauth(self.hass)
                return
            except TooManyRequestsError as err:
                delay = err.retry_after or API_DEFAULT_RETRY_AFTER
                _LOGGER.warning(
                    "Home Connect SSE rate-limited, retrying in %s s", delay
                )
                for coordinator in self.appliance_coordinators.values():
                    coordinator.pause_cloud(err)
                await asyncio.sleep(delay)
                resync = True
            except HomeConnectError as err:
                _LOGGER.warning(
                    "Home Connect SSE interrupted: %s; retrying in %s s",
                    err,
                    backoff,
                )
                await asyncio.sleep(backoff)
                backoff = min(backoff * 2, EVENT_STREAM_MAX_BACKOFF)
                resync = True
            except asyncio.CancelledError:
                raise
            except Exception:  # noqa: BLE001
                _LOGGER.exception("Unexpected error in Home Connect event listener")
                await asyncio.sleep(backoff)
                backoff = min(backoff * 2, EVENT_STREAM_MAX_BACKOFF)
                resync = True

    async def _handle_event_message(self, message: EventMessage) -> None:
        """Route an SSE message to the right coordinator and global listeners."""
        if message.type == EventType.PAIRED:
            await self._handle_paired_event(message)
            self._dispatch_global_event(EventKey.BSH_COMMON_APPLIANCE_PAIRED)
            return
        if message.type == EventType.DEPAIRED:
            self._handle_depaired_event(message)
            self._dispatch_global_event(EventKey.BSH_COMMON_APPLIANCE_DEPAIRED)
            return

        coordinator = self.appliance_coordinators.get(message.ha_id)
        if coordinator is None:
            return

        was_connected = coordinator.data.info.connected
        await coordinator.async_apply_event_message(message)
        is_connected = coordinator.data.info.connected
        if message.type == EventType.CONNECTED or (not was_connected and is_connected):
            self._dispatch_global_event(EventKey.BSH_COMMON_APPLIANCE_CONNECTED)

    async def _handle_paired_event(self, message: EventMessage) -> None:
        """Add a newly paired dishwasher to the registry."""
        if message.ha_id in self.appliance_coordinators:
            return
        try:
            appliance = await self.client.get_specific_appliance(message.ha_id)
        except HomeConnectError as err:
            _LOGGER.warning("Cannot fetch newly paired appliance: %s", err)
            return
        if appliance.type != DISHWASHER_APPLIANCE_TYPE:
            return
        coordinator = HomeConnectApplianceCoordinator(
            self.hass, self.entry, self.client, appliance
        )
        self.appliance_coordinators[message.ha_id] = coordinator
        # Inside the SSE loop: use async_refresh, not first_refresh.
        # first_refresh raises ConfigEntryNotReady on failure which is not
        # appropriate for a running entry and would bubble up past the
        # HomeConnectError handler in _event_listener.
        await coordinator.async_refresh()

    def _handle_depaired_event(self, message: EventMessage) -> None:
        """Drop a removed dishwasher from the registry."""
        self.appliance_coordinators.pop(message.ha_id, None)

"""Bridge between one appliance on the LAN and its coordinator.

The appliance speaks numbers (uids). Its description file turns them back into
the same keys the cloud uses, and this turns each batch of values into the
same `EventMessage`s the cloud event stream produces, so the coordinator and
every entity stay on one code path whichever way the data arrived.

Writes go the other way: key -> uid, enum key -> member number.
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, replace
import logging
import time
from typing import TYPE_CHECKING, Any

from aiohomeconnect.model import (
    ArrayOfEvents,
    Event,
    EventKey,
    EventMessage,
    EventType,
)

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .errors import HomeConnectError
from .finder import Finder, Where
from .hcp import HcpLink, readable
from .iddf import Entry, named_value, uids_by_key

if TYPE_CHECKING:
    from ..coordinator import HomeConnectApplianceCoordinator

_LOGGER = logging.getLogger(__name__)

ACTIVE_PROGRAM = "BSH.Common.Root.ActiveProgram"
SELECTED_PROGRAM = "BSH.Common.Root.SelectedProgram"
PROGRAM_SLOTS = frozenset({ACTIVE_PROGRAM, SELECTED_PROGRAM})
ABORT = "BSH.Common.Command.AbortProgram"

# Which coordinator message each kind of described thing travels as.
_STATUS_KINDS = frozenset({"status"})
_NOTIFY_KINDS = frozenset({"setting", "option", "activeProgram", "selectedProgram"})
_EVENT_KINDS = frozenset({"event"})


@dataclass
class Known:
    """What talking to one appliance directly needs (persisted)."""

    key: str
    iv: str | None
    entries: dict[int, Entry]
    where: Where | None = None

    def as_stored(self) -> dict[str, Any]:
        return {
            "key": self.key,
            "iv": self.iv,
            "host": self.where.host if self.where else None,
            "port": self.where.port if self.where else None,
            "entries": {
                str(uid): {
                    "kind": e.kind,
                    "key": e.key,
                    "access": e.access,
                    "available": e.available,
                    "values": {str(k): v for k, v in e.values.items()},
                    "minimum": e.minimum,
                    "maximum": e.maximum,
                    "step": e.step,
                    "execution": e.execution,
                    "content": e.content,
                    "under": e.under,
                    "full_option_set": e.full_option_set,
                }
                for uid, e in self.entries.items()
            },
        }

    @classmethod
    def from_stored(cls, stored: Any) -> Known | None:
        if not isinstance(stored, dict):
            return None
        try:
            readable(str(stored["key"]), stored.get("iv"))
            host = stored.get("host")
            return cls(
                key=str(stored["key"]),
                iv=stored.get("iv"),
                where=Where(str(host), int(stored["port"])) if host else None,
                entries={
                    int(uid): Entry(
                        uid=int(uid),
                        kind=str(one["kind"]),
                        key=str(one["key"]),
                        access=str(one.get("access") or "read"),
                        available=bool(one.get("available", True)),
                        values={int(k): str(v) for k, v in (one.get("values") or {}).items()},
                        minimum=one.get("minimum"),
                        maximum=one.get("maximum"),
                        step=one.get("step"),
                        execution=one.get("execution"),
                        content=one.get("content"),
                        under=one.get("under"),
                        full_option_set=bool(one.get("full_option_set", False)),
                    )
                    for uid, one in stored["entries"].items()
                },
            )
        except (KeyError, TypeError, ValueError, HomeConnectError):
            _LOGGER.warning("stored local-connection data is unreadable; sign in again")
            return None


def _as_sent(entry: Entry, value: Any) -> Any:
    """An enum key goes back as its member number; everything else as is."""
    if not entry.values or isinstance(value, bool):
        return value
    for number, named in entry.values.items():
        if named == value:
            return number
    return value


def translate(
    entries: dict[int, Entry], held: dict[int, Any]
) -> tuple[dict[EventType, list[Event]], dict[str, Any]]:
    """Numbers -> cloud-shaped events grouped by message type, plus raw values."""
    groups: dict[EventType, list[Event]] = {}
    raw: dict[str, Any] = {}
    now = int(time.time())
    for uid, value in held.items():
        entry = entries.get(uid)
        if entry is None:
            continue
        if entry.key in PROGRAM_SLOTS or entry.kind in ("activeProgram", "selectedProgram"):
            program = entries.get(value) if isinstance(value, int) else None
            value = program.key if program is not None else None
            kind_type = EventType.NOTIFY
        else:
            value = named_value(entry, value)
            if entry.kind in _STATUS_KINDS:
                kind_type = EventType.STATUS
            elif entry.kind in _NOTIFY_KINDS:
                kind_type = EventType.NOTIFY
            elif entry.kind in _EVENT_KINDS:
                kind_type = EventType.EVENT
            else:
                continue
        raw[entry.key] = value
        event_key = EventKey(entry.key)
        if event_key is EventKey.UNKNOWN:
            continue  # local-only key: kept in raw for the extra entities
        groups.setdefault(kind_type, []).append(
            Event(
                key=event_key,
                raw_key=entry.key,
                timestamp=now,
                level="",
                handling="",
                value=value,
            )
        )
    return groups, raw


class LocalBridge:
    """One appliance, reached on the LAN."""

    def __init__(
        self,
        hass: HomeAssistant,
        coordinator: HomeConnectApplianceCoordinator,
        known: Known,
        finder: Finder,
        on_moved: Any,
        identifier: str,
    ) -> None:
        self.hass = hass
        self.coordinator = coordinator
        self.known = known
        self._finder = finder
        self._on_moved = on_moved
        self._identifier = identifier
        self._link: HcpLink | None = None
        # Bumped on every relink; callbacks from any older link are ignored.
        self._generation = 0
        self._host: Where | None = None
        self._queue: asyncio.Queue[dict[int, Any]] = asyncio.Queue()
        self._worker: asyncio.Task[None] | None = None
        self._stopped = False
        self.talking = False

    @property
    def ha_id(self) -> str:
        return self.coordinator.data.info.ha_id

    @property
    def host(self) -> str | None:
        return self._host.host if self._host else None

    def start(self) -> None:
        """Connect to wherever the appliance was last seen or is heard from."""
        if self._worker is None:
            self._worker = self._spawn(self._drain(), "local")
        self.found()

    def _spawn(self, coro: Any, what: str) -> asyncio.Task[Any]:
        return self.coordinator.config_entry.async_create_background_task(
            self.hass, coro, f"bosch_dishwasher-{what}-{self.ha_id}"
        )

    @callback
    def found(self) -> None:
        """The finder heard something; (re)connect if this appliance moved."""
        if self._stopped:
            return
        where = self._finder.where(self.ha_id) or self.known.where
        if where is None or where == self._host:
            return
        self._host = where
        if where != self.known.where:
            self.known = replace(self.known, where=where)
            self._on_moved()
        self._relink()

    @callback
    def _relink(self) -> None:
        """Replace the link in one synchronous step: never two at once.

        The dishwasher closes an older connection the moment a newer one with
        the same identity opens. This used to stop the old link with an await
        and only then create the new one, so two relinks close together could
        both create a link and orphan one. From 2026-12-03 on, two (later
        seven) links kicked each other off every 5 s for 17 hours, and every
        reconnect refreshed from the cloud until Home Connect blocked the
        account for the day (1000 calls).
        """
        old, self._link = self._link, None
        if old is not None:
            self._spawn(old.stop(), "hcp-stop")
        self._generation += 1
        generation = self._generation
        if self.talking:
            self._on_connected(False, generation)
        assert self._host is not None
        self._link = HcpLink(
            async_get_clientsession(self.hass),
            self._host.host,
            self.known.key,
            self.known.iv,
            on_values=lambda held: self._on_values(held, generation),
            on_connected=lambda talking: self._on_connected(talking, generation),
            identifier=self._identifier,
            port=self._host.port,
        )
        _LOGGER.debug("local link to %s at %s", self.ha_id, self._host.host)
        self._link.start(lambda coro: self._spawn(coro, "hcp"))

    async def stop(self) -> None:
        self._stopped = True
        self._generation += 1
        link, self._link = self._link, None
        if link is not None:
            await link.stop()
        if self._worker is not None:
            self._worker.cancel()
            self._worker = None
        self.talking = False

    # ---- appliance -> coordinator -------------------------------------
    def _on_values(self, held: dict[int, Any], generation: int) -> None:
        if generation != self._generation:
            return
        self._queue.put_nowait(held)

    async def _drain(self) -> None:
        """Apply value batches in order (the link calls back synchronously)."""
        while True:
            held = await self._queue.get()
            try:
                await self._apply(held)
            except Exception:  # noqa: BLE001
                _LOGGER.exception("could not apply local values")

    async def _apply(self, held: dict[int, Any]) -> None:
        groups, raw = translate(self.known.entries, held)
        self.coordinator.data.raw.update(raw)
        # Status first (OperationState drives clearing of stale runtime
        # values), then notifies, then one-off events.
        for kind in (EventType.STATUS, EventType.NOTIFY, EventType.EVENT):
            if items := groups.get(kind):
                await self.coordinator.async_apply_event_message(
                    EventMessage(ha_id=self.ha_id, type=kind, data=ArrayOfEvents(items)),
                    from_lan=True,
                )
        if raw and not groups:
            self.coordinator.async_update_listeners()

    def _on_connected(self, talking: bool, generation: int) -> None:
        if generation != self._generation or talking == self.talking:
            return
        self.talking = talking
        _LOGGER.info(
            "local connection to the dishwasher %s", "up" if talking else "down"
        )
        self.coordinator.local_state_changed()

    # ---- coordinator -> appliance -------------------------------------
    def _uid(self, key: str) -> tuple[int, Entry]:
        uid = uids_by_key(self.known.entries).get(key)
        if uid is None:
            raise HomeConnectError(f"the dishwasher does not know {key}")
        return uid, self.known.entries[uid]

    def _require_link(self) -> HcpLink:
        if self._link is None or not self.talking:
            raise HomeConnectError("the dishwasher is not reachable on the LAN")
        return self._link

    async def write(self, key: str, value: Any) -> None:
        link = self._require_link()
        uid, entry = self._uid(key)
        await link.write(uid, _as_sent(entry, value))

    async def command(self, key: str) -> None:
        await self.write(key, True)

    async def stop_program(self) -> None:
        await self.write(ABORT, True)

    async def program(self, key: str, options: dict[str, Any], start: bool) -> None:
        link = self._require_link()
        wanted, _ = self._uid(key)
        sent = []
        for name, value in options.items():
            try:
                uid, entry = self._uid(name)
            except HomeConnectError:
                _LOGGER.debug("skipping option %s unknown to the dishwasher", name)
                continue
            sent.append({"uid": uid, "value": _as_sent(entry, value)})
        await link.program(wanted, sent, start)

    async def refresh(self) -> None:
        if self._link is not None and self.talking:
            await self._link.refresh()

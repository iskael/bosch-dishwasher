"""Event platform for the Bosch Dishwasher integration.

Fires `finished` / `aborted` once per program end, so automations can
trigger on the moment instead of on a lingering "present" sensor state.
"""

from __future__ import annotations

from aiohomeconnect.model import EventKey

from homeassistant.components.event import (
    EventDeviceClass,
    EventEntity,
    EventEntityDescription,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .common import setup_home_connect_entry
from .coordinator import (
    PROGRAM_EVENT_TYPES,
    BoschDishwasherConfigEntry,
    HomeConnectApplianceCoordinator,
)
from .entity import HomeConnectEntity

PROGRAM_EVENT = EventEntityDescription(
    key="program_event",
    translation_key="program_event",
    device_class=EventDeviceClass.BUTTON,
    event_types=list(PROGRAM_EVENT_TYPES.values()),
)


def _get_entities(
    coordinator: HomeConnectApplianceCoordinator,
) -> list[HomeConnectEntity]:
    """Build the event entity for a single dishwasher."""
    return [HomeConnectProgramEvent(coordinator, PROGRAM_EVENT)]


async def async_setup_entry(
    hass: HomeAssistant,
    entry: BoschDishwasherConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Bosch Dishwasher event platform."""
    setup_home_connect_entry(hass, entry, _get_entities, async_add_entities)


class HomeConnectProgramEvent(HomeConnectEntity, EventEntity):
    """Program finished / aborted, fired once per occurrence."""

    def __init__(
        self,
        coordinator: HomeConnectApplianceCoordinator,
        desc: EventEntityDescription,
    ) -> None:
        """Initialize; listen to both program-end event keys."""
        # Seen counter starts at the current value so a restart or a full
        # refresh never replays an old event.
        self._seen_seq = coordinator.data.program_event_seq
        super().__init__(coordinator, desc, context_override=tuple(PROGRAM_EVENT_TYPES))

    def update_native_value(self) -> None:
        """Event entities carry no native value."""

    @callback
    def _handle_coordinator_update(self) -> None:
        """Fire the event if a new one arrived since the last update."""
        seq = self.appliance.program_event_seq
        if seq != self._seen_seq and self.appliance.last_program_event:
            self._seen_seq = seq
            self._trigger_event(self.appliance.last_program_event)
        self.async_write_ha_state()

"""Number platform: delay used by the "Start program" button."""

from __future__ import annotations

from aiohomeconnect.model import OptionKey

from homeassistant.components.number import (
    NumberEntityDescription,
    NumberMode,
    RestoreNumber,
)
from homeassistant.const import UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .common import setup_home_connect_entry
from .coordinator import BoschDishwasherConfigEntry, HomeConnectApplianceCoordinator
from .entity import HomeConnectEntity

# Home Connect caps StartInRelative just under a day.
MAX_DELAY_MIN = 24 * 60 - 1

START_DELAY = NumberEntityDescription(
    key="start_delay",
    translation_key="start_delay",
    native_min_value=0,
    native_max_value=MAX_DELAY_MIN,
    native_step=1,
    native_unit_of_measurement=UnitOfTime.MINUTES,
    mode=NumberMode.BOX,
    icon="mdi:timer-play-outline",
)


def _get_entities(
    coordinator: HomeConnectApplianceCoordinator,
) -> list[HomeConnectEntity]:
    """Build the number list for a single dishwasher."""
    return [HomeConnectStartDelay(coordinator, START_DELAY)]


async def async_setup_entry(
    hass: HomeAssistant,
    entry: BoschDishwasherConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Bosch Dishwasher number platform."""
    setup_home_connect_entry(hass, entry, _get_entities, async_add_entities)


class HomeConnectStartDelay(HomeConnectEntity, RestoreNumber):
    """Local value (not sent until Start): minutes to wait before starting.

    Home Connect only accepts StartInRelative together with the start
    command, so the value is held here and sent by the Start button.
    """

    @property
    def available(self) -> bool:
        """Always settable, even while the appliance is offline."""
        return True

    def update_native_value(self) -> None:
        """Mirror the coordinator-held delay."""
        self._attr_native_value = self.appliance.start_delay_s // 60

    async def async_added_to_hass(self) -> None:
        """Restore the last delay across restarts."""
        await super().async_added_to_hass()
        if (last := await self.async_get_last_number_data()) is not None:
            if last.native_value is not None:
                self.appliance.start_delay_s = int(last.native_value) * 60
                self.update_native_value()

    async def async_set_native_value(self, value: float) -> None:
        """Store the delay; it is sent when the program is started."""
        self.appliance.start_delay_s = int(value) * 60
        self.update_native_value()
        self.async_write_ha_state()

    @property
    def extra_state_attributes(self) -> dict[str, int | None]:
        """Expose the appliance's step size for StartInRelative, if known."""
        opt = self.appliance.options.get(OptionKey.BSH_COMMON_START_IN_RELATIVE)
        step = opt.constraints.step_size if opt and opt.constraints else None
        return {"appliance_step_s": step}

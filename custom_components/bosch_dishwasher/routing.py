"""Send each command over the LAN when the appliance is reachable there.

Entities keep calling the aiohomeconnect client API they always called; this
wrapper routes those calls to the local bridge while it is talking and falls
back to the cloud client otherwise. Everything else (reads, streams) passes
straight through to the cloud client.
"""

from __future__ import annotations

from typing import TYPE_CHECKING, Any

from aiohomeconnect.client import Client as HomeConnectClient
from aiohomeconnect.model import CommandKey, Option, OptionKey, ProgramKey, SettingKey
from aiohomeconnect.model.error import HomeConnectError as CloudError

from .local.errors import HomeConnectError as LocalError

if TYPE_CHECKING:
    from .coordinator import HomeConnectApplianceCoordinator


class LocalCommandError(CloudError):
    """A local write was refused; raised as a cloud error so entities handle it."""


def _value(key: Any) -> str:
    return key.value if hasattr(key, "value") else str(key)


class RoutingClient:
    """aiohomeconnect Client look-alike that prefers the LAN for writes."""

    def __init__(
        self, cloud: HomeConnectClient, coordinator: HomeConnectApplianceCoordinator
    ) -> None:
        self._cloud = cloud
        self._coordinator = coordinator

    def __getattr__(self, name: str) -> Any:
        return getattr(self._cloud, name)

    @property
    def _local(self):  # noqa: ANN202
        bridge = self._coordinator.local
        return bridge if bridge is not None and bridge.talking else None

    async def _run(self, coro: Any) -> None:
        try:
            await coro
        except LocalError as err:
            raise LocalCommandError(str(err)) from err

    async def set_setting(
        self, ha_id: str, *, setting_key: SettingKey, value: Any, **kw: Any
    ) -> None:
        if (local := self._local) is not None:
            return await self._run(local.write(_value(setting_key), value))
        return await self._cloud.set_setting(
            ha_id, setting_key=setting_key, value=value, **kw
        )

    async def put_command(
        self, ha_id: str, *, command_key: CommandKey, value: Any, **kw: Any
    ) -> None:
        if (local := self._local) is not None:
            return await self._run(local.command(_value(command_key)))
        return await self._cloud.put_command(
            ha_id, command_key=command_key, value=value, **kw
        )

    async def stop_program(self, ha_id: str, **kw: Any) -> None:
        if (local := self._local) is not None:
            return await self._run(local.stop_program())
        return await self._cloud.stop_program(ha_id, **kw)

    async def start_program(
        self,
        ha_id: str,
        *,
        program_key: ProgramKey,
        options: list[Option] | None = None,
        **kw: Any,
    ) -> None:
        if (local := self._local) is not None:
            opts = {_value(o.key): o.value for o in options or []}
            return await self._run(local.program(_value(program_key), opts, start=True))
        return await self._cloud.start_program(
            ha_id, program_key=program_key, options=options, **kw
        )

    async def set_selected_program(
        self, ha_id: str, *, program_key: ProgramKey, **kw: Any
    ) -> None:
        if (local := self._local) is not None:
            return await self._run(local.program(_value(program_key), {}, start=False))
        return await self._cloud.set_selected_program(
            ha_id, program_key=program_key, **kw
        )

    async def set_active_program_option(
        self, ha_id: str, *, option_key: OptionKey, value: Any, **kw: Any
    ) -> None:
        if (local := self._local) is not None:
            return await self._run(local.write(_value(option_key), value))
        return await self._cloud.set_active_program_option(
            ha_id, option_key=option_key, value=value, **kw
        )

    async def set_selected_program_option(
        self, ha_id: str, *, option_key: OptionKey, value: Any, **kw: Any
    ) -> None:
        if (local := self._local) is not None:
            return await self._run(local.write(_value(option_key), value))
        return await self._cloud.set_selected_program_option(
            ha_id, option_key=option_key, value=value, **kw
        )

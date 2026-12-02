# Adapted from Home Connect NG (local.py, Finder), BSD 2-Clause,
# Copyright (c) 2026, Renaud Allard. See LICENSE-NG.txt.
"""Find appliances announcing themselves on the LAN (mDNS _homeconnect._tcp)."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from dataclasses import dataclass
import logging
from typing import Any

from zeroconf import ServiceStateChange
from zeroconf.asyncio import AsyncServiceBrowser, AsyncServiceInfo

from homeassistant.core import HomeAssistant, callback

from .account import bare_id

_LOGGER = logging.getLogger(__name__)

SERVICE = "_homeconnect._tcp.local."
RESOLVE = 5.0


@dataclass(frozen=True)
class Where:
    """Where one appliance is."""

    host: str
    port: int


def _plainly(text: str) -> str:
    return "".join(letter for letter in text.lower() if letter.isalnum())


def _preferred(addresses: list[str]) -> str | None:
    """IPv4 first, then routable IPv6, link-local IPv6 last."""
    if not addresses:
        return None

    def rank(address: str) -> int:
        host = address.split("%", 1)[0].lower()
        if ":" not in host:
            return 0
        return 2 if host.startswith(("fe8", "fe9", "fea", "feb")) else 1

    return min(addresses, key=rank)


class Finder:
    """Listens for appliances shouting their address."""

    def __init__(self, hass: HomeAssistant, on_found: Callable[[], None]) -> None:
        self._hass = hass
        self._on_found = on_found
        self._browser: AsyncServiceBrowser | None = None
        self._found: dict[str, Where] = {}

    async def start(self) -> None:
        from homeassistant.components import zeroconf

        instance = await zeroconf.async_get_async_instance(self._hass)
        self._browser = AsyncServiceBrowser(
            instance.zeroconf, [SERVICE], handlers=[self._changed]
        )

    async def stop(self) -> None:
        browser, self._browser = self._browser, None
        if browser is not None:
            await browser.async_cancel()

    def where(self, haid: str) -> Where | None:
        wanted = _plainly(haid)
        bare = _plainly(bare_id(haid))
        for shouted, where in self._found.items():
            if wanted in shouted or shouted in wanted or bare in shouted:
                return where
        return None

    @callback
    def _changed(
        self,
        zeroconf: Any,
        service_type: str,
        name: str,
        state_change: ServiceStateChange,
    ) -> None:
        if state_change is ServiceStateChange.Removed:
            return  # keep the last address; appliances go quiet
        self._hass.async_create_task(self._ask(zeroconf, service_type, name))

    async def _ask(self, zeroconf: Any, service_type: str, name: str) -> None:
        info = AsyncServiceInfo(service_type, name)
        try:
            async with asyncio.timeout(RESOLVE + 1):
                if not await info.async_request(zeroconf, RESOLVE * 1000):
                    return
        except TimeoutError:
            return
        where = _preferred(info.parsed_scoped_addresses())
        if where is None or info.port is None:
            return
        said = [name, info.server or ""]
        said += [
            value.decode("utf-8", "replace") if isinstance(value, bytes) else str(value)
            for value in (info.properties or {}).values()
            if value is not None
        ]
        self._found[_plainly(" ".join(said))] = Where(where, info.port)
        _LOGGER.debug("%s is at %s port %s", name, where, info.port)
        self._on_found()

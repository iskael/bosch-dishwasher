# Adapted from Home Connect NG (api.py, HomeConnectAccount), BSD 2-Clause,
# Copyright (c) 2026, Renaud Allard. See LICENSE-NG.txt.
"""Fetch, once, what talking to an appliance on the LAN needs."""

from __future__ import annotations

import logging
import re
from typing import Any

import aiohttp

from .auth import Tokens
from .errors import HomeConnectAuthError, HomeConnectConnectionError, HomeConnectError

_LOGGER = logging.getLogger(__name__)

SERVICES_HOSTS = (
    "https://eu.services.home-connect.com",
    "https://na.services.home-connect.com",
)
ENCRYPTION_PATH = "/api/appliance/v2/appliances/{}/encryption-information"
DESCRIPTION_PATH = "/api/iddf/v1/iddf/{}"


def bare_id(haid: str) -> str:
    """An appliance id without the account's trailing -NNN index."""
    return re.sub(r"-\d{3}$", "", haid)


class Account:
    """The app account's own service (not the appliance API)."""

    def __init__(self, session: aiohttp.ClientSession, tokens: Tokens) -> None:
        self._session = session
        self._tokens = tokens
        self._host: str | None = None

    async def _get(self, url: str, binary: bool) -> Any:
        headers = {"Authorization": f"Bearer {self._tokens.access_token}"}
        try:
            async with self._session.get(
                url, headers=headers, timeout=aiohttp.ClientTimeout(total=30)
            ) as resp:
                if resp.status in (401, 403):
                    raise HomeConnectAuthError(f"refused ({resp.status})")
                if resp.status >= 400:
                    raise HomeConnectConnectionError(f"status {resp.status}")
                if binary:
                    return await resp.read()
                return await resp.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError) as err:
            raise HomeConnectConnectionError(str(err)) from err

    async def _fetch(self, path: str, binary: bool = False) -> Any:
        hosts = [self._host] if self._host else list(SERVICES_HOSTS)
        last: HomeConnectError | None = None
        for host in hosts:
            try:
                found = await self._get(f"{host}{path}", binary)
            except HomeConnectError as err:
                last = err
                continue
            self._host = host
            return found
        raise last or HomeConnectConnectionError("nothing answered")

    async def _fetch_for(self, haid: str, path: str, binary: bool = False) -> Any:
        last: HomeConnectError | None = None
        for one in dict.fromkeys((haid, bare_id(haid))):
            try:
                return await self._fetch(path.format(one), binary)
            except HomeConnectError as err:
                last = err
        raise last or HomeConnectConnectionError("nothing was asked")

    async def key(self, haid: str) -> dict[str, str]:
        """The key (and IV for message-encrypting models) for one appliance."""
        answer = await self._fetch_for(haid, ENCRYPTION_PATH)
        if isinstance(answer, dict):
            secured = answer.get("tls") or answer.get("aes")
            if isinstance(secured, dict) and secured.get("key"):
                return {
                    "key": str(secured["key"]),
                    **({"iv": str(secured["iv"])} if secured.get("iv") else {}),
                }
        raise HomeConnectConnectionError("the account holds no key for this appliance")

    async def description(self, haid: str) -> bytes:
        """The appliance's description archive (zip of two XML files)."""
        found = await self._fetch_for(haid, DESCRIPTION_PATH, binary=True)
        if not isinstance(found, bytes) or not found:
            raise HomeConnectConnectionError("the description came back empty")
        return found

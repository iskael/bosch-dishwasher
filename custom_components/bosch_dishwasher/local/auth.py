# Adapted from Home Connect NG (auth.py), BSD 2-Clause,
# Copyright (c) 2026, Renaud Allard. See LICENSE-NG.txt.
"""One-off sign in to the Home Connect *app* account.

Only the app's account service hands out the key an appliance is reached with
on the LAN and the appliance's description file; the developer API this
integration uses for the cloud does not. The user signs in in their own
browser (the page has a captcha) and pastes back the address it ends on.
"""

from __future__ import annotations

import hashlib
import secrets
from base64 import b64decode, urlsafe_b64encode
import binascii
from dataclasses import dataclass
from urllib.parse import parse_qs, urlencode, urlparse

import aiohttp

from .errors import HomeConnectAuthError, HomeConnectConnectionError

API_HOST = "https://api.home-connect.com"
AUTHORIZE_PATH = "/security/oauth/authorize"
TOKEN_PATH = "/security/oauth/token"
# The Home Connect app, as it identifies itself to its own cloud.
CLIENT_ID = "9B75AC9EC512F36C84256AC47D813E2C1DD0D6520DF774B020E1E6E2EB29B1F3"
REDIRECT_URI = "https://qr.home-connect.com/authorize/prod/"
SCOPES = (
    "Control",
    "DeleteAppliance",
    "IdentifyAppliance",
    "Images",
    "Monitor",
    "ReadAccount",
    "ReadOrigApi",
    "Settings",
    "WriteAppliance",
    "WriteOrigApi",
)
HANDED_OVER = ("homeconnect://", "hcalexa://")


@dataclass(frozen=True)
class Tokens:
    """An app access token (only used once, to fetch keys and descriptions)."""

    access_token: str


def verifier() -> str:
    """A fresh PKCE secret."""
    return secrets.token_urlsafe(64)


def _challenge(code_verifier: str) -> str:
    digest = hashlib.sha256(code_verifier.encode("ascii")).digest()
    return urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")


def authorize_url(code_verifier: str, state: str) -> str:
    """Where to send the user to sign in."""
    query = {
        "client_id": CLIENT_ID,
        "response_type": "code",
        "redirect_uri": REDIRECT_URI,
        "scope": " ".join(SCOPES),
        "prompt": "login",
        "state": state,
        "nonce": secrets.token_urlsafe(16),
        "code_challenge": _challenge(code_verifier),
        "code_challenge_method": "S256",
    }
    return f"{API_HOST}{AUTHORIZE_PATH}?{urlencode(query)}"


def _handed_over(query: str) -> str | None:
    for argument in query.split("&"):
        plainly = argument.replace("-", "+").replace("_", "/")
        padded = plainly + "=" * (-len(plainly) % 4)
        try:
            plain = b64decode(padded, validate=True).decode("utf-8")
        except (ValueError, binascii.Error, UnicodeDecodeError):
            continue
        if plain.startswith(HANDED_OVER):
            return plain
    return None


def code_from(answer: str) -> str:
    """The one-time code out of whatever the user pasted back."""
    pasted = answer.strip()
    if not pasted:
        raise HomeConnectAuthError("nothing was pasted back")
    written = urlparse(pasted).query
    query = parse_qs(written)
    if found := query.get("code"):
        return found[0]
    handed = _handed_over(written)
    if handed is not None:
        if inside := parse_qs(urlparse(handed).query).get("code"):
            return inside[0]
    if "error" in query:
        raise HomeConnectAuthError(f"signing in was refused: {query['error'][0]}")
    if "?" in pasted or "/" in pasted:
        raise HomeConnectAuthError("that address carries no code")
    return pasted


async def exchange(
    session: aiohttp.ClientSession, code: str, code_verifier: str
) -> Tokens:
    """Trade the one-time code for an access token."""
    form = {
        "grant_type": "authorization_code",
        "client_id": CLIENT_ID,
        "redirect_uri": REDIRECT_URI,
        "code": code,
        "code_verifier": code_verifier,
    }
    try:
        async with session.post(
            f"{API_HOST}{TOKEN_PATH}",
            data=form,
            headers={"Accept": "application/json"},
            timeout=aiohttp.ClientTimeout(total=30),
        ) as resp:
            payload = await resp.json(content_type=None)
            status = resp.status
    except (aiohttp.ClientError, TimeoutError, ValueError) as err:
        raise HomeConnectConnectionError(f"the sign in failed: {err}") from err
    if status >= 400 or not isinstance(payload, dict):
        described = payload.get("error_description") if isinstance(payload, dict) else None
        raise HomeConnectAuthError(f"the sign in was refused: {described or status}")
    token = payload.get("access_token")
    if not token:
        raise HomeConnectAuthError("the token endpoint returned no token")
    return Tokens(access_token=str(token))

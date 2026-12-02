"""Config flow for Bosch dishwasher."""

from __future__ import annotations

from collections.abc import Mapping
import logging
from typing import Any

import jwt
import voluptuous as vol

import secrets

from homeassistant.config_entries import (
    SOURCE_REAUTH,
    ConfigEntry,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers import config_entry_oauth2_flow
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import DOMAIN
from .local import auth as local_auth
from .local.account import Account
from .local.bridge import Known
from .local.errors import HomeConnectAuthError, HomeConnectError
from .local.iddf import unpack

_LOGGER = logging.getLogger(__name__)


class OAuth2FlowHandler(
    config_entry_oauth2_flow.AbstractOAuth2FlowHandler, domain=DOMAIN
):
    """Handle Bosch dishwasher OAuth."""

    DOMAIN = DOMAIN
    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Options: set up (or remove) the LAN connection."""
        return LocalOptionsFlow()

    @property
    def logger(self) -> logging.Logger:
        """Return flow logger."""
        return logging.getLogger(__name__)

    async def async_step_reauth(
        self,
        entry_data: Mapping[str, Any],
    ) -> ConfigFlowResult:
        """Start reauth flow."""
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Confirm reauth."""
        if user_input is None:
            return self.async_show_form(step_id="reauth_confirm", data_schema=vol.Schema({}))
        return await self.async_step_user()

    async def async_oauth_create_entry(self, data: dict) -> ConfigFlowResult:
        """Create or update entry after OAuth."""
        try:
            payload = jwt.decode(
                data["token"]["access_token"],
                options={"verify_signature": False},
            )
            unique_id = payload["sub"]
        except (jwt.DecodeError, jwt.InvalidTokenError, KeyError, TypeError):
            self.logger.warning(
                "Home Connect returned a token we cannot decode; aborting"
            )
            return self.async_abort(reason="oauth_error")
        await self.async_set_unique_id(unique_id)
        if self.source == SOURCE_REAUTH:
            self._abort_if_unique_id_mismatch(reason="wrong_account")
            return self.async_update_reload_and_abort(
                self._get_reauth_entry(),
                data_updates=data,
                reason="reauth_successful",
            )
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Bosch Dishwasher", data=data)


class LocalOptionsFlow(OptionsFlow):
    """Sign in to the Home Connect app account once to reach the dishwasher on the LAN.

    The app account is what holds each appliance's LAN key and description
    file. Signing in happens in the user's own browser (its page has a
    captcha); the user pastes back the address the browser ends on.
    """

    def __init__(self) -> None:
        """Initialize."""
        self._verifier = local_auth.verifier()
        self._state = secrets.token_urlsafe(16)

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Choose what to do."""
        runtime = getattr(self.config_entry, "runtime_data", None)
        options = ["local_login"]
        if runtime is not None and runtime.local_stored:
            options.append("local_remove")
        return self.async_show_menu(step_id="init", menu_options=options)

    async def async_step_local_login(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show the sign-in address and take the pasted answer."""
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                stored = await self._fetch(user_input["answer"])
            except HomeConnectAuthError as err:
                _LOGGER.warning("local sign in refused: %s", err)
                errors["base"] = "local_auth"
            except HomeConnectError as err:
                _LOGGER.warning("could not fetch the LAN keys: %s", err)
                errors["base"] = "local_fetch"
            else:
                if not stored:
                    errors["base"] = "local_no_key"
                else:
                    await self.config_entry.runtime_data.async_store_local(stored)
                    self.hass.config_entries.async_schedule_reload(
                        self.config_entry.entry_id
                    )
                    return self.async_create_entry(data=dict(self.config_entry.options))
        return self.async_show_form(
            step_id="local_login",
            data_schema=vol.Schema({vol.Required("answer"): str}),
            description_placeholders={
                "url": local_auth.authorize_url(self._verifier, self._state)
            },
            errors=errors,
        )

    async def _fetch(self, answer: str) -> dict[str, Any]:
        session = async_get_clientsession(self.hass)
        code = local_auth.code_from(answer)
        tokens = await local_auth.exchange(session, code, self._verifier)
        account = Account(session, tokens)
        runtime = self.config_entry.runtime_data
        stored: dict[str, Any] = {}
        for ha_id in runtime.appliance_coordinators:
            try:
                secured = await account.key(ha_id)
                entries = unpack(await account.description(ha_id))
            except HomeConnectAuthError:
                raise
            except HomeConnectError as err:
                _LOGGER.warning("no LAN access for one dishwasher: %s", err)
                continue
            known = Known(key=secured["key"], iv=secured.get("iv"), entries=entries)
            stored[ha_id] = known.as_stored()
        return stored

    async def async_step_local_remove(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Forget the LAN keys and go back to cloud only."""
        await self.config_entry.runtime_data.async_store_local({})
        self.hass.config_entries.async_schedule_reload(self.config_entry.entry_id)
        return self.async_create_entry(data=dict(self.config_entry.options))

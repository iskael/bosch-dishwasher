"""Errors raised by the local transport (kept apart from aiohomeconnect's)."""


class HomeConnectError(Exception):
    """Base class for local-transport errors."""


class HomeConnectAuthError(HomeConnectError):
    """The account sign in was refused."""


class HomeConnectConnectionError(HomeConnectError):
    """The account service or the appliance could not be reached."""

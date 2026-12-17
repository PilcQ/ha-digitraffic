"""Config flow for Digitraffic."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.const import CONF_LATITUDE, CONF_LONGITUDE, CONF_NAME, CONF_RADIUS
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    BooleanSelector,
    LocationSelector,
    LocationSelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    TextSelector,
)

from .api import DigitrafficClient, DigitrafficError
from .const import (
    CONF_ACCIDENTS_ONLY,
    CONF_LOCATION,
    CONF_ROADS,
    CONF_SCAN_INTERVAL,
    DEFAULT_NAME,
    DEFAULT_RADIUS_KM,
    DEFAULT_SCAN_INTERVAL_MIN,
    DOMAIN,
    MAX_SCAN_INTERVAL_MIN,
    MIN_SCAN_INTERVAL_MIN,
)
from .coordinator import DigitrafficConfigEntry


def _settings_schema(hass: HomeAssistant, defaults: dict[str, Any]) -> dict[vol.Marker, Any]:
    """Return the shared schema fields for setup and options."""
    location = {
        CONF_LATITUDE: defaults.get(CONF_LATITUDE, hass.config.latitude),
        CONF_LONGITUDE: defaults.get(CONF_LONGITUDE, hass.config.longitude),
    }
    return {
        vol.Required(CONF_LOCATION, default=location): LocationSelector(
            LocationSelectorConfig(radius=False)
        ),
        vol.Required(
            CONF_RADIUS, default=defaults.get(CONF_RADIUS, DEFAULT_RADIUS_KM)
        ): NumberSelector(
            NumberSelectorConfig(
                min=0, max=1000, step=1, unit_of_measurement="km", mode=NumberSelectorMode.BOX
            )
        ),
        # A suggested value, not a default: a default would come back when the field is cleared.
        vol.Optional(
            CONF_ROADS, description={"suggested_value": defaults.get(CONF_ROADS, "")}
        ): TextSelector(),
        vol.Required(
            CONF_ACCIDENTS_ONLY, default=defaults.get(CONF_ACCIDENTS_ONLY, False)
        ): BooleanSelector(),
        vol.Required(
            CONF_SCAN_INTERVAL,
            default=defaults.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL_MIN),
        ): NumberSelector(
            NumberSelectorConfig(
                min=MIN_SCAN_INTERVAL_MIN,
                max=MAX_SCAN_INTERVAL_MIN,
                step=1,
                unit_of_measurement="min",
                mode=NumberSelectorMode.BOX,
            )
        ),
    }


def _to_options(user_input: dict[str, Any]) -> dict[str, Any]:
    """Flatten form input into stored options."""
    location = user_input[CONF_LOCATION]
    return {
        CONF_LATITUDE: float(location[CONF_LATITUDE]),
        CONF_LONGITUDE: float(location[CONF_LONGITUDE]),
        CONF_RADIUS: float(user_input[CONF_RADIUS]),
        CONF_ROADS: (user_input.get(CONF_ROADS) or "").strip(),
        CONF_ACCIDENTS_ONLY: bool(user_input[CONF_ACCIDENTS_ONLY]),
        CONF_SCAN_INTERVAL: int(user_input[CONF_SCAN_INTERVAL]),
    }


class DigitrafficConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Digitraffic."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Handle the initial step."""
        errors: dict[str, str] = {}
        if user_input is not None:
            options = _to_options(user_input)
            name = user_input[CONF_NAME].strip() or DEFAULT_NAME
            self._async_abort_entries_match({CONF_NAME: name})
            client = DigitrafficClient(async_get_clientsession(self.hass))
            try:
                await client.async_get_traffic_announcements()
            except DigitrafficError:
                errors["base"] = "cannot_connect"
            else:
                return self.async_create_entry(title=name, data={CONF_NAME: name}, options=options)

        defaults: dict[str, Any] = {}
        if user_input is not None:
            defaults = {**_to_options(user_input), CONF_NAME: user_input.get(CONF_NAME)}
        schema = vol.Schema(
            {
                vol.Required(
                    CONF_NAME, default=defaults.get(CONF_NAME) or DEFAULT_NAME
                ): TextSelector(),
                **_settings_schema(self.hass, defaults),
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: DigitrafficConfigEntry) -> OptionsFlow:
        """Return the options flow."""
        return DigitrafficOptionsFlow()


class DigitrafficOptionsFlow(OptionsFlow):
    """Change filters and polling interval after setup."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage the options."""
        if user_input is not None:
            return self.async_create_entry(data=_to_options(user_input))
        schema = vol.Schema(_settings_schema(self.hass, dict(self.config_entry.options)))
        return self.async_show_form(step_id="init", data_schema=schema)

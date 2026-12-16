"""The Digitraffic traffic messages integration."""

from __future__ import annotations

from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .api import DigitrafficClient
from .const import DOMAIN
from .coordinator import DigitrafficConfigEntry, DigitrafficCoordinator
from .frontend import async_register_card

PLATFORMS: list[Platform] = [Platform.GEO_LOCATION, Platform.SENSOR]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Load the bundled dashboard card."""
    await async_register_card(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: DigitrafficConfigEntry) -> bool:
    """Set up Digitraffic from a config entry."""
    integration = await async_get_integration(hass, DOMAIN)
    client = DigitrafficClient(async_get_clientsession(hass), str(integration.version))
    coordinator = DigitrafficCoordinator(hass, entry, client)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: DigitrafficConfigEntry) -> bool:
    """Unload a config entry."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def _async_update_listener(hass: HomeAssistant, entry: DigitrafficConfigEntry) -> None:
    """Reload the entry when its options change."""
    await hass.config_entries.async_reload(entry.entry_id)

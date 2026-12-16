"""Serve the bundled Digitraffic dashboard card and load it in the frontend."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from ..const import DOMAIN

_LOGGER = logging.getLogger(__name__)

CARD_FILENAME = "digitraffic-card.js"
CARD_PATH = Path(__file__).parent / CARD_FILENAME
CARD_URL = f"/{DOMAIN}_static/{CARD_FILENAME}"
DATA_CARD_REGISTERED = f"{DOMAIN}_card_registered"


async def async_register_card(hass: HomeAssistant) -> None:
    """Serve the card and add it to every dashboard, once per Home Assistant run.

    The URL carries the integration version, so browsers fetch the new card
    right after the integration is updated, without a cache clear.
    """
    if hass.data.get(DATA_CARD_REGISTERED):
        return
    if not {"http", "frontend"} <= hass.config.components:
        _LOGGER.debug("Frontend not loaded, the Digitraffic card is not registered")
        return
    if not await hass.async_add_executor_job(CARD_PATH.is_file):
        _LOGGER.warning("Bundled card %s is missing", CARD_PATH)
        return

    # Imported here so the integration still loads where the frontend is not used.
    from homeassistant.components.frontend import add_extra_js_url  # noqa: PLC0415
    from homeassistant.components.http import StaticPathConfig  # noqa: PLC0415

    hass.data[DATA_CARD_REGISTERED] = True
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(CARD_PATH), cache_headers=True)]
    )
    integration = await async_get_integration(hass, DOMAIN)
    add_extra_js_url(hass, f"{CARD_URL}?v={integration.version}")
    _LOGGER.debug("Digitraffic card registered at %s", CARD_URL)

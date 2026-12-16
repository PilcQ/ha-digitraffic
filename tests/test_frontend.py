"""Tests for the bundled dashboard card."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

from custom_components.digitraffic.frontend import (
    CARD_PATH,
    CARD_URL,
    DATA_CARD_REGISTERED,
    async_register_card,
)
from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component


def test_card_is_bundled() -> None:
    """The release ships the card next to the integration."""
    assert CARD_PATH.is_file()
    assert "digitraffic-card" in CARD_PATH.read_text(encoding="utf-8")


async def test_register_card(hass: HomeAssistant) -> None:
    """The card is served once, with the version in the URL."""
    hass.config.components.update({"http", "frontend"})
    urls = MagicMock()
    hass.data[DATA_EXTRA_MODULE_URL] = urls
    hass.http = MagicMock(async_register_static_paths=AsyncMock())

    await async_register_card(hass)
    await async_register_card(hass)

    hass.http.async_register_static_paths.assert_awaited_once()
    config = hass.http.async_register_static_paths.call_args.args[0][0]
    assert config.url_path == CARD_URL
    assert config.path == str(CARD_PATH)
    urls.add.assert_called_once()
    assert urls.add.call_args.args[0].startswith(f"{CARD_URL}?v=")
    assert hass.data[DATA_CARD_REGISTERED]


async def test_no_frontend(hass: HomeAssistant) -> None:
    """Without the frontend nothing is registered and setup still works."""
    assert await async_setup_component(hass, "digitraffic", {})
    assert not hass.data.get(DATA_CARD_REGISTERED)


async def test_missing_file(hass: HomeAssistant) -> None:
    """A missing card file is logged, not fatal."""
    hass.config.components.update({"http", "frontend"})
    with patch("custom_components.digitraffic.frontend.CARD_PATH") as path:
        path.is_file.return_value = False
        await async_register_card(hass)
    assert not hass.data.get(DATA_CARD_REGISTERED)

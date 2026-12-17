"""Tests for the config and options flow."""

from __future__ import annotations

from unittest.mock import AsyncMock, patch

from custom_components.digitraffic.api import DigitrafficConnectionError
from custom_components.digitraffic.const import (
    CONF_ACCIDENTS_ONLY,
    CONF_LOCATION,
    CONF_ROADS,
    CONF_SCAN_INTERVAL,
    DOMAIN,
)
from homeassistant.config_entries import SOURCE_USER
from homeassistant.const import CONF_LATITUDE, CONF_LONGITUDE, CONF_NAME, CONF_RADIUS
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType

from .conftest import HOME_LAT, HOME_LON, make_entry

USER_INPUT = {
    CONF_NAME: "Home",
    CONF_LOCATION: {CONF_LATITUDE: HOME_LAT, CONF_LONGITUDE: HOME_LON},
    CONF_RADIUS: 20,
    CONF_ROADS: " Vt 4, Kehä III ",
    CONF_ACCIDENTS_ONLY: True,
    CONF_SCAN_INTERVAL: 10,
}


async def test_user_flow(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """The user flow creates an entry."""
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"

    with patch("custom_components.digitraffic.async_setup_entry", return_value=True):
        result = await hass.config_entries.flow.async_configure(result["flow_id"], USER_INPUT)
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Home"
    assert result["data"] == {CONF_NAME: "Home"}
    assert result["options"] == {
        CONF_LATITUDE: HOME_LAT,
        CONF_LONGITUDE: HOME_LON,
        CONF_RADIUS: 20.0,
        CONF_ROADS: "Vt 4, Kehä III",
        CONF_ACCIDENTS_ONLY: True,
        CONF_SCAN_INTERVAL: 10,
    }


async def test_user_flow_cannot_connect(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """A connection error shows an error and can recover."""
    mock_client.async_get_traffic_announcements.side_effect = DigitrafficConnectionError
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(result["flow_id"], USER_INPUT)
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"base": "cannot_connect"}

    mock_client.async_get_traffic_announcements.side_effect = None
    with patch("custom_components.digitraffic.async_setup_entry", return_value=True):
        result = await hass.config_entries.flow.async_configure(result["flow_id"], USER_INPUT)
    assert result["type"] is FlowResultType.CREATE_ENTRY


async def test_duplicate_name(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """The same area name cannot be added twice."""
    make_entry().add_to_hass(hass)
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    result = await hass.config_entries.flow.async_configure(result["flow_id"], USER_INPUT)
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "already_configured"


async def test_options_flow(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """Options can be changed and the entry reloads."""
    entry = make_entry()
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    new_input = {k: v for k, v in USER_INPUT.items() if k != CONF_NAME}
    new_input[CONF_RADIUS] = 0
    result = await hass.config_entries.options.async_configure(result["flow_id"], new_input)
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options[CONF_RADIUS] == 0.0
    assert entry.options[CONF_SCAN_INTERVAL] == 10


async def test_roads_can_be_cleared(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """An emptied road filter stays empty; the frontend leaves the field out."""
    entry = make_entry(**{CONF_ROADS: "Vt 4"})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    result = await hass.config_entries.options.async_init(entry.entry_id)
    new_input = {k: v for k, v in USER_INPUT.items() if k not in (CONF_NAME, CONF_ROADS)}
    await hass.config_entries.options.async_configure(result["flow_id"], new_input)
    await hass.async_block_till_done()
    assert entry.options[CONF_ROADS] == ""

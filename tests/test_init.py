"""Tests for setup, entities and events."""

from __future__ import annotations

import copy
from datetime import timedelta
import json
from pathlib import Path
from typing import Any
from unittest.mock import AsyncMock

from freezegun.api import FrozenDateTimeFactory
from pytest_homeassistant_custom_component.common import (
    async_capture_events,
    async_fire_time_changed,
)

from custom_components.digitraffic.api import DigitrafficConnectionError
from custom_components.digitraffic.const import (
    DOMAIN,
    EVENT_INCIDENT_CLEARED,
    EVENT_INCIDENT_NEW,
    EVENT_INCIDENT_UPDATED,
)
from custom_components.digitraffic.diagnostics import async_get_config_entry_diagnostics
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from .conftest import HOME_LAT, HOME_LON, make_entry

SENSOR = "sensor.home_active_incidents"
TORNIO = "GUID50474957"


def _geo_states(hass: HomeAssistant) -> list[Any]:
    return hass.states.async_all("geo_location")


async def _setup(hass: HomeAssistant, **options: Any):
    entry = make_entry(**options)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_setup_and_unload(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """Entities are created from the radius filter."""
    entry = await _setup(hass)
    assert entry.state is ConfigEntryState.LOADED

    state = hass.states.get(SENSOR)
    assert state is not None
    assert state.state == "1"
    assert state.attributes["accidents"] == 1
    assert state.attributes["center_latitude"] == HOME_LAT
    assert state.attributes["center_longitude"] == HOME_LON
    assert state.attributes["radius_km"] == 50
    assert state.attributes["incidents"][0]["situation_id"] == TORNIO

    pins = _geo_states(hass)
    assert len(pins) == 1
    pin = pins[0]
    assert pin.attributes["source"] == "digitraffic"
    assert pin.attributes["external_id"] == TORNIO
    assert pin.attributes["road"] == 29
    assert pin.attributes["unit_of_measurement"] == "km"
    assert 0 < float(pin.state) < 50
    assert pin.attributes["category"] == "accident"

    # Pins share the area's device with the sensor so cards can group them.
    registry = er.async_get(hass)
    assert registry.async_get(pin.entity_id).device_id == registry.async_get(SENSOR).device_id

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.NOT_LOADED


async def test_whole_finland_and_road_filter(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """Radius 0 means the whole country; a road filter narrows it."""
    await _setup(hass, radius=0)
    assert hass.states.get(SENSOR).state == "13"
    assert len(_geo_states(hass)) == 13


async def test_road_filter(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """A road filter limits the results."""
    await _setup(hass, radius=0, roads="Vt 12, 79")
    assert hass.states.get(SENSOR).state == "2"


async def test_accidents_only(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """Only accident reports are kept."""
    await _setup(hass, radius=0, accidents_only=True)
    assert hass.states.get(SENSOR).state == "2"


async def test_setup_retry(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """A failing first refresh makes setup retry."""
    mock_client.async_get_traffic_announcements.side_effect = DigitrafficConnectionError("x")
    entry = make_entry()
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.SETUP_RETRY


async def test_events_and_removal(
    hass: HomeAssistant,
    mock_client: AsyncMock,
    announcements: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """New, updated and cleared incidents fire events and pins follow."""
    only_tornio = copy.deepcopy(announcements)
    only_tornio["features"] = [
        f for f in only_tornio["features"] if f["properties"]["situationId"] == TORNIO
    ]
    mock_client.async_get_traffic_announcements.return_value = only_tornio
    await _setup(hass, radius=0)
    new_events = async_capture_events(hass, EVENT_INCIDENT_NEW)
    upd_events = async_capture_events(hass, EVENT_INCIDENT_UPDATED)
    clr_events = async_capture_events(hass, EVENT_INCIDENT_CLEARED)
    assert len(_geo_states(hass)) == 1

    # Everything arrives: 12 new pins.
    mock_client.async_get_traffic_announcements.return_value = announcements
    freezer.tick(timedelta(minutes=5))
    async_fire_time_changed(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert len(new_events) == 12
    assert len(_geo_states(hass)) == 13

    # Tornio gets a new version, the rest end.
    updated = copy.deepcopy(only_tornio)
    updated["features"][0]["properties"]["version"] = 2
    mock_client.async_get_traffic_announcements.return_value = updated
    freezer.tick(timedelta(minutes=5))
    async_fire_time_changed(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
    assert len(upd_events) == 1
    assert upd_events[0].data["situation_id"] == TORNIO
    assert len(clr_events) == 12
    assert len(_geo_states(hass)) == 1
    registry = er.async_get(hass)
    assert len([e for e in registry.entities.values() if e.domain == "geo_location"]) == 1


async def test_stale_pins_removed_on_setup(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """Registry pins of ended incidents are cleaned up at startup."""
    entry = make_entry()
    entry.add_to_hass(hass)
    registry = er.async_get(hass)
    stale = registry.async_get_or_create(
        "geo_location", "digitraffic", f"{entry.entry_id}_OLD", config_entry=entry
    )
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert registry.async_get(stale.entity_id) is None


async def test_diagnostics(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """Diagnostics redact the location."""
    entry = await _setup(hass)
    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert diag["entry"]["options"]["latitude"] == "**REDACTED**"
    assert diag["matching"] == 1
    assert diag["total_in_finland"] == 13
    text = json.dumps(diag)
    assert "distance" not in text
    assert str(HOME_LAT) not in text
    assert diag["entry"]["data"]["name"] == "**REDACTED**"
    assert "situation_id" not in text
    assert 'roads": [' not in text


def test_translations_have_the_same_keys() -> None:
    """Every language has every text."""

    def keys(value, prefix=""):
        if not isinstance(value, dict):
            return {prefix}
        return {k for name, item in value.items() for k in keys(item, f"{prefix}.{name}")}

    folder = Path(__file__).parent.parent / "custom_components" / DOMAIN / "translations"
    texts = {p.stem: keys(json.loads(p.read_text(encoding="utf-8"))) for p in folder.glob("*.json")}
    assert len(texts) >= 2
    assert all(found == texts["en"] for found in texts.values())


async def test_unchanged_feed_keeps_the_data(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """An unchanged feed keeps the pins; a new language asks for the whole feed."""
    mock_client.etag = "v1"
    entry = await _setup(hass)
    fetch = mock_client.async_get_traffic_announcements
    fetch.assert_awaited_with(None)
    full = fetch.return_value
    events = async_capture_events(hass, EVENT_INCIDENT_CLEARED)

    fetch.return_value = None
    await entry.runtime_data.async_refresh()
    await hass.async_block_till_done()
    fetch.assert_awaited_with("v1")
    assert entry.runtime_data.last_update_success
    assert len(_geo_states(hass)) == 1
    assert not events

    fetch.return_value = full
    hass.config.language = "fi"
    await entry.runtime_data.async_refresh()
    fetch.assert_awaited_with(None)


async def test_pin_returns_with_its_position(hass: HomeAssistant, mock_client: AsyncMock) -> None:
    """A pin that lost its position comes back when the position does."""
    entry = await _setup(hass, radius=0.0)
    full = mock_client.async_get_traffic_announcements.return_value
    count = len(_geo_states(hass))
    assert count
    without = copy.deepcopy(full)
    for feature in without["features"]:
        feature["geometry"] = None
    for feed, expected in ((without, 0), (full, count)):
        mock_client.async_get_traffic_announcements.return_value = feed
        await entry.runtime_data.async_refresh()
        await hass.async_block_till_done()
        assert len(_geo_states(hass)) == expected

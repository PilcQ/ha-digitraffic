"""The blueprint loads, notifies when it should and stays quiet otherwise."""

from __future__ import annotations

from pathlib import Path
from typing import Any
from urllib.parse import quote

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_capture_events

from custom_components.digitraffic.const import DOMAIN, EVENT_INCIDENT_NEW
from custom_components.digitraffic.models import KIND_ICONS
from homeassistant.components.automation.config import AUTOMATION_BLUEPRINT_SCHEMA
from homeassistant.components.blueprint.models import Blueprint
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.setup import async_setup_component
from homeassistant.util.yaml import load_yaml_dict, substitute

ROOT = Path(__file__).parents[1]
FOLDER = ROOT / "blueprints/automation/digitraffic"
FILES = sorted(FOLDER.glob("*.yaml"))


@pytest.mark.parametrize("path", FILES, ids=lambda p: p.stem)
def test_blueprint_is_valid_and_documented(path: Path) -> None:
    """Home Assistant accepts it, and the README has its import link."""
    blueprint = Blueprint(
        load_yaml_dict(path), expected_domain="automation", schema=AUTOMATION_BLUEPRINT_SCHEMA
    )
    url = blueprint.metadata["source_url"]
    assert url.endswith(str(path.relative_to(ROOT)))
    assert f"blueprint_url={quote(url, safe='')}" in (ROOT / "README.md").read_text()


async def start(hass: HomeAssistant, name: str, **inputs: Any) -> list:
    """Run the blueprint. An event with the same content replaces the phone."""
    raw = load_yaml_dict(FOLDER / name)
    defaults = {
        key: value["default"]
        for key, value in raw.pop("blueprint")["input"].items()
        if "default" in value
    }
    config = substitute(raw, {**defaults, "notify_device": "phone", **inputs})
    notify = config["actions"][-1]
    assert notify["device_id"] == "phone"
    config["actions"][-1] = {
        "event": "notified",
        "event_data": {"title": notify["title"], "message": notify["message"], **notify["data"]},
    }
    assert await async_setup_component(hass, "automation", {"automation": config})
    await hass.async_block_till_done()
    assert len(hass.states.async_entity_ids("automation")) == 1
    return async_capture_events(hass, "notified")


def add_location(hass: HomeAssistant, title: str) -> tuple[str, str]:
    """Create a location as the integration does: (device id, config entry id)."""
    entry = MockConfigEntry(domain=DOMAIN, title=title)
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={(DOMAIN, entry.entry_id)}, name=title
    )
    return device.id, entry.entry_id


def announce(hass: HomeAssistant, **data: Any) -> None:
    """Fire a new announcement in an area."""
    hass.bus.async_fire(
        EVENT_INCIDENT_NEW,
        {
            "entry_id": "x",
            "name": "Koti",
            "situation_id": "GUID1",
            "kind": "accident",
            "title": "Tie 3, Hyvinkää. Onnettomuus.",
            "features": ["Onnettomuus", "Kaista suljettu"],
            "distance_km": 4.23,
            **data,
        },
    )


def test_kinds_match_the_integration() -> None:
    """Every kind can be chosen."""
    raw = load_yaml_dict(FOLDER / "new_incident.yaml")
    options = raw["blueprint"]["input"]["kinds"]["selector"]["select"]["options"]
    assert {o["value"] for o in options} == set(KIND_ICONS)


async def test_default_is_accidents(hass: HomeAssistant) -> None:
    """Only accidents notify until more kinds are chosen."""
    events = await start(hass, "new_incident.yaml")
    announce(hass, kind="roadwork")
    announce(hass)
    await hass.async_block_till_done()
    assert [e.data for e in events] == [
        {
            "title": "🚨 Tie 3, Hyvinkää. Onnettomuus.",
            "message": "Koti: 4.2 km · Onnettomuus · Kaista suljettu",
            "tag": "digitraffic-GUID1",
        }
    ]


async def test_area_and_all_kinds(hass: HomeAssistant) -> None:
    """The area limits the notifications. Missing details do not break the message."""
    device, entry_id = add_location(hass, "Koti")
    events = await start(hass, "new_incident.yaml", locations=[device], kinds=[])
    announce(hass, entry_id="other")
    announce(hass, entry_id=entry_id, kind="roadwork", distance_km=None, features=[])
    await hass.async_block_till_done()
    assert [(e.data["title"][:2], e.data["message"]) for e in events] == [("⚠️", "Koti")]

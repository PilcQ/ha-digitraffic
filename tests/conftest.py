"""Fixtures for Digitraffic tests."""

from __future__ import annotations

import asyncio
from collections.abc import Generator
import functools
import importlib
import json
from pathlib import Path
from typing import Any
from unittest.mock import AsyncMock, patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.digitraffic.const import (
    CONF_ACCIDENTS_ONLY,
    CONF_ROADS,
    CONF_SCAN_INTERVAL,
    DOMAIN,
)
from homeassistant.const import CONF_LATITUDE, CONF_LONGITUDE, CONF_NAME, CONF_RADIUS

FIXTURES = Path(__file__).parent / "fixtures"

# Kemi, close to the Tornio accident and the Kittilä/Kemijärvi items are far away.
HOME_LAT = 65.74
HOME_LON = 24.56


def load_fixture_json(name: str) -> dict[str, Any]:
    """Load a JSON fixture."""
    return json.loads((FIXTURES / name).read_text(encoding="utf-8"))


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    """Enable custom integrations in every test."""


@pytest.fixture
def announcements() -> dict[str, Any]:
    """Return the real API sample."""
    return load_fixture_json("traffic_announcements.json")


@pytest.fixture
def mock_client(announcements: dict[str, Any]) -> Generator[AsyncMock]:
    """Patch the API client used by the integration and the config flow."""
    with (
        patch("custom_components.digitraffic.DigitrafficClient", autospec=True) as client_cls,
        patch(
            "custom_components.digitraffic.config_flow.DigitrafficClient",
            new=client_cls,
        ),
    ):
        client = client_cls.return_value
        client.async_get_traffic_announcements.return_value = announcements
        yield client


def make_entry(**options: Any) -> MockConfigEntry:
    """Create a config entry with sensible defaults."""
    opts = {
        CONF_LATITUDE: HOME_LAT,
        CONF_LONGITUDE: HOME_LON,
        CONF_RADIUS: 50.0,
        CONF_ROADS: "",
        CONF_ACCIDENTS_ONLY: False,
        CONF_SCAN_INTERVAL: 5,
    }
    opts.update(options)
    return MockConfigEntry(domain=DOMAIN, title="Home", data={CONF_NAME: "Home"}, options=opts)


# Slow parsing that must run in an executor thread, never in Home Assistant's event loop.
# Add every new parser here as "module used from.function".
PARSERS = [
    "custom_components.digitraffic.coordinator.parse_collection",
]


def _only_outside_event_loop(func, name):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        try:
            asyncio.get_running_loop()
        except RuntimeError:
            return func(*args, **kwargs)
        raise AssertionError(f"{name} ran in the event loop; use an executor job")

    return wrapper


@pytest.fixture(autouse=True)
def no_parsing_in_event_loop(monkeypatch):
    """Fail every test in which a parser blocks the event loop."""
    for name in PARSERS:
        module, _, attribute = name.rpartition(".")
        owner = importlib.import_module(module)
        guarded = _only_outside_event_loop(getattr(owner, attribute), name)
        monkeypatch.setattr(owner, attribute, guarded)

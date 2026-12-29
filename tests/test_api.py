"""Tests for the API client."""

from __future__ import annotations

from typing import Any

import aiohttp
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.digitraffic.api import (
    DigitrafficClient,
    DigitrafficConnectionError,
)
from custom_components.digitraffic.const import API_BASE_URL, API_TRAFFIC_ANNOUNCEMENTS
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

URL = f"{API_BASE_URL}{API_TRAFFIC_ANNOUNCEMENTS}"


async def test_get_ok(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, announcements: dict[str, Any]
) -> None:
    """A valid answer is returned and the client identifies itself."""
    aioclient_mock.get(URL, json=announcements)
    session = async_get_clientsession(hass)
    data = await DigitrafficClient(session, "1.2.3").async_get_traffic_announcements()
    assert data["features"]
    headers = aioclient_mock.mock_calls[0][3]
    assert headers["Digitraffic-User"] == "ha-digitraffic/1.2.3"


@pytest.mark.parametrize(
    "kwargs",
    [
        {"status": 500},
        {"json": {"foo": 1}},
        {"exc": aiohttp.ClientError()},
        {"exc": TimeoutError()},
    ],
)
async def test_get_errors(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, kwargs: dict[str, Any]
) -> None:
    """Errors are wrapped."""
    aioclient_mock.get(URL, **kwargs)
    with pytest.raises(DigitrafficConnectionError):
        await DigitrafficClient(async_get_clientsession(hass)).async_get_traffic_announcements()


async def test_error_text_has_no_address(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    """The error shows the error type only, never the address in the aiohttp error."""
    aioclient_mock.get(URL, exc=aiohttp.ClientError("failed: https://x.test/?lat=65.74"))
    with pytest.raises(DigitrafficConnectionError) as info:
        await DigitrafficClient(async_get_clientsession(hass)).async_get_traffic_announcements()
    assert str(info.value) == "ClientError"
    assert info.value.__cause__ is None

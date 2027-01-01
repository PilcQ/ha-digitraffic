"""Tests for the API client."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import patch

import aiohttp
import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.digitraffic.api import (
    REQUEST_TIMEOUT,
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
        {"status": 304},
        {"json": {"foo": 1}},
        {"json": {"features": None}},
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


async def test_unchanged_feed(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, announcements: dict[str, Any]
) -> None:
    """The version tag is sent back, and an unchanged feed is not downloaded again."""
    client = DigitrafficClient(async_get_clientsession(hass))
    aioclient_mock.get(URL, json=announcements, headers={"ETag": 'W/"1"'})
    assert await client.async_get_traffic_announcements()
    assert "If-None-Match" not in aioclient_mock.mock_calls[0][3]
    assert client.etag == 'W/"1"'

    aioclient_mock.clear_requests()
    aioclient_mock.get(URL, status=304)
    assert await client.async_get_traffic_announcements(client.etag) is None
    assert aioclient_mock.mock_calls[0][3]["If-None-Match"] == 'W/"1"'


async def test_silent_server_is_given_up_on(hass: HomeAssistant, socket_enabled: None) -> None:
    """A server that accepts the connection but never answers does not hang the fetch."""
    release = asyncio.Event()

    async def _silent(_reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
        await release.wait()
        writer.close()

    server = await asyncio.start_server(_silent, "127.0.0.1", 0)
    port = server.sockets[0].getsockname()[1]
    assert REQUEST_TIMEOUT.sock_read == 10
    with (
        patch("custom_components.digitraffic.api.API_BASE_URL", f"http://127.0.0.1:{port}"),
        patch(
            "custom_components.digitraffic.api.REQUEST_TIMEOUT",
            aiohttp.ClientTimeout(total=5, sock_read=0.1),
        ),
        pytest.raises(DigitrafficConnectionError),
    ):
        await DigitrafficClient(async_get_clientsession(hass)).async_get_traffic_announcements()
    release.set()
    server.close()
    await server.wait_closed()

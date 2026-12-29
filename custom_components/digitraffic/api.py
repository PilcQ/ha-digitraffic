"""Async client for the Fintraffic Digitraffic road traffic message API."""

from __future__ import annotations

import asyncio
import json
from typing import Any

import aiohttp

from .const import API_BASE_URL, API_TRAFFIC_ANNOUNCEMENTS, USER_AGENT_APP

REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=30)


class DigitrafficError(Exception):
    """Base error for the Digitraffic client."""


class DigitrafficConnectionError(DigitrafficError):
    """Raised when the API cannot be reached or answers with an error."""


class DigitrafficClient:
    """Minimal client for traffic announcements (no API key needed)."""

    def __init__(self, session: aiohttp.ClientSession, version: str = "dev") -> None:
        """Initialize the client."""
        self._session = session
        # Digitraffic asks every client to identify itself with this header.
        self._headers = {
            "Digitraffic-User": f"{USER_AGENT_APP}/{version}",
            "Accept": "application/geo+json, application/json",
            "Accept-Encoding": "gzip",
        }

    async def async_get_traffic_announcements(self) -> dict[str, Any]:
        """Return the active traffic announcements as a GeoJSON FeatureCollection."""
        url = f"{API_BASE_URL}{API_TRAFFIC_ANNOUNCEMENTS}"
        try:
            async with self._session.get(
                url, headers=self._headers, timeout=REQUEST_TIMEOUT
            ) as resp:
                if resp.status != 200:
                    raise DigitrafficConnectionError(f"Digitraffic answered HTTP {resp.status}")
                data = await asyncio.to_thread(json.loads, await resp.read())
        except (TimeoutError, aiohttp.ClientError, ValueError) as err:
            # The error text of aiohttp can hold the request URL, so only the type is passed on.
            raise DigitrafficConnectionError(type(err).__name__) from None
        if not isinstance(data, dict) or "features" not in data:
            raise DigitrafficConnectionError("Unexpected response from Digitraffic")
        return data

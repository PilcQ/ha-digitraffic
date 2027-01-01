"""Async client for the Fintraffic Digitraffic road traffic message API."""

from __future__ import annotations

import asyncio
import json
from typing import Any

import aiohttp

from .const import API_BASE_URL, API_TRAFFIC_ANNOUNCEMENTS, USER_AGENT_APP

# Home Assistant's startup waits for the first fetch, so a silent server is given up on
# after 10 seconds. A slow but working connection gets 20 seconds for the whole answer.
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=20, connect=10, sock_read=10)


class DigitrafficError(Exception):
    """Base error for the Digitraffic client."""


class DigitrafficConnectionError(DigitrafficError):
    """Raised when the API cannot be reached or answers with an error."""


class DigitrafficClient:
    """Minimal client for traffic announcements (no API key needed)."""

    # Version tag of the latest full answer.
    etag: str | None = None

    def __init__(self, session: aiohttp.ClientSession, version: str = "dev") -> None:
        """Initialize the client."""
        self._session = session
        # Digitraffic asks every client to identify itself with this header.
        self._headers = {
            "Digitraffic-User": f"{USER_AGENT_APP}/{version}",
            "Accept": "application/geo+json, application/json",
            "Accept-Encoding": "gzip",
        }

    async def async_get_traffic_announcements(
        self, known_etag: str | None = None
    ) -> dict[str, Any] | None:
        """Return the active traffic announcements as a GeoJSON FeatureCollection.

        Returns None if the feed is still the version that known_etag names.
        """
        headers = dict(self._headers)
        if known_etag:
            headers["If-None-Match"] = known_etag
        url = f"{API_BASE_URL}{API_TRAFFIC_ANNOUNCEMENTS}"
        try:
            async with self._session.get(url, headers=headers, timeout=REQUEST_TIMEOUT) as resp:
                if known_etag and resp.status == 304:
                    return None
                if resp.status != 200:
                    raise DigitrafficConnectionError(f"Digitraffic answered HTTP {resp.status}")
                data = await asyncio.to_thread(json.loads, await resp.read())
                etag = resp.headers.get("ETag")
        except (TimeoutError, aiohttp.ClientError, ValueError) as err:
            # The error text of aiohttp can hold the request URL, so only the type is passed on.
            raise DigitrafficConnectionError(type(err).__name__) from None
        if not isinstance(data, dict) or not isinstance(data.get("features"), list):
            raise DigitrafficConnectionError("Unexpected response from Digitraffic")
        self.etag = etag
        return data

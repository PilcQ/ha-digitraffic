"""Data update coordinator for Digitraffic."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import timedelta
import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_LATITUDE, CONF_LONGITUDE, CONF_RADIUS
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .api import DigitrafficClient, DigitrafficError
from .const import (
    CONF_ACCIDENTS_ONLY,
    CONF_ROADS,
    CONF_SCAN_INTERVAL,
    DEFAULT_RADIUS_KM,
    DEFAULT_SCAN_INTERVAL_MIN,
    DOMAIN,
    EVENT_INCIDENT_CLEARED,
    EVENT_INCIDENT_NEW,
    EVENT_INCIDENT_UPDATED,
)
from .models import Incident, parse_collection, parse_road_filter

_LOGGER = logging.getLogger(__name__)

type DigitrafficConfigEntry = ConfigEntry[DigitrafficCoordinator]


@dataclass(slots=True, frozen=True)
class FilterSettings:
    """Effective filter settings for one config entry."""

    latitude: float
    longitude: float
    radius_km: float
    road_numbers: frozenset[int]
    road_names: tuple[str, ...]
    accidents_only: bool

    @classmethod
    def from_entry(cls, hass: HomeAssistant, entry: ConfigEntry) -> FilterSettings:
        """Build settings from entry data merged with options."""
        conf: dict[str, Any] = {**entry.data, **entry.options}
        numbers, names = parse_road_filter(conf.get(CONF_ROADS))
        return cls(
            latitude=float(conf.get(CONF_LATITUDE, hass.config.latitude)),
            longitude=float(conf.get(CONF_LONGITUDE, hass.config.longitude)),
            radius_km=float(conf.get(CONF_RADIUS, DEFAULT_RADIUS_KM)),
            road_numbers=numbers,
            road_names=names,
            accidents_only=bool(conf.get(CONF_ACCIDENTS_ONLY, False)),
        )

    def accepts(self, incident: Incident) -> bool:
        """Return True if the incident passes the filters."""
        if self.accidents_only and not incident.is_accident:
            return False
        if not incident.matches_roads(self.road_numbers, self.road_names):
            return False
        if self.radius_km > 0:
            return incident.distance_km is not None and incident.distance_km <= self.radius_km
        return True


def select_incidents(
    raw: dict[str, Any], language: str, settings: FilterSettings
) -> tuple[int, dict[str, Incident]]:
    """Parse the feed: the number of incidents in it and the ones that pass the filters."""
    incidents = parse_collection(raw, language)
    result: dict[str, Incident] = {}
    for incident in incidents:
        incident.locate(settings.latitude, settings.longitude)
        if settings.accepts(incident):
            result[incident.situation_id] = incident
    return len(incidents), result


class DigitrafficCoordinator(DataUpdateCoordinator[dict[str, Incident]]):
    """Fetch announcements, filter them and fire change events."""

    config_entry: DigitrafficConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        entry: DigitrafficConfigEntry,
        client: DigitrafficClient,
    ) -> None:
        """Initialize the coordinator."""
        minutes = int(
            {**entry.data, **entry.options}.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL_MIN)
        )
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=DOMAIN,
            update_interval=timedelta(minutes=minutes),
        )
        self.client = client
        self.settings = FilterSettings.from_entry(hass, entry)
        self.total_count = 0
        self._first_refresh_done = False
        # Feed version and language of the current data.
        self._parsed: tuple[str | None, str] | None = None

    async def _async_update_data(self) -> dict[str, Incident]:
        """Fetch and filter the data."""
        language = "fi" if self.hass.config.language == "fi" else "en"
        known_etag = self._parsed[0] if self._parsed and self._parsed[1] == language else None
        try:
            raw = await self.client.async_get_traffic_announcements(known_etag)
        except DigitrafficError as err:
            raise UpdateFailed(
                translation_domain=DOMAIN,
                translation_key="update_failed",
                translation_placeholders={"error": str(err)},
            ) from err

        if raw is None:
            return self.data

        # The feed covers all of Finland with full geometries: too slow for the event loop.
        self.total_count, result = await self.hass.async_add_executor_job(
            select_incidents, raw, language, self.settings
        )

        self._fire_events(self.data or {}, result)
        self._first_refresh_done = True
        self._parsed = (self.client.etag, language)
        return result

    def _fire_events(self, old: dict[str, Incident], new: dict[str, Incident]) -> None:
        """Fire bus events for new, updated and cleared incidents."""
        if not self._first_refresh_done:
            return
        base = {"entry_id": self.config_entry.entry_id, "name": self.config_entry.title}
        for sid, incident in new.items():
            if sid not in old:
                self.hass.bus.async_fire(EVENT_INCIDENT_NEW, {**base, **incident.as_dict()})
            elif incident.version != old[sid].version:
                self.hass.bus.async_fire(EVENT_INCIDENT_UPDATED, {**base, **incident.as_dict()})
        for sid in old.keys() - new.keys():
            self.hass.bus.async_fire(EVENT_INCIDENT_CLEARED, {**base, **old[sid].as_dict()})

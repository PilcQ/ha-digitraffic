"""Map pins for Digitraffic traffic announcements."""

from __future__ import annotations

from typing import Any

from homeassistant.components.geo_location import GeolocationEvent
from homeassistant.const import UnitOfLength
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import ATTRIBUTION, DOMAIN, SOURCE
from .coordinator import DigitrafficConfigEntry, DigitrafficCoordinator
from .models import Incident

PARALLEL_UPDATES = 0


def _unique_id(entry_id: str, situation_id: str) -> str:
    return f"{entry_id}_{situation_id}"


async def async_setup_entry(
    hass: HomeAssistant,
    entry: DigitrafficConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up map pins for a config entry."""
    coordinator = entry.runtime_data
    registry = er.async_get(hass)

    # Drop pins left in the registry by incidents that ended while HA was off.
    current = {_unique_id(entry.entry_id, sid) for sid in coordinator.data}
    for reg_entry in er.async_entries_for_config_entry(registry, entry.entry_id):
        if reg_entry.domain == "geo_location" and reg_entry.unique_id not in current:
            registry.async_remove(reg_entry.entity_id)

    known: set[str] = set()

    @callback
    def _add_new() -> None:
        new = [
            DigitrafficIncidentEvent(coordinator, sid)
            for sid in coordinator.data
            if sid not in known and coordinator.data[sid].latitude is not None
        ]
        # A pin is removed when its incident ends or loses its position. Forget both,
        # so the pin comes back if the position does.
        known.intersection_update(
            sid for sid, incident in coordinator.data.items() if incident.latitude is not None
        )
        known.update(entity.situation_id for entity in new)
        if new:
            async_add_entities(new)

    _add_new()
    entry.async_on_unload(coordinator.async_add_listener(_add_new))


class DigitrafficIncidentEvent(CoordinatorEntity[DigitrafficCoordinator], GeolocationEvent):
    """A traffic announcement shown as a pin on the map."""

    _attr_attribution = ATTRIBUTION
    _attr_source = SOURCE
    _attr_unit_of_measurement = UnitOfLength.KILOMETERS

    def __init__(self, coordinator: DigitrafficCoordinator, situation_id: str) -> None:
        """Initialize the pin."""
        super().__init__(coordinator)
        self.situation_id = situation_id
        self._attr_unique_id = _unique_id(coordinator.config_entry.entry_id, situation_id)
        # Same device as the area's sensor, so dashboard cards can group pins by area.
        entry_id = coordinator.config_entry.entry_id
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, entry_id)})
        self._incident: Incident = coordinator.data[situation_id]
        self._apply()

    @property
    def icon(self) -> str:
        """Return an icon for what is happening, also shown on the map."""
        return self._incident.icon

    def _apply(self) -> None:
        incident = self._incident
        self._attr_name = incident.title
        self._attr_latitude = incident.latitude
        self._attr_longitude = incident.longitude
        self._attr_distance = incident.distance_km

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return incident details."""
        data = self._incident.as_dict()
        data.pop("latitude", None)
        data.pop("longitude", None)
        data.pop("distance_km", None)
        data["external_id"] = data.pop("situation_id")
        return data

    @callback
    def _handle_coordinator_update(self) -> None:
        """Update the pin, or remove it when the incident has ended."""
        incident = self.coordinator.data.get(self.situation_id)
        if incident is None or incident.latitude is None:
            registry = er.async_get(self.hass)
            if registry.async_get(self.entity_id):
                registry.async_remove(self.entity_id)
            else:
                self.hass.async_create_task(self.async_remove(force_remove=True))
            return
        self._incident = incident
        self._apply()
        super()._handle_coordinator_update()

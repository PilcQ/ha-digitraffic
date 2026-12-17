"""Sensor for the number of active Digitraffic incidents."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import ATTRIBUTION, DOMAIN, MAX_SENSOR_ATTR_INCIDENTS, NAME
from .coordinator import DigitrafficConfigEntry, DigitrafficCoordinator

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: DigitrafficConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the incident count sensor."""
    async_add_entities([DigitrafficIncidentCountSensor(entry.runtime_data)])


class DigitrafficIncidentCountSensor(CoordinatorEntity[DigitrafficCoordinator], SensorEntity):
    """Number of active incidents that match the filters."""

    _attr_has_entity_name = True
    _attr_translation_key = "active_incidents"
    _attr_attribution = ATTRIBUTION
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, coordinator: DigitrafficCoordinator) -> None:
        """Initialize the sensor."""
        super().__init__(coordinator)
        entry = coordinator.config_entry
        self._attr_unique_id = f"{entry.entry_id}_active_incidents"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            manufacturer="Fintraffic",
            model=f"{NAME} traffic messages",
            entry_type=DeviceEntryType.SERVICE,
            configuration_url="https://www.digitraffic.fi/en/road-traffic/",
        )

    @property
    def native_value(self) -> int:
        """Return the number of matching incidents."""
        return len(self.coordinator.data)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return the nearest incidents."""
        incidents = sorted(
            self.coordinator.data.values(),
            key=lambda i: i.distance_km if i.distance_km is not None else float("inf"),
        )
        settings = self.coordinator.settings
        return {
            # The area's centre and radius, so dashboard cards can show the right place.
            "center_latitude": settings.latitude,
            "center_longitude": settings.longitude,
            "radius_km": settings.radius_km,
            "accidents": sum(1 for i in incidents if i.is_accident),
            "total_in_finland": self.coordinator.total_count,
            "incidents": [
                {
                    "title": i.title,
                    "type": i.announcement_type,
                    "category": i.category,
                    "kind": i.kind,
                    "road": i.road,
                    "distance_km": i.distance_km,
                    "situation_id": i.situation_id,
                }
                for i in incidents[:MAX_SENSOR_ATTR_INCIDENTS]
            ],
        }

"""Diagnostics support for Digitraffic."""

from __future__ import annotations

from collections import Counter
from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.const import CONF_LATITUDE, CONF_LONGITUDE, CONF_NAME
from homeassistant.core import HomeAssistant

from .const import CONF_ROADS
from .coordinator import DigitrafficConfigEntry

# The name, the roads and the incidents nearby all show where the user lives.
TO_REDACT = {CONF_LATITUDE, CONF_LONGITUDE, CONF_NAME, CONF_ROADS}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: DigitrafficConfigEntry
) -> dict[str, Any]:
    """Return diagnostics for a config entry.

    Distances and single incidents are left out: their public positions would
    reveal the monitored location.
    """
    coordinator = entry.runtime_data
    return {
        "entry": {
            "data": async_redact_data(dict(entry.data), TO_REDACT),
            "options": async_redact_data(dict(entry.options), TO_REDACT),
        },
        "last_update_success": coordinator.last_update_success,
        "total_in_finland": coordinator.total_count,
        "matching": len(coordinator.data or {}),
        "types": dict(Counter(i.announcement_type for i in (coordinator.data or {}).values())),
    }

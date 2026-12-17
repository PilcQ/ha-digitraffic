"""Diagnostics support for Digitraffic."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.const import CONF_LATITUDE, CONF_LONGITUDE
from homeassistant.core import HomeAssistant

from .coordinator import DigitrafficConfigEntry

TO_REDACT = {CONF_LATITUDE, CONF_LONGITUDE}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: DigitrafficConfigEntry
) -> dict[str, Any]:
    """Return diagnostics for a config entry.

    Distances are left out: together with the public incident positions they
    would reveal the monitored location.
    """
    coordinator = entry.runtime_data
    return {
        "entry": {
            "title": entry.title,
            "data": dict(entry.data),
            "options": async_redact_data(dict(entry.options), TO_REDACT),
        },
        "last_update_success": coordinator.last_update_success,
        "total_in_finland": coordinator.total_count,
        "matching": len(coordinator.data or {}),
        "incidents": [
            {
                "situation_id": i.situation_id,
                "version": i.version,
                "type": i.announcement_type,
                "roads": i.roads,
            }
            for i in (coordinator.data or {}).values()
        ],
    }

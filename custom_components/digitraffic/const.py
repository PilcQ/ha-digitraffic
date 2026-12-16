"""Constants for the Digitraffic integration."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "digitraffic"
NAME: Final = "Digitraffic"
ATTRIBUTION: Final = "Data: Fintraffic / digitraffic.fi, license CC 4.0 BY"

API_BASE_URL: Final = "https://tie.digitraffic.fi"
API_TRAFFIC_ANNOUNCEMENTS: Final = "/api/traffic-message/v2/traffic-announcements"
USER_AGENT_APP: Final = "ha-digitraffic"

CONF_ROADS: Final = "roads"
CONF_ACCIDENTS_ONLY: Final = "accidents_only"
CONF_SCAN_INTERVAL: Final = "scan_interval"
CONF_LOCATION: Final = "location"

DEFAULT_NAME: Final = "Home"
DEFAULT_RADIUS_KM: Final = 20.0
DEFAULT_SCAN_INTERVAL_MIN: Final = 5
MIN_SCAN_INTERVAL_MIN: Final = 1
MAX_SCAN_INTERVAL_MIN: Final = 60
DEFAULT_SCAN_INTERVAL: Final = timedelta(minutes=DEFAULT_SCAN_INTERVAL_MIN)

SOURCE: Final = "digitraffic"

EVENT_INCIDENT_NEW: Final = "digitraffic_incident_new"
EVENT_INCIDENT_UPDATED: Final = "digitraffic_incident_updated"
EVENT_INCIDENT_CLEARED: Final = "digitraffic_incident_cleared"

SIGNAL_NEW_INCIDENTS: Final = "digitraffic_new_incidents_{}"

MAX_SENSOR_ATTR_INCIDENTS: Final = 20

"""Data models and parsing for Digitraffic traffic announcements."""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass, field
from datetime import datetime
import logging
import math
import re
from typing import Any

_LOGGER = logging.getLogger(__name__)

EARTH_RADIUS_KM = 6371.0088

_ROAD_PREFIX = re.compile(r"^(vt|kt|st|mt|tie|road|valtatie|kantatie)\s*", re.IGNORECASE)
_DETOUR = re.compile(r"kiertotie|detour", re.IGNORECASE)
_ISO_DURATION = re.compile(r"^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:\d+(?:\.\d+)?S)?)?$")

CATEGORY_ACCIDENT = "accident"
CATEGORY_CLOSURE = "closure"
CATEGORY_OTHER = "other"

# Event kinds, most important first: the first matching rule wins.
KIND_ACCIDENT = "accident"
KIND_FIRE = "fire"
KIND_VEHICLE = "vehicle"
KIND_ANIMAL = "animal"
KIND_OBSTACLE = "obstacle"
KIND_WEATHER = "weather"
KIND_CLOSURE = "closure"
KIND_LANE_CLOSURE = "lane_closure"
KIND_ROADWORK = "roadwork"
KIND_FERRY = "ferry"
KIND_TRAFFIC_LIGHTS = "traffic_lights"
KIND_SPECIAL_TRANSPORT = "special_transport"
KIND_RESTRICTION = "restriction"
KIND_CONGESTION = "congestion"
KIND_OTHER = "other"

_KIND_RULES: tuple[tuple[str, re.Pattern[str]], ...] = (
    (KIND_FIRE, re.compile(r"tulipalo|maastopalo|palava|savua|\bfire\b|smoke")),
    (
        KIND_VEHICLE,
        re.compile(
            r"rikkoutun|tielle jää|jäänyt tielle|pysähtyn|ajoneuvo tiellä|kaatunut ajoneuvo"
            r"|broken.down|stranded|stalled|vehicle on the road"
        ),
    ),
    (KIND_ANIMAL, re.compile(r"eläin|hirvi|poro|peura|animal|elk|moose|reindeer|deer")),
    (
        KIND_OBSTACLE,
        re.compile(
            r"\beste\b|esteitä|kaatunut puu|puu tiellä|kiviä|tavaraa tiellä|obstacle|debris"
        ),
    ),
    (
        KIND_WEATHER,
        re.compile(
            r"liukas|keli|lumi|lunta|pyry|jäinen|jäätä|jäätyn|tulva|myrsky|tuuli|näkyvyys|sumu"
            r"|slippery|snow|\bice\b|icy|flood|storm|wind|visibility|fog"
        ),
    ),
    (KIND_LANE_CLOSURE, re.compile(r"ajokaist\w* suljettu|kaista suljettu|lane\w* closed")),
    (KIND_CLOSURE, re.compile(r"suljettu|suljetaan|katkaistu|closed")),
    (
        KIND_ROADWORK,
        re.compile(r"työ\b|työt\b|työmaa|kunnossapito|päällyst|roadwork|construction|works?\b"),
    ),
    (KIND_FERRY, re.compile(r"lautta|lautan|lossi|ferry")),
    (KIND_TRAFFIC_LIGHTS, re.compile(r"liikennevalo|traffic light")),
    (KIND_SPECIAL_TRANSPORT, re.compile(r"erikoiskuljetus|special transport|oversize")),
    (
        KIND_RESTRICTION,
        re.compile(r"suurin sallittu|kantavuus|painorajoitus|nopeusrajoitus|weight limit|height"),
    ),
    (KIND_CONGESTION, re.compile(r"ruuhka|jono|congestion|queue")),
)

KIND_ICONS: dict[str, str] = {
    KIND_ACCIDENT: "mdi:car-emergency",
    KIND_FIRE: "mdi:fire",
    KIND_VEHICLE: "mdi:car-wrench",
    KIND_ANIMAL: "mdi:paw",
    KIND_OBSTACLE: "mdi:sign-caution",
    KIND_WEATHER: "mdi:weather-snowy-rainy",
    KIND_CLOSURE: "mdi:boom-gate",
    KIND_LANE_CLOSURE: "mdi:arrow-collapse-horizontal",
    KIND_ROADWORK: "mdi:traffic-cone",
    KIND_FERRY: "mdi:ferry",
    KIND_TRAFFIC_LIGHTS: "mdi:traffic-light",
    KIND_SPECIAL_TRANSPORT: "mdi:truck-trailer",
    KIND_RESTRICTION: "mdi:car-off",
    KIND_CONGESTION: "mdi:car-multiple",
    KIND_OTHER: "mdi:alert-circle",
}


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Return the great-circle distance between two points in kilometres."""
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlmb = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlmb / 2) ** 2
    return 2 * EARTH_RADIUS_KM * math.asin(math.sqrt(a))


def _iter_points(geometry: dict[str, Any] | None) -> Iterable[tuple[float, float]]:
    """Yield (lat, lon) points of a GeoJSON geometry."""
    if not geometry:
        return
    gtype = geometry.get("type")
    coords = geometry.get("coordinates")
    if not coords:
        return
    if gtype == "Point":
        yield float(coords[1]), float(coords[0])
    elif gtype in ("LineString", "MultiPoint"):
        for lon, lat, *_ in coords:
            yield float(lat), float(lon)
    elif gtype in ("MultiLineString", "Polygon"):
        for line in coords:
            for lon, lat, *_ in line:
                yield float(lat), float(lon)
    elif gtype == "MultiPolygon":
        for poly in coords:
            for ring in poly:
                for lon, lat, *_ in ring:
                    yield float(lat), float(lon)


def _parse_dt(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None


def _iso_minutes(value: Any) -> int | None:
    """Return the minutes of an ISO 8601 duration such as PT1H30M."""
    if not isinstance(value, str) or not (match := _ISO_DURATION.match(value)):
        return None
    days, hours, minutes = (int(g) if g else 0 for g in match.groups())
    total = days * 1440 + hours * 60 + minutes
    return total or None


def _parse_estimated_duration(
    time_info: dict[str, Any],
) -> tuple[str | None, int | None, int | None]:
    """Return the informal text and the min/max minutes of an estimated duration."""
    est = time_info.get("estimatedDuration")
    if not isinstance(est, dict):
        return None, None, None
    informal = str(est.get("informal") or "").strip() or None
    return informal, _iso_minutes(est.get("minimum")), _iso_minutes(est.get("maximum"))


def _find_detour(features: list[dict[str, Any]], comment: str | None) -> str | None:
    """Return the detour instructions of an announcement, if any."""
    described = [
        str(f["description"]).strip()
        for f in features
        if f.get("description") and _DETOUR.search(f"{f.get('name', '')} {f['description']}")
    ]
    if described:
        return described[0]
    for line in (comment or "").splitlines():
        if _DETOUR.search(line):
            return line.strip()
    named = [str(f.get("name")).strip() for f in features if _DETOUR.search(str(f.get("name", "")))]
    return named[0] if named else None


def parse_road_filter(text: str | None) -> tuple[frozenset[int], tuple[str, ...]]:
    """Parse a road filter like 'Vt 3, 50, Kehä III' into numbers and names."""
    numbers: set[int] = set()
    names: list[str] = []
    for raw in (text or "").split(","):
        token = raw.strip()
        if not token:
            continue
        stripped = _ROAD_PREFIX.sub("", token).strip()
        if stripped.isdigit():
            numbers.add(int(stripped))
        else:
            names.append(token.casefold())
    return frozenset(numbers), tuple(names)


@dataclass(slots=True)
class Incident:
    """A single traffic announcement."""

    situation_id: str
    version: int
    announcement_type: str
    title: str
    description: str | None
    comment: str | None
    features: list[str]
    roads: list[int]
    road_names: list[str]
    municipalities: list[str]
    start_time: datetime | None
    end_time: datetime | None
    release_time: datetime | None
    version_time: datetime | None
    points: list[tuple[float, float]] = field(repr=False)
    latitude: float | None = None
    longitude: float | None = None
    distance_km: float | None = None
    detour: str | None = None
    estimated_duration: str | None = None
    estimated_duration_min: int | None = None
    estimated_duration_max: int | None = None

    @property
    def is_accident(self) -> bool:
        """Return True if this is an accident report."""
        return "accident" in self.announcement_type.lower() or any(
            "onnettomuus" in f.lower() for f in self.features
        )

    @property
    def category(self) -> str:
        """Return accident, closure or other, used for icons and card colours."""
        if self.is_accident:
            return CATEGORY_ACCIDENT
        text = " ".join([self.title, *self.features]).lower()
        if "suljettu" in text or "closed" in text:
            return CATEGORY_CLOSURE
        return CATEGORY_OTHER

    @property
    def kind(self) -> str:
        """Return what is happening, for icons: accident, roadwork, closure and so on.

        The primary features are checked first, then the title and the comment,
        so a side note such as "traffic may be congested" does not win.
        """
        if self.is_accident:
            return KIND_ACCIDENT
        for texts in (self.features, [self.title, self.comment or ""]):
            text = " ".join(texts).lower()
            for kind, pattern in _KIND_RULES:
                if pattern.search(text):
                    return kind
        return KIND_OTHER

    @property
    def icon(self) -> str:
        """Return the Material Design icon of the event kind."""
        return KIND_ICONS[self.kind]

    @property
    def road(self) -> int | None:
        """Return the primary road number."""
        return self.roads[0] if self.roads else None

    def locate(self, home_lat: float, home_lon: float) -> None:
        """Set the pin to the point of the geometry closest to home."""
        best: tuple[float, float, float] | None = None
        for lat, lon in self.points:
            dist = haversine_km(home_lat, home_lon, lat, lon)
            if best is None or dist < best[0]:
                best = (dist, lat, lon)
        if best is None:
            self.latitude = self.longitude = self.distance_km = None
            return
        self.distance_km = round(best[0], 2)
        self.latitude = best[1]
        self.longitude = best[2]

    def matches_roads(self, numbers: frozenset[int], names: tuple[str, ...]) -> bool:
        """Return True if the incident is on one of the given roads."""
        if not numbers and not names:
            return True
        if numbers.intersection(self.roads):
            return True
        haystack = " ".join([self.title, *self.road_names]).casefold()
        return any(name in haystack for name in names)

    def as_dict(self) -> dict[str, Any]:
        """Return a JSON-friendly summary used in events and attributes."""
        return {
            "situation_id": self.situation_id,
            "version": self.version,
            "type": self.announcement_type,
            "category": self.category,
            "kind": self.kind,
            "title": self.title,
            "description": self.description,
            "comment": self.comment,
            "features": self.features,
            "road": self.road,
            "road_name": self.road_names[0] if self.road_names else None,
            "municipality": self.municipalities[0] if self.municipalities else None,
            "start_time": self.start_time.isoformat() if self.start_time else None,
            "end_time": self.end_time.isoformat() if self.end_time else None,
            "estimated_duration": self.estimated_duration,
            "estimated_duration_min": self.estimated_duration_min,
            "estimated_duration_max": self.estimated_duration_max,
            "detour": self.detour,
            "latitude": self.latitude,
            "longitude": self.longitude,
            "distance_km": self.distance_km,
        }


def _pick_announcement(announcements: list[dict[str, Any]], language: str) -> dict[str, Any]:
    for ann in announcements:
        if ann.get("language") == language:
            return ann
    return announcements[0] if announcements else {}


def _feature_text(feature: dict[str, Any]) -> str:
    name = str(feature.get("name", "")).strip()
    if (quantity := feature.get("quantity")) is not None:
        name = f"{name} {quantity}{(' ' + feature['unit']) if feature.get('unit') else ''}"
    if desc := feature.get("description"):
        name = f"{name}: {desc}"
    return name


def parse_feature(feature: dict[str, Any], language: str = "fi") -> Incident | None:
    """Parse one GeoJSON feature into an Incident."""
    props = feature.get("properties") or {}
    situation_id = props.get("situationId")
    if not situation_id:
        return None
    ann = _pick_announcement(props.get("announcements") or [], language)
    time_info = ann.get("timeAndDuration") or {}
    road_loc = (ann.get("locationDetails") or {}).get("roadAddressLocation") or {}

    roads: list[int] = []
    road_names: list[str] = []
    municipalities: list[str] = []
    for key in ("primaryPoint", "secondaryPoint"):
        point = road_loc.get(key) or {}
        road = (point.get("roadAddress") or {}).get("road")
        if isinstance(road, int) and road not in roads:
            roads.append(road)
        if (rname := point.get("roadName")) and rname not in road_names:
            road_names.append(rname)
        if (mun := point.get("municipality")) and mun not in municipalities:
            municipalities.append(mun)

    raw_features = [f for f in ann.get("features") or [] if isinstance(f, dict)]
    comment = (ann.get("comment") or "").strip() or None
    informal, est_min, est_max = _parse_estimated_duration(time_info)

    return Incident(
        situation_id=situation_id,
        version=int(props.get("version") or 0),
        announcement_type=str(props.get("trafficAnnouncementType") or "general"),
        title=str(ann.get("title") or situation_id).strip(),
        description=(ann.get("location") or {}).get("description"),
        comment=comment,
        features=[_feature_text(f) for f in raw_features if f.get("name")],
        roads=roads,
        road_names=road_names,
        municipalities=municipalities,
        start_time=_parse_dt(time_info.get("startTime")),
        end_time=_parse_dt(time_info.get("endTime")),
        release_time=_parse_dt(props.get("releaseTime")),
        version_time=_parse_dt(props.get("versionTime")),
        points=list(_iter_points(feature.get("geometry"))),
        detour=_find_detour(raw_features, comment),
        estimated_duration=informal,
        estimated_duration_min=est_min,
        estimated_duration_max=est_max,
    )


def parse_collection(data: dict[str, Any], language: str = "fi") -> list[Incident]:
    """Parse a GeoJSON FeatureCollection.

    A malformed announcement is skipped, so it cannot hide the others.
    """
    incidents: list[Incident] = []
    for feature in data.get("features") or []:
        try:
            incident = parse_feature(feature, language)
        except (AttributeError, IndexError, KeyError, TypeError, ValueError) as err:
            _LOGGER.debug("Skipped a malformed announcement: %s", type(err).__name__)
            continue
        if incident is not None:
            incidents.append(incident)
    return incidents

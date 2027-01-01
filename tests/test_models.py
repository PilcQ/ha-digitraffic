"""Tests for parsing and filtering."""

from __future__ import annotations

from typing import Any

import pytest

from custom_components.digitraffic.models import (
    haversine_km,
    parse_collection,
    parse_road_filter,
)


def test_haversine() -> None:
    """Helsinki to Tampere is about 160 km."""
    assert 155 < haversine_km(60.1699, 24.9384, 61.4978, 23.7610) < 165


@pytest.mark.parametrize(
    ("text", "numbers", "names"),
    [
        ("", frozenset(), ()),
        ("3, Vt 4, kt 50", frozenset({3, 4, 50}), ()),
        ("Kehä III, 1", frozenset({1}), ("kehä iii",)),
        (" , ,", frozenset(), ()),
    ],
)
def test_parse_road_filter(text: str, numbers: frozenset[int], names: tuple[str, ...]) -> None:
    """Road filter accepts numbers with prefixes and names."""
    assert parse_road_filter(text) == (numbers, names)


def test_parse_collection(announcements: dict[str, Any]) -> None:
    """Every real feature is parsed."""
    incidents = parse_collection(announcements)
    assert len(incidents) == len(announcements["features"])
    first = next(i for i in incidents if i.situation_id == "GUID50474957")
    assert first.is_accident
    assert first.roads == [29]
    assert first.road_names == ["Kemi -Tornio moottoritie"]
    assert first.municipalities == ["Tornio"]
    assert first.points
    first.locate(65.84, 24.25)
    assert first.distance_km is not None and first.distance_km < 2


def test_matches_roads(announcements: dict[str, Any]) -> None:
    """Road filters match numbers and names."""
    incident = next(i for i in parse_collection(announcements) if i.situation_id == "GUID50474957")
    assert incident.matches_roads(frozenset(), ())
    assert incident.matches_roads(frozenset({29}), ())
    assert not incident.matches_roads(frozenset({3}), ())
    assert incident.matches_roads(frozenset(), ("kemi -tornio",))


def test_feature_with_quantity(announcements: dict[str, Any]) -> None:
    """Feature quantities are included in the text."""
    incident = next(i for i in parse_collection(announcements) if i.situation_id == "GUID50474674")
    assert "Ajoneuvon suurin sallittu korkeus 4.1 m" in incident.features
    assert not incident.is_accident


def test_missing_geometry() -> None:
    """A feature without geometry has no location."""
    data = {
        "features": [
            {"geometry": None, "properties": {"situationId": "X", "announcements": []}},
            {"properties": {}},
        ]
    }
    incidents = parse_collection(data)
    assert len(incidents) == 1
    incidents[0].locate(60.0, 25.0)
    assert incidents[0].latitude is None


def test_detour_and_category(announcements: dict[str, Any]) -> None:
    """Detour text comes from a feature description or the comment."""
    incidents = parse_collection(announcements)
    detours = {i.detour for i in incidents if i.detour}
    assert "Kiertotie teiden VT 9 ja MT 2254 kautta" in detours
    assert "Kiertotie Vanhatie kautta." in detours
    assert not any("kiertoliittymä" in d.lower() for d in detours)
    accident = next(i for i in incidents if i.situation_id == "GUID50474957")
    assert accident.category == "accident"
    assert accident.as_dict()["category"] == "accident"
    assert {i.category for i in incidents} <= {"accident", "closure", "other"}


def test_estimated_duration() -> None:
    """Estimated duration is parsed from informal text and ISO durations."""
    data = {
        "features": [
            {
                "properties": {
                    "situationId": "X",
                    "announcements": [
                        {
                            "title": "Tie suljettu",
                            "timeAndDuration": {
                                "estimatedDuration": {
                                    "informal": "1 - 3 tuntia",
                                    "minimum": "PT1H",
                                    "maximum": "PT2H30M",
                                }
                            },
                        }
                    ],
                }
            }
        ]
    }
    incident = parse_collection(data)[0]
    assert incident.estimated_duration == "1 - 3 tuntia"
    assert incident.estimated_duration_min == 60
    assert incident.estimated_duration_max == 150
    assert incident.category == "closure"
    assert incident.detour is None


def _incident(features: list[str], title: str = "Tie 3, Hyvinkää. Liikennetiedote.", **kw: Any):
    data = {
        "features": [
            {
                "properties": {
                    "situationId": "X",
                    "trafficAnnouncementType": kw.get("type", "general"),
                    "announcements": [
                        {
                            "title": title,
                            "comment": kw.get("comment"),
                            "features": [{"name": f} for f in features],
                        }
                    ],
                }
            }
        ]
    }
    return parse_collection(data)[0]


@pytest.mark.parametrize(
    ("features", "kind", "icon"),
    [
        (["Onnettomuus", "Tie on suljettu liikenteeltä"], "accident", "mdi:car-emergency"),
        (["Tulipalo", "Savua tiellä"], "fire", "mdi:fire"),
        (["Rikkoutunut ajoneuvo"], "vehicle", "mdi:car-wrench"),
        (["Eläin tiellä"], "animal", "mdi:paw"),
        (["Kaatunut puu tiellä"], "obstacle", "mdi:sign-caution"),
        (["Liukas keli"], "weather", "mdi:weather-snowy-rainy"),
        (["Tie on suljettu liikenteeltä"], "closure", "mdi:boom-gate"),
        (["Ajokaistoja suljettu liikenteeltä"], "lane_closure", "mdi:arrow-collapse-horizontal"),
        (["Tietyö"], "roadwork", "mdi:traffic-cone"),
        (["Lauttaliikenne on keskeytetty"], "ferry", "mdi:ferry"),
        (["Lautan kantavuus on muuttunut"], "ferry", "mdi:ferry"),
        (["Liikennevalot epäkunnossa"], "traffic_lights", "mdi:traffic-light"),
        (["Erikoiskuljetus"], "special_transport", "mdi:truck-trailer"),
        (["Ajoneuvon suurin sallittu korkeus 4.1 m"], "restriction", "mdi:car-off"),
        (["Liikenne ruuhkautuu"], "congestion", "mdi:car-multiple"),
        ([], "other", "mdi:alert-circle"),
    ],
)
def test_kind(features: list[str], kind: str, icon: str) -> None:
    """The event kind and its icon come from the features."""
    incident = _incident(features)
    assert incident.kind == kind
    assert incident.icon == icon
    assert incident.as_dict()["kind"] == kind


def test_kind_features_before_comment() -> None:
    """A primary feature wins over a side note in the comment."""
    incident = _incident(["Tietyö"], comment="Liikenne saattaa ruuhkautua. Tie suljetaan yöllä.")
    assert incident.kind == "roadwork"
    assert _incident([], comment="Alikulku on suljettu liikenteeltä.").kind == "closure"
    assert _incident([], type="accident report").kind == "accident"


@pytest.mark.parametrize(
    "bad",
    [
        "text",
        {"properties": ["x"]},
        {"properties": {"situationId": "X", "version": "v1"}},
        {"properties": {"situationId": "X", "releaseTime": 5}},
        {
            "properties": {"situationId": "X"},
            "geometry": {"type": "Point", "coordinates": [None, None]},
        },
    ],
)
def test_malformed_announcement_is_skipped(announcements: dict[str, Any], bad: Any) -> None:
    """One malformed announcement does not hide the others."""
    count = len(parse_collection(announcements))
    announcements["features"].insert(0, bad)
    assert len(parse_collection(announcements)) == count

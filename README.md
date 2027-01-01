# Digitraffic Traffic Messages for Home Assistant

[![Validate](https://github.com/PilcQ/ha-digitraffic/actions/workflows/validate.yml/badge.svg)](https://github.com/PilcQ/ha-digitraffic/actions/workflows/validate.yml)
[![Tests](https://github.com/PilcQ/ha-digitraffic/actions/workflows/tests.yml/badge.svg)](https://github.com/PilcQ/ha-digitraffic/actions/workflows/tests.yml)
[![Marketplace](https://img.shields.io/badge/Marketplace-Default-41BDF5.svg?logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=PilcQ&repository=ha-digitraffic&category=integration)
[![GitHub release](https://img.shields.io/github/v/release/PilcQ/ha-digitraffic)](https://github.com/PilcQ/ha-digitraffic/releases)
[![License](https://img.shields.io/github/license/PilcQ/ha-digitraffic)](LICENSE)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2026.3%2B-41BDF5.svg?logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![Installations](https://img.shields.io/badge/dynamic/json?label=installations&query=%24.digitraffic.total&url=https%3A%2F%2Fanalytics.home-assistant.io%2Fcustom_integrations.json&color=41BDF5&logo=homeassistant&logoColor=white)](https://analytics.home-assistant.io/custom_integrations.json)
[![Last commit](https://img.shields.io/github/last-commit/PilcQ/ha-digitraffic)](https://github.com/PilcQ/ha-digitraffic/commits/main)
[![Issues](https://img.shields.io/github/issues/PilcQ/ha-digitraffic)](https://github.com/PilcQ/ha-digitraffic/issues)
[![Stars](https://img.shields.io/github/stars/PilcQ/ha-digitraffic?style=flat)](https://github.com/PilcQ/ha-digitraffic/stargazers)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-pilcq-FFDD00?logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/pilcq)

Real-time road traffic announcements from Finland (accidents, road and lane closures, stranded vehicles and other disruptions) from the open [Fintraffic Digitraffic](https://www.digitraffic.fi/en/road-traffic/) API, shown as pins on the Home Assistant map.

No API key or account is needed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img src="docs/screenshot.png" alt="Digitraffic card: a map with incident icons and a list of nearby accidents, closures and roadworks" width="800">
</picture>

_Illustrative example with made-up incidents near Riihimäki. In Home Assistant the card's map shows OpenStreetMap. Map data © OpenStreetMap contributors._

> 🇫🇮 **Suomeksi:** Fintrafficin liikennetiedotteet (onnettomuudet, kaistasulut ja muut häiriöt) Home Assistantin karttaan. Suodata säteen (esim. 20 km kotoa) tai tienumeron (esim. Vt 3, Kehä III) mukaan. Asetukset ja käyttöliittymä ovat suomeksi ja englanniksi.

> 🌐 **Suomeksi, kuvien kanssa:** [mitä integraatio tekee ja miten saat sen käyttöön](https://www.kulppalabs.fi/home-assistant/digitraffic/) · *Introduction in Finnish at Kulppa Labs*

## Features

- 📍 **Map pins** (`geo_location`) for every matching announcement, placed on the point of the affected road closest to your location
- 🗂️ **Dashboard card** included: map and incident list, nearest first, with a visual editor
- 👪 **People on the map** (optional): the card can also show where the people in Home Assistant's People list are
- 🔢 **Sensor** with the number of active incidents, and the nearest 20 as attributes
- ⚡ **Events** for automations: `digitraffic_incident_new`, `digitraffic_incident_updated`, `digitraffic_incident_cleared`
- 🎯 **Filters**: radius around any location, road numbers or names, accidents only
- ⏱️ **Configurable update interval** (1 to 60 minutes, default 5)
- 🏠 **Several areas**: add the integration again for Work, the cottage and so on
- 🇫🇮 🇬🇧 Finnish and English translations, diagnostics download

## Installation

### Marketplace (recommended)

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=PilcQ&repository=ha-digitraffic&category=integration)

1. Click the button above, or search for **Digitraffic Traffic Messages** in the Home Assistant Marketplace. The integration is in the default list, so no custom repository is needed.
2. Install it and restart Home Assistant.

### Manual

1. Download `digitraffic.zip` from the [latest release](https://github.com/PilcQ/ha-digitraffic/releases/latest).
2. Unpack it into `config/custom_components/digitraffic/`.
3. Restart Home Assistant.

## Configuration

[![Open your Home Assistant instance and start setting up a new integration.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=digitraffic)

Go to **Settings → Devices & services → Add integration → Digitraffic Traffic Messages**.

| Option | Description | Default |
| --- | --- | --- |
| Name | Name of the area, for example Home | Home |
| Location | Centre point for the radius and distances | Your home |
| Radius | Distance in km. `0` means the whole of Finland | 20 km |
| Roads | Comma separated road numbers or names, e.g. `3, Vt 4, Kehä III`. Empty means all roads | empty |
| Accidents only | Only accident reports | off |
| Update interval | Minutes between updates | 5 |

All options except the name can be changed later with **Configure**.

Road numbers may be written with a prefix (`Vt 3`, `kt 50`, `st 130`, `mt 2250`). Other text is matched against the road name and the announcement title, so `Kehä III` works too.

## Entities

| Entity | Description |
| --- | --- |
| `sensor.<name>_active_incidents` | Number of matching incidents. Attributes: `center_latitude`, `center_longitude`, `radius_km` (the area), `accidents`, `total_in_finland`, `incidents` (nearest 20, each with `title`, `type`, `category`, `kind`, `road`, `distance_km`, `situation_id`) |
| `geo_location.*` | One pin per incident. State is the distance in km. Attributes: `type`, `category` (`accident`, `closure` or `other`), `kind` (see [Icons](#icons)), `title`, `description`, `comment`, `features`, `road`, `road_name`, `municipality`, `start_time`, `end_time`, `estimated_duration`, `estimated_duration_min`, `estimated_duration_max` (minutes), `detour`, `external_id`. Pins belong to the same device as the area's sensor |

Pins appear and disappear automatically.

## Dashboard card

The integration includes its own **Digitraffic card**: a map and a list of incidents, nearest first, with an icon for what is happening (see [Icons](#icons)). Tap a row to see the details, the detour and the estimated duration, and to centre the map on it; tap a pin to open its row. The map is [OpenStreetMap](https://www.openstreetmap.org/), with a dark style for dark themes, the area's radius as a dashed circle, and zoom buttons. An own tile server can be set with `tile_url`. Each card shows its own area: a card for the cottage centres on the cottage, not on your home. There is nothing extra to install. The card loads automatically and is updated together with the integration (reload the browser once after an update).

On a phone, **one finger** moves the map and two fingers zoom. In the card editor you can switch to two-finger moving, so one finger scrolls the dashboard. The **full screen** button opens the map over the whole screen, where one finger moves it and a tap on a pin shows its details on the map; close it with ✕. With a mouse, drag to move and use **+ / −**, double-click or Ctrl/⌘ + mouse wheel to zoom.

Go to **Edit dashboard → Add card** and search for **Digitraffic**, or choose **Manual** and paste:

```yaml
type: custom:digitraffic-card
entity: sensor.home_active_incidents
title: Traffic near home
max_rows: 5
show_map: true
map_height: 220
types:
  - accident
  - closure
  - other
```

Change `sensor.home_active_incidents` if you named the area something other than Home. Every option can also be set in the card's visual editor. All options are listed in the [card's documentation](https://github.com/PilcQ/ha-digitraffic-card#options).

### People on the map

The card can also show the people of Home Assistant's **Settings → People** list, with their pictures. It is off by default. Turn on **Show people on the map** in the card editor, or add this to the YAML:

```yaml
show_people: true
people: # optional, leave out to show everyone
  - person.anna
  - person.ville
```

Tap a person for more information. People do not move the view, so someone outside the area is found by zooming out. A person needs a device tracker with a location, for example the Home Assistant Companion app. Everyone who can open the dashboard sees the people on the card.

> 🇫🇮 **Suomeksi:** Laita kortin editorista päälle **Näytä henkilöt kartalla**, niin kartalla näkyvät Home Assistantin Henkilöt-listan ihmiset. Voit myös valita, ketkä näytetään.

## Icons

Each incident gets an icon for what is happening. The same icon is used on the map pin, in the card's list and as the `geo_location` entity's icon. The colour comes from the type: red for accidents, orange for closures and yellow for everything else. The first matching kind in this table wins, and the announcement's own details are checked before its title and comment.

| Icon | Kind (`kind`) | Suomeksi | English | Shown when the announcement mentions |
| :--: | --- | --- | --- | --- |
| <img src="docs/icons/accident.svg" width="32" height="32" alt="Accident"> | `accident` | Onnettomuus | Accident | an accident report, or the feature *Onnettomuus* |
| <img src="docs/icons/fire.svg" width="32" height="32" alt="Fire"> | `fire` | Tulipalo | Fire | fire or smoke |
| <img src="docs/icons/vehicle.svg" width="32" height="32" alt="Stranded vehicle"> | `vehicle` | Ajoneuvo tiellä | Stranded vehicle | a broken-down or stopped vehicle |
| <img src="docs/icons/animal.svg" width="32" height="32" alt="Animal on the road"> | `animal` | Eläin tiellä | Animal on the road | an animal, elk or reindeer |
| <img src="docs/icons/obstacle.svg" width="32" height="32" alt="Obstacle"> | `obstacle` | Este tiellä | Obstacle | an obstacle, fallen tree or debris |
| <img src="docs/icons/weather.svg" width="32" height="32" alt="Weather"> | `weather` | Keli | Weather | slippery road, snow, ice, flood, storm, wind, fog or poor visibility |
| <img src="docs/icons/closure.svg" width="32" height="32" alt="Road closed"> | `closure` | Tie suljettu | Road closed | the road is closed |
| <img src="docs/icons/lane_closure.svg" width="32" height="32" alt="Lane closed"> | `lane_closure` | Kaista suljettu | Lane closed | one or more lanes are closed |
| <img src="docs/icons/roadwork.svg" width="32" height="32" alt="Roadworks"> | `roadwork` | Tietyö | Roadworks | roadworks, maintenance or paving |
| <img src="docs/icons/ferry.svg" width="32" height="32" alt="Ferry"> | `ferry` | Lautta | Ferry | a ferry is stopped or restricted |
| <img src="docs/icons/traffic_lights.svg" width="32" height="32" alt="Traffic lights"> | `traffic_lights` | Liikennevalot | Traffic lights | traffic lights are out of order |
| <img src="docs/icons/special_transport.svg" width="32" height="32" alt="Special transport"> | `special_transport` | Erikoiskuljetus | Special transport | an oversize transport |
| <img src="docs/icons/restriction.svg" width="32" height="32" alt="Restriction"> | `restriction` | Rajoitus | Restriction | height, weight or speed limits |
| <img src="docs/icons/congestion.svg" width="32" height="32" alt="Congestion"> | `congestion` | Ruuhka | Congestion | queues or congestion |
| <img src="docs/icons/other.svg" width="32" height="32" alt="Disruption"> | `other` | Häiriö | Disruption | anything else |

## Automation examples

### Blueprint: new incident nearby

Notifies your phone when a new traffic announcement appears in a followed area. Accidents only by default, but you can choose any of the [kinds](#icons).

[![Import the blueprint into Home Assistant](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FPilcQ%2Fha-digitraffic%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fdigitraffic%2Fnew_incident.yaml)

Import the blueprint, choose **Create automation**, pick your phone and save. Nothing is sent for announcements that were published while Home Assistant was off. Source: [`new_incident.yaml`](blueprints/automation/digitraffic/new_incident.yaml)

### Your own automation

Notify when a new accident appears near home:

```yaml
alias: Traffic accident nearby
triggers:
  - trigger: event
    event_type: digitraffic_incident_new
    event_data:
      name: Home
conditions:
  - condition: template
    value_template: "{{ 'accident' in trigger.event.data.type }}"
actions:
  - action: notify.mobile_app_phone
    data:
      title: "🚨 {{ trigger.event.data.title }}"
      message: >-
        {{ trigger.event.data.distance_km }} km away.
        {{ trigger.event.data.features | join(', ') }}
```

Event data contains `entry_id`, `name`, `situation_id`, `version`, `type`, `category`, `kind`, `title`, `description`, `comment`, `features`, `road`, `road_name`, `municipality`, `start_time`, `end_time`, `estimated_duration`, `estimated_duration_min`, `estimated_duration_max`, `detour`, `latitude`, `longitude` and `distance_km`.

## Data and attribution

| Source | What | Licence |
| ------ | ---- | ------- |
| [Fintraffic / digitraffic.fi](https://www.digitraffic.fi/en/) | Traffic announcements | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Map tiles in the dashboard card | © OpenStreetMap contributors, [ODbL](https://opendatacommons.org/licenses/odbl/) |

The browser loads the card's map tiles straight from `tile.openstreetmap.org`, so it needs internet access; the list and the entities work without it.

Data comes from Fintraffic / digitraffic.fi. The integration polls the REST endpoint `/api/traffic-message/v2/traffic-announcements` and identifies itself with the `Digitraffic-User` header, as Digitraffic asks. If nothing has changed since the last update, the feed is not downloaded again. Announcements are published in Finnish.

This is an unofficial integration and is not affiliated with Fintraffic.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| No pins and the sensor is 0 | There may be nothing near you. Set the radius to `0` for a moment to see the whole of Finland. |
| An incident is missing | Check the **Roads** and **Accidents only** filters under **Configure**. Clear **Roads** to see every road. |
| "Failed to connect to Digitraffic" | Check your internet connection and the [Digitraffic service status](https://status.digitraffic.fi/), then try again. |
| The card is missing or old | Restart Home Assistant and reload the page. In the mobile app, reset the frontend cache in the app's debugging settings. |
| The card shows the wrong area | Choose the area's sensor in the card's `entity` option. |
| The card's map stays grey | The browser cannot reach `tile.openstreetmap.org` (no internet, ad blocker or firewall), or it runs an old copy of the card: reload with Ctrl+Shift+R. |

## Removal

1. Remove the Digitraffic cards from your dashboards, and automations that use the `digitraffic_incident_*` events.
2. Go to **Settings → Devices & services → Digitraffic Traffic Messages** and choose **Delete** from the menu (⋮) of each area.
3. Remove the integration in the Marketplace, or delete `config/custom_components/digitraffic` if you installed it manually.
4. Restart Home Assistant.

## Support

More integrations and phone apps for Finland: [Kulppa Labs](https://www.kulppalabs.fi/home-assistant/).

- 🐛 Found a bug or have an idea? [Open an issue](https://github.com/PilcQ/ha-digitraffic/issues).
- 💬 Include the diagnostics file (**Settings → Devices & services → Digitraffic → ⋮ → Download diagnostics**) with bug reports. It does not contain your location.
- ⭐ If you find this useful, star the repository.

If this integration helps you, you can support its development:

<a href="https://www.buymeacoffee.com/pilcq" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

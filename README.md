# Digitraffic Traffic Messages for Home Assistant

[![Validate](https://github.com/PilcQ/ha-digitraffic/actions/workflows/validate.yml/badge.svg)](https://github.com/PilcQ/ha-digitraffic/actions/workflows/validate.yml)
[![Tests](https://github.com/PilcQ/ha-digitraffic/actions/workflows/tests.yml/badge.svg)](https://github.com/PilcQ/ha-digitraffic/actions/workflows/tests.yml)
[![Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-41BDF5.svg?logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=PilcQ&repository=ha-digitraffic&category=integration)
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

> 🇫🇮 **Suomeksi:** Fintrafficin liikennetiedotteet (onnettomuudet, kaistasulut ja muut häiriöt) Home Assistantin karttaan. Suodata säteen (esim. 20 km kotoa) tai tienumeron (esim. Vt 3, Kehä III) mukaan. Asetukset ja käyttöliittymä ovat suomeksi ja englanniksi.

## Features

- 📍 **Map pins** (`geo_location`) for every matching announcement, placed on the point of the affected road closest to your location
- 🔢 **Sensor** with the number of active incidents, and the nearest 20 as attributes
- ⚡ **Events** for automations: `digitraffic_incident_new`, `digitraffic_incident_updated`, `digitraffic_incident_cleared`
- 🎯 **Filters**: radius around any location, road numbers or names, accidents only
- ⏱️ **Configurable update interval** (1 to 60 minutes, default 5)
- 🏠 **Several areas**: add the integration again for Work, the cottage and so on
- 🇫🇮 🇬🇧 Finnish and English translations, diagnostics download

## Installation

### Marketplace (recommended)

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=PilcQ&repository=ha-digitraffic&category=integration)

1. Click the button above, or search for **Digitraffic Traffic Messages** in the Home Assistant Marketplace.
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
| `sensor.<name>_active_incidents` | Number of matching incidents. Attributes: `accidents`, `total_in_finland`, `incidents` (nearest 20, each with `title`, `type`, `category`, `road`, `distance_km`, `situation_id`) |
| `geo_location.*` | One pin per incident. State is the distance in km. Attributes: `type`, `category` (`accident`, `closure` or `other`), `title`, `description`, `comment`, `features`, `road`, `road_name`, `municipality`, `start_time`, `end_time`, `estimated_duration`, `estimated_duration_min`, `estimated_duration_max` (minutes), `detour`, `external_id`. Pins belong to the same device as the area's sensor |

Pins appear and disappear automatically.

## Dashboard

The integration has no card of its own: it uses the built-in map and Markdown cards. Add a card in **Edit dashboard → Add card → Manual** and paste:

```yaml
type: vertical-stack
cards:
  - type: map
    title: Traffic messages
    hours_to_show: 0
    default_zoom: 9
    geo_location_sources:
      - digitraffic
    entities:
      - zone.home
  - type: markdown
    content: >-
      {% set s = 'sensor.home_active_incidents' %}
      **{{ states(s) }} active incidents** ({{ state_attr(s, 'accidents') }} accidents)

      {% for i in state_attr(s, 'incidents') or [] %}
      - {{ '🚨' if 'accident' in i.type else '⚠️' }} **{{ i.title }}** · {{ i.distance_km }} km
      {% endfor %}
```

Change `sensor.home_active_incidents` if you named the area something other than Home.

## Automation examples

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

Event data contains `entry_id`, `name`, `situation_id`, `version`, `type`, `category`, `title`, `description`, `comment`, `features`, `road`, `road_name`, `municipality`, `start_time`, `end_time`, `estimated_duration`, `estimated_duration_min`, `estimated_duration_max`, `detour`, `latitude`, `longitude` and `distance_km`.

## Data and attribution

Data comes from [Fintraffic / digitraffic.fi](https://www.digitraffic.fi/en/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The integration polls the REST endpoint `/api/traffic-message/v2/traffic-announcements` and identifies itself with the `Digitraffic-User` header, as Digitraffic asks. Announcements are published in Finnish.

This is an unofficial integration and is not affiliated with Fintraffic.

## Support

- 🐛 Found a bug or have an idea? [Open an issue](https://github.com/PilcQ/ha-digitraffic/issues).
- 💬 Include the diagnostics file (**Settings → Devices & services → Digitraffic → ⋮ → Download diagnostics**) with bug reports.
- ⭐ If you find this useful, star the repository.

If this integration helps you, you can support its development:

<a href="https://www.buymeacoffee.com/pilcq" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

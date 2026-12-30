# AGENTS.md

## Common rules (same in every PilcQ repo)

- Do not read the whole repository. Start with the files under "What to read first" and read more only when the task needs it.
- Search large files before reading them, and read only the relevant part.
- For bugs, find the cause first: read the failing code and every caller. For security reviews, read all related code.
- Make the smallest change that solves the task. No unrelated refactoring or new dependencies without asking.
- Run the tests before saying a change works. Say what you could not run.
- The repo is public: never commit secrets, private keys, tokens or personal data.
- Work on a branch and open a pull request. Do not push to `main`, tag or release without permission.
- Update `README.md` when behaviour, setup or files change.

## What to read first

Digitraffic: Home Assistant integration for Fintraffic's open road traffic data, with a bundled dashboard card.

1. `README.md` (only the sections the task needs)
2. `custom_components/digitraffic/manifest.json`
3. `custom_components/digitraffic/__init__.py`
4. `custom_components/digitraffic/coordinator.py` (data flow)

## Where things are

- Paths below are in `custom_components/digitraffic/` unless they start with a folder name.
- API client: `api.py`, data types: `models.py`
- Entities: `sensor.py`, `geo_location.py`; setup UI: `config_flow.py`
- `frontend/digitraffic-card.js` is built in the PilcQ/ha-digitraffic-card repo and bundled at release. Fix card bugs there.
- Translations: `translations/` (change every language together); tests: `tests/`

## Test

```bash
pip install -r requirements_test.txt
pip install ruff pytest-cov
ruff check . && ruff format --check .
pytest --cov --cov-fail-under=90
```

## Do not break

- CI requires at least 90 % test coverage.
- Releases run from Actions (`.github/workflows/release.yml`, manual run).
- Distribution is the Home Assistant Marketplace, not HACS. Once accepted to the Marketplace, the major version is at least 1.
- Releases are GitHub Releases with a downloadable file attached.
- `README.md` keeps its badges and, at the bottom, the support info with the Buy Me a Coffee (pilcq) link and badge.

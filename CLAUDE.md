# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build step

Source lives in `src/bosch-dishwasher-card.js` — **this is what you edit**. The root `bosch-dishwasher-card.js` is a build artifact produced by esbuild (Lit is bundled in, no CDN).

```bash
npm install                 # one-time
npm run build               # minified ESM bundle → ./bosch-dishwasher-card.js
npm run build:dev           # sourcemapped, non-minified (for dev/test.html)
```

**Never hand-edit the root `bosch-dishwasher-card.js`.** `dev/test.html` loads it, so after editing the source you must rebuild to see changes. Commit the rebuilt bundle alongside source changes — HACS downloads from `main`, not release assets.

## Development

```bash
# Local dev server (required — file:// blocks ES module imports)
python3 -m http.server 8080
# Open http://localhost:8080/dev/test.html
```

`dev/test.html` has 5 scenario buttons (Running / Idle / Finished / Aborted / Warnings) that swap a mock `hass` object. Use the browser console to verify `callService` calls when clicking controls.

After deploying a new version of `bosch-dishwasher-card.js` to HA, browsers aggressively cache the resource — either hard refresh (Cmd+Shift+R) or bump the resource URL version query (`/local/bosch-dishwasher-card.js?v=N`).

## Architecture

**Source file:** `src/bosch-dishwasher-card.js` — a LitElement custom element registered as `bosch-dishwasher-card`. Lit is imported as `from 'lit'` and bundled by esbuild into the root `bosch-dishwasher-card.js`.

**Entity ID convention:** All entity IDs are constructed from `entity_prefix` config:
```
${domain}.${entity_prefix}_${suffix}
```
e.g. `sensor.lavavajillas_operation_state`. The helpers `_entity(domain, suffix)`, `_state(domain, suffix)`, `_attr(domain, suffix, attr)`, and `_call(domain, service, suffix, data)` encapsulate this pattern — never construct entity IDs directly in templates.

**render() pattern:** All derived state is computed as `const` variables at the top of `render()` before the template. Never call `_state()` / `_isWarning()` / etc. inline inside the lit-html template — this breaks the established pattern and causes double evaluation.

**Re-render filtering (`shouldUpdate`):** HA fires a `hass` property update for *every* entity change in the system, not just ours. `shouldUpdate(changedProps)` compares the state-object references of the entities listed in `_watchedEntities()` (returns `false` if none changed). HA produces new state objects on every update, so reference equality is sufficient — no deep comparison needed. **When you add a new entity to the card, add it to `_watchedEntities()` or the card will look stale.**

**State helpers:**
- `_operationState()` → lowercased string from `sensor.{prefix}_operation_state`
- `_isRunning()` → `true` for `'run'` or `'running'`
- `_badge()` → `{text, cls}` for the status badge; unknown states surface as `s.toUpperCase()` (not silently as IDLE)
- `_isDoorOpen()` → `true` when door state is `'open'`
- `_isWarning(domain, suffix)` → `true` for state `'on'` or `'true'` (used for salt/rinse aid)
- `_finishTime()` → raw string from `program_finish_time`, or `null` if `'0'`/unavailable. **Check the actual HA sensor format** — if it returns an ISO timestamp or epoch instead of a human-readable string, format it here.

**Program labels:** The Home Connect integration exposes program keys like `dishcare_dishwasher_program_eco_50`. The module-level `PROGRAM_NAMES` map + `programLabel(key)` function translate them to human-readable strings (e.g. `'Eco 50°C'`). `programLabel` is used both for the header display and for the `<select>` options. It has an early-return guard: for `null` / `'unavailable'` / `'unknown'` it returns the key as-is — the header caller adds a second layer to show `'Detenido'` instead.

**Header program resolution:** `displayProgram` prefers `active_program`, falls back to `selected_program` when active is `unavailable` **or** `'unknown'` (the Bosch integration uses `unknown` when idle), and finally shows `'Detenido'` if both are unusable.

**Silence button (`silence_on_demand`):** The Bosch integration reports this switch as `unavailable` while the dishwasher is off/idle — it only becomes controllable mid-cycle. The button must stay disabled (`silenceAvailable` const) when the state is `unavailable`, otherwise users see a toggle that does nothing.

## Dial (`_renderDial`) — v3

The card's one visual idea: a brushed-steel bezel (CSS conic gradient, masked to a ring) around a glass window (SVG radial gradient whose stops change per phase) with a top-down spray arm. A dark central lens (r=44) keeps the readout legible; the arm turns around it.

- `_phase()` → `idle | off | running | paused | delayed | finished | error | offline`; it becomes a class on `.dial` and `phase-*` on `.wrap`, which sets `--bd-ring` (the state colour).
- Ring: `stroke-dashoffset` from `_ringProgress()` — program progress while running, full when finished, the remaining wait (12 h = full) while delayed.
- Motion only where it means something: arm spin + jets + ring shimmer while running, steam while finished. `prefers-reduced-motion` stops all of it.
- A 30 s `_tick` re-renders minutes-left / "starts at" between state changes.
- Config is a `hide` list (`hiddenFrom()`), so new parts show by default; legacy `sensors`/`controls` are read and migrated by the editor.
- `dev/test.html` stubs `<ha-icon>` with the MDI webfont (linked in the document head too — `@font-face` inside a shadow root is ignored).

## Program phase (v3.3)

`sensor.{prefix}_program_phase` (`none | pre_rinse | main_wash | final_rinse | drying`) exists **only on the local connection** (the key `Dishcare.Dishwasher.Status.ProgramPhase` is not in aiohomeconnect, so it travels in `coordinator.data.raw`, see `RAW_SENSORS` in `sensor.py`). The appliance keeps reporting its last phase after the wash ends, so the sensor says `none` unless the operation state is run/pause/action required. In the card, `_renderPhases()` draws a 4-step bar in the running panel and `_phaseName()` goes under the minutes in the dial; with no sensor (cloud only) or an unusable value neither draws and the layout is unchanged. Hide key: `phase`.

## Editor (v3.3)

`BoschDishwasherCardEditor` is a thin wrapper over `<ha-form>` (HA's schema form): a device selector filtered to this integration, a text field for the name, and one boolean per `HIDEABLE` entry (`show_<key>`), in two expandable groups (`group: 'info' | 'controls'`). It converts back to the stored shape (`device`, `name`, `hide: [...]`), so YAML configs keep working. Labels/help come from `I18N[lang]` (`ed_*`, `hide_<key>`, `hide_<key>_help`). Do **not** go back to hand-made `ha-textfield`/`ha-device-picker`: `ha-textfield` stopped rendering in recent HA and the name field silently disappeared. To add a hideable part: add it to `HIDEABLE`, add `hide_<key>` + `hide_<key>_help` in all four languages, and guard its render with `this._shown(key)`.

To try the editor against a real HA without installing anything, load the dashboard in edit mode with a headless browser and intercept `**/api/bosch_dishwasher/card.js*` to serve the local bundle.

## Times

`_clock(date)` follows the HA profile: `hass.locale.time_format` (`12` / `24` / `language` / `system`) and `time_zone` (`local` / `server` → `hass.config.time_zone`). Use it for every time of day; never call `toLocaleTimeString` directly.

## Consumed entities (verified against live HA)

The card expects these entities on `sensor.{prefix}_*` / `switch.{prefix}_*` / etc.:

| Domain | Suffix | Notes |
|--------|--------|-------|
| `switch` | `power` | Power toggle |
| `switch` | `vario_speed` | Turbo |
| `switch` | `silence_on_demand` | `unavailable` when idle |
| `switch` | `extra_dry` | Extra dry option |
| `switch` | `half_load` | Half load option |
| `select` | `active_program` | Read-only; `'unknown'` when idle |
| `select` | `selected_program` | Header fallback + dropdown source |
| `sensor` | `door` | `'open'` / `'closed'` |
| `sensor` | `operation_state` | `'run'` / `'ready'` / `'finished'` / `'aborting'` / ... |
| `sensor` | `program_progress` | 0–100 or `'unavailable'` |
| `sensor` | `program_phase` | local connection only; `none` outside a run |
| `sensor` | `program_finish_time` | human-readable string or `'unavailable'` |
| `sensor` | `salt_nearly_empty` | `'on'` → warning |
| `sensor` | `rinse_aid_nearly_empty` | `'on'` → warning |
| `binary_sensor` | `remote_control` | Remote enable indicator |
| `button` | `stop_program` | Stop button (press service) |

**Live-HA verification tip:** `sensor.{prefix}_operation_state` may return variants (`'run'` vs `'running'`, etc.) depending on Home Connect firmware. `_isRunning()` and `_badge()` currently handle both — extend them if you see new strings in HA Developer Tools → States.

## HA Installation & dashboard width

1. Copy `bosch-dishwasher-card.js` → `<HA config>/www/`
2. Register resource: Settings → Dashboards → ⋮ → Resources → `/local/bosch-dishwasher-card.js` (JavaScript module)
3. Add card:
```yaml
type: custom:bosch-dishwasher-card
entity_prefix: lavavajillas
name: Lavavajillas
```

**Full-width on Sections layout (HA 2024.3+):** add `grid_columns: full` to the card config.

**Full-width on Masonry layout:** wrap the card in a single-column `grid`:
```yaml
type: grid
columns: 1
cards:
  - type: custom:bosch-dishwasher-card
    entity_prefix: lavavajillas
    name: Lavavajillas
```

# Bosch Dishwasher

**English** | [Español](README.es.md) | [Deutsch](README.de.md) | [Português](README.pt.md)

A self-contained Home Assistant integration **and** Lovelace card for Bosch / Siemens / Neff / Balay dishwashers — over the Home Connect cloud API and, optionally, **directly on your local network**. One install, one device per dishwasher, and a dashboard card with no manual entity wiring.

This integration **does not depend on** Home Assistant's core `home_connect` component. It only knows about dishwashers and ships everything it needs.

![card while washing](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-running.png)

![card ready, details open](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-details.png)

## What you get

- A `bosch_dishwasher` integration that discovers every dishwasher on your Home Connect account and creates one device per appliance
- Full Home Connect entity coverage: power, child lock, all 9 option switches (Intensiv Zone, Brilliance Dry, VarioSpeed+, Silence on Demand, Half Load, Extra Dry, Hygiene+, Eco Dry, Zeolite Dry), program selectors, door, operation state, progress, remaining time, salt / rinse-aid warnings, remote control flags, open / pause / resume / stop buttons
- A Lovelace card auto-registered as `custom:bosch-dishwasher-card` with a point-and-click editor — no entity-id typing, no YAML
- Optional local (LAN) connection with automatic cloud fallback, plus maintenance data the cloud never exposes
- Start now or delayed, a *finished / aborted* event for automations, and a repair notice when the dishwasher drops off Wi-Fi
- English, Spanish, German, Portuguese and Italian
- DHCP discovery: HA auto-prompts you to configure the integration when a Bosch / Siemens / Neff / Balay appliance appears on your network

## Prerequisites

You need a **Home Connect Developer Portal** account and a registered application. This is **OAuth 2.0 with Client ID + Client Secret** — there is no "API key". Full step-by-step in [`docs/developer-portal-setup.md`](docs/developer-portal-setup.md).

Short version:

1. Sign up at <https://developer.home-connect.com/>
2. Register an application at <https://developer.home-connect.com/applications/add>
3. Set the **Redirect URI** to: `https://my.home-assistant.io/redirect/oauth`
4. Note your **Client ID** and **Client Secret**

## Installation (HACS)

1. In HACS → **Integrations** → ⋮ → **Custom repositories**, add this repo's URL with category **Integration**.
2. Install **Bosch Dishwasher**.
3. Restart Home Assistant.
4. **Settings → Devices & Services → ⋮ → Application Credentials → Add Application** → choose `Bosch Dishwasher` and paste your Client ID + Client Secret.
5. **Settings → Devices & Services → Add Integration → Bosch Dishwasher** → walk through the OAuth flow in your browser.
6. Every dishwasher on your Home Connect account is created as a device automatically.

The Lovelace card is registered automatically — no `www/` copy, no resource registration.

## Local connection (LAN)

Since v2.0 the dishwasher can be reached **directly on your network**, with the cloud kept as a fallback:

1. *Settings → Devices & services → Bosch Dishwasher → Configure → Connect on the local network*.
2. Open the sign-in link and log in with the account the **Home Connect app** uses (the page has a captcha, so this step happens in your browser).
3. The browser ends on a Home Connect page (it may show a QR code). Copy the **whole address** from the address bar and paste it into the form.

That downloads, once, the key the dishwasher is reached with and its description file. From then on:

- state arrives pushed from the appliance itself, and commands go to it directly — no cloud round trip, no daily request quota;
- if the LAN link drops, commands fall back to the cloud automatically;
- extra readings the cloud API does not expose appear: maintenance reminders, Aqua-Stop, salt / rinse-aid empty, filter checks, machine-care countdown, total programs started;
- a **Connection** sensor says whether it is being reached on the LAN, via the cloud, or not at all.

The appliance is found via mDNS (`_homeconnect._tcp`), so its IP may change freely. *Disconnect the local network* in the same menu goes back to cloud only.

The LAN protocol code (`local/hcp.py`, `local/iddf.py`, and parts of `local/auth.py`, `account.py`, `finder.py`) comes from [Home Connect NG](https://github.com/renaudallard/homeassistant_homeconnect) by Renaud Allard, BSD 2-Clause — see `custom_components/bosch_dishwasher/local/LICENSE-NG.txt`.

## Adding the card

Edit a dashboard → **Add card** → open the **By card** tab (the default *By entity* tab only suggests built-in cards, so it will not list this one) → search for **Bosch Dishwasher**.

The editor needs no YAML:

1. **Dishwasher** – pick yours from the list of dishwashers the integration found.
2. **Name** – optional title; empty uses the device name.
3. **What to show** and **Buttons and options** – one switch per part of the card, each with a one-line explanation. Switch off what you do not want; the preview on the right updates as you go.

Click **Save**. Done.

YAML equivalent:

```yaml
type: custom:bosch-dishwasher-card
device: 2c4a1f8b9e7d4f6a8c3b1d5e7f9a2b4c   # device_id from the picker
name: Lavavajillas                          # optional override
hide: [child_lock]                          # optional: parts NOT to show
```

The card is built around a dial looking into the machine: the spray arm turns while it washes, the ring shows progress (or the countdown to a delayed start) and steam rises when it is done. The ring colour follows the state. Status chips, energy / water forecast, a one-slider delayed start, option toggles and a collapsible *Details* panel (forecasts, machine care, washes, remote start) sit around it. Animations respect *reduce motion*.

`hide` accepts: `status`, `phase`, `forecast`, `delay`, `details`, `power`, `vario_speed`, `silence_on_demand`, `extra_dry`, `half_load`, `child_lock`. Anything not hidden is shown, so features added in later versions appear by themselves. Configs from v1/v2 (`sensors:` / `controls:` lists) keep working and are migrated the next time the card is edited.

## Icon

The integration adds its own icon set, so the dial can be used as an icon anywhere in Home Assistant — sidebar dashboards, entities, cards: `bdw:dishwasher`.

## Entities exposed by the integration

All entity labels are translated via `translation_key` so language follows your HA locale.

| Platform | translation_key | Description |
|---|---|---|
| `switch` | `power` | Power on/off |
| `switch` | `child_lock` | Child lock |
| `switch` | `intensiv_zone` | Intensiv Zone option |
| `switch` | `brilliance_dry` | Brilliance Dry option |
| `switch` | `vario_speed_plus` | VarioSpeed+ option |
| `switch` | `silence_on_demand` | Silence on Demand (only available mid-cycle) |
| `switch` | `half_load` | Half Load option |
| `switch` | `extra_dry` | Extra Dry option |
| `switch` | `hygiene_plus` | Hygiene+ option |
| `switch` | `eco_dry` | Eco Dry option |
| `switch` | `zeolite_dry` | Zeolite Dry option |
| `select` | `active_program` | Currently running program |
| `select` | `selected_program` | Program to start next |
| `sensor` | `operation_state` | inactive / ready / delayed_start / run / pause / action_required / finished / error / aborting |
| `sensor` | `door_state` | open / closed / locked |
| `sensor` | `program_progress` | 0–100 % |
| `sensor` | `remaining_program_time` | Timestamp sensor — when the cycle will finish |
| `sensor` | `program_finished` | Event sensor: off / present / confirmed |
| `sensor` | `program_aborted` | Event sensor: off / present / confirmed |
| `sensor` | `energy_forecast` | Energy the selected program is expected to use, % (when the appliance reports it) |
| `sensor` | `water_forecast` | Water the selected program is expected to use, % (when the appliance reports it) |
| `event` | `program_event` | Fires `finished` or `aborted` once when a program ends — trigger automations on this |
| `number` | `start_delay` | Minutes to wait before starting; held locally and sent with **Start program** (0 = start now) |
| `binary_sensor` | `connected` | Cloud connectivity |
| `binary_sensor` | `remote_control` | Remote control enabled on the appliance |
| `binary_sensor` | `remote_control_start_allowed` | Remote start allowed |
| `binary_sensor` | `local_control` | Local control active |
| `binary_sensor` | `salt_nearly_empty` | Problem class — salt low |
| `binary_sensor` | `rinse_aid_nearly_empty` | Problem class — rinse aid low |
| `button` | `open_door` | Open the door (when supported) |
| `button` | `partly_open_door` | Partly open the door (when supported) |
| `button` | `pause_program` | Pause the current cycle |
| `button` | `resume_program` | Resume a paused cycle |
| `button` | `start_program` | Start the selected program with the current option switches and the start delay (needs remote start allowed on the appliance) |
| `button` | `stop_program` | Stop / cancel the current cycle |
| `sensor` | `transport` | `local` / `cloud` / `offline` |
| `sensor` | `machine_care_remaining_runs` | Runs left until machine care (LAN only) |
| `sensor` | `programs_started` | Total programs started (LAN only) |
| `sensor` | `program_phase` | `none` / `pre_rinse` / `main_wash` / `final_rinse` / `drying` while a program runs (LAN only; `none` otherwise) |
| `binary_sensor` | `aqua_stop`, `salt_lack`, `rinse_aid_lack`, `check_filter`, `drain_pump_blocked`, `draining_not_possible`, `waterheater_calcified`, `low_water_pressure`, `internal_error`, `machine_care_reminder`, `machine_care_filter_reminder`, `filter_cleaning_reminder` | Problems and reminders (LAN only; created when the dishwasher describes them) |

If the dishwasher stays unreachable for 2 hours, a repair issue is raised under *Settings → Repairs*; it clears itself when the appliance reconnects.

The card consumes a curated subset of these. Power users can build automations against any of them.

## Troubleshooting

- **"Custom element not found: bosch-dishwasher-card"** — hard-refresh the dashboard. The card is auto-registered at `/api/bosch_dishwasher/card.js`; if your HA cached the previous resource URL bump it with `?v=N`.
- **Card is empty / says "Selecciona un dispositivo"** — open the card editor and pick a device from the integration-filtered list.
- **OAuth fails with `invalid_redirect_uri`** — your Home Connect Developer Portal application must have **`https://my.home-assistant.io/redirect/oauth`** set as the redirect URI exactly.
- **Silencio button stays disabled** — Home Connect reports `silence_on_demand` as `unavailable` while the dishwasher is off or idle; it only becomes controllable mid-cycle.
- **Some option switches don't appear** — Home Connect only exposes the options supported by the currently selected program. Pick a program first.
- **Missing entities entirely** — Home Connect API limitation. Check what your model returns at <https://developer.home-connect.com/simulator>.

## Development

Source for the card lives in `src/bosch-dishwasher-card.js`. The root `bosch-dishwasher-card.js` and `custom_components/bosch_dishwasher/www/bosch-dishwasher-card.js` are build artifacts produced by esbuild — never hand-edit them.

```bash
npm install
npm run build        # minified bundle → root + custom_components/.../www/
npm run build:dev    # sourcemapped non-minified

# Local dev harness — file:// blocks ES module imports
python3 -m http.server 8080
# Open http://localhost:8080/dev/test.html
```

`dev/test.html` simulates the live integration via mocked `hass.entities` + `hass.devices` (idle, delayed, running, finished, warnings, off). Add `?lang=de` or `?lang=en` to the URL to check a language.

The Python integration lives in `custom_components/bosch_dishwasher/`. See [`CLAUDE.md`](CLAUDE.md) for the architectural map.

## License

MIT — see [LICENSE](LICENSE).

## Credits & disclaimer

Not affiliated with or endorsed by BSH Hausgeräte GmbH. "Bosch", "Siemens", "Neff", "Balay" are trademarks of their respective owners. The card's dial and the integration icon are original illustrations of a generic spray arm, not a reproduction of any branded product.

# Bosch Dishwasher

[English](README.md) | [Español](README.es.md) | **Deutsch** | [Português](README.pt.md)

Eigenständige Home-Assistant-Integration **und** Lovelace-Karte für Geschirrspüler von Bosch / Siemens / Neff / Balay – über die Home-Connect-Cloud-API und optional **direkt im lokalen Netzwerk**. Eine Installation, ein Gerät pro Geschirrspüler und eine Dashboard-Karte, ohne Entitäten von Hand zuzuordnen.

Die Integration **hängt nicht** von der Home-Assistant-Komponente `home_connect` ab: Sie kennt nur Geschirrspüler und bringt alles mit, was sie braucht.

![Karte beim Spülen](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-running.png)

![Karte bereit, Details geöffnet](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-details.png)

## Was du bekommst

- Eine Integration `bosch_dishwasher`, die jeden Geschirrspüler deines Home-Connect-Kontos findet und pro Gerät ein Device anlegt
- Alle Home-Connect-Entitäten: Ein/Aus, Kindersicherung, alle 9 Optionsschalter (IntensivZone, BrillianceDry, VarioSpeed+, Silence on demand, Halbe Beladung, Extra trocken, Hygiene+, Eco trocken, Zeolith-Trocknung), Programmauswahl, Tür, Betriebszustand, Fortschritt, Restzeit, Salz- und Klarspülerwarnungen, Fernsteuerungs-Status sowie Tasten zum Öffnen, Pausieren, Fortsetzen und Stoppen
- Eine Lovelace-Karte, die sich selbst als `custom:bosch-dishwasher-card` registriert, mit grafischem Editor und Geräteauswahl – keine Entitäts-IDs tippen
- Optionale lokale Verbindung (LAN) mit automatischer Rückfallebene über die Cloud, dazu Wartungsdaten, die die Cloud nicht liefert
- Sofort oder per Startzeitvorwahl starten, ein Ereignis *fertig / abgebrochen* für Automationen und ein Reparaturhinweis, wenn der Geschirrspüler das WLAN verliert
- Deutsch, Englisch, Spanisch, Portugiesisch und Italienisch

## Voraussetzungen

Du brauchst ein Konto im **Home Connect Developer Portal** und eine registrierte Anwendung. Das ist **OAuth 2.0 mit Client ID + Client Secret** – einen „API-Key“ gibt es nicht. Die vollständige Anleitung steht in [`docs/developer-portal-setup.md`](docs/developer-portal-setup.md).

Kurzfassung:

1. Registriere dich unter <https://developer.home-connect.com/>
2. Lege eine Anwendung an: <https://developer.home-connect.com/applications/add>
3. Setze die **Redirect URI** auf `https://my.home-assistant.io/redirect/oauth`
4. Notiere **Client ID** und **Client Secret**

## Installation (HACS / Marketplace)

1. In HACS → **Integrationen** → ⋮ → **Benutzerdefinierte Repositories** die URL dieses Repositorys mit der Kategorie **Integration** hinzufügen.
2. **Bosch Dishwasher** installieren.
3. Home Assistant neu starten.
4. **Einstellungen → Geräte & Dienste → ⋮ → Anwendungsanmeldeinformationen → Hinzufügen** → `Bosch Dishwasher` wählen und Client ID + Client Secret einfügen.
5. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Bosch Dishwasher** → die OAuth-Anmeldung im Browser abschließen.
6. Jeder Geschirrspüler deines Home-Connect-Kontos wird automatisch als Gerät angelegt.

Die Karte registriert sich selbst – nichts nach `www/` kopieren, keine Ressource anlegen.

## Lokale Verbindung (LAN)

Seit v2.0 lässt sich der Geschirrspüler **direkt über dein Netzwerk** steuern, die Cloud bleibt als Rückfallebene:

1. *Einstellungen → Geräte & Dienste → Bosch Dishwasher → Konfigurieren → Über das lokale Netzwerk verbinden*.
2. Den Anmeldelink öffnen und mit dem Konto der **Home-Connect-App** anmelden (die Seite hat ein Captcha, deshalb passiert dieser Schritt in deinem Browser).
3. Der Browser landet auf einer Home-Connect-Seite (eventuell mit QR-Code). Die **vollständige Adresse** aus der Adressleiste kopieren und ins Formular einfügen.

Damit werden einmalig der Schlüssel des Geschirrspülers und seine Beschreibungsdatei heruntergeladen. Ab dann:

- kommt der Zustand direkt vom Gerät, und Befehle gehen direkt an das Gerät – ohne Umweg über die Cloud und ohne tägliches Anfragelimit;
- fällt die lokale Verbindung aus, gehen Befehle automatisch über die Cloud;
- erscheinen Werte, die die Cloud nicht liefert: Wartungserinnerungen, Aqua-Stop, Salz bzw. Klarspüler leer, Filter prüfen, Countdown zur Maschinenpflege und die Zahl der gestarteten Programme;
- zeigt ein Sensor **Verbindung**, ob gerade das lokale Netzwerk, die Cloud oder keines von beiden genutzt wird.

Das Gerät wird per mDNS (`_homeconnect._tcp`) gefunden, seine IP darf sich also ändern. *Lokale Verbindung trennen* im selben Menü schaltet zurück auf reine Cloud.

Der Code des lokalen Protokolls (`local/hcp.py`, `local/iddf.py` sowie Teile von `local/auth.py`, `account.py` und `finder.py`) stammt aus [Home Connect NG](https://github.com/renaudallard/homeassistant_homeconnect) von Renaud Allard, BSD 2-Clause – siehe `custom_components/bosch_dishwasher/local/LICENSE-NG.txt`.

## Karte hinzufügen

Dashboard bearbeiten → **Karte hinzufügen** → den Tab **Nach Karte** öffnen (der Standard-Tab *Nach Entität* schlägt nur eingebaute Karten vor und listet diese nicht) → nach **Bosch Dishwasher** suchen.

Der Editor braucht kein YAML:

1. **Geschirrspüler** – deinen aus der Liste der gefundenen Geräte wählen.
2. **Name** – optionaler Titel; leer nutzt den Gerätenamen.
3. **Was angezeigt wird** und **Tasten und Optionen** – ein Schalter pro Teil der Karte, jeweils mit einer Zeile Erklärung. Abschalten, was du nicht willst; die Vorschau rechts aktualisiert sich sofort.

Auf **Speichern** klicken. Fertig.

Als YAML:

```yaml
type: custom:bosch-dishwasher-card
device: 2c4a1f8b9e7d4f6a8c3b1d5e7f9a2b4c   # device_id aus der Auswahl
name: Geschirrspüler                         # optional
hide: [child_lock]                           # optional: Teile, die NICHT angezeigt werden
```

Die Karte ist um ein Zifferblatt herum aufgebaut, das ins Innere der Maschine schaut: Der Sprüharm dreht sich beim Spülen, der Ring zeigt den Fortschritt (oder den Countdown einer Startzeitvorwahl), und wenn das Programm fertig ist, steigt Dampf auf. Die Farbe des Rings folgt dem Zustand. Darum herum liegen Statusanzeigen, die Energie-/Wasserprognose, die Startzeitvorwahl mit einem einzigen Schieberegler, die Optionen und ein ausklappbares Feld *Details* (Prognosen, Maschinenpflege, Spülgänge, Fernstart). Die Animationen respektieren *Bewegung reduzieren*.

`hide` akzeptiert: `status`, `phase`, `forecast`, `delay`, `details`, `power`, `vario_speed`, `silence_on_demand`, `extra_dry`, `half_load`, `child_lock`. Alles, was nicht ausgeblendet ist, wird angezeigt – Neues aus späteren Versionen erscheint also von selbst. Konfigurationen aus v1/v2 (Listen `sensors:` / `controls:`) funktionieren weiter und werden beim nächsten Bearbeiten der Karte umgestellt.

## Symbol

Die Integration bringt einen eigenen Symbolsatz mit, das Zifferblatt lässt sich also überall in Home Assistant als Symbol verwenden – Dashboards in der Seitenleiste, Entitäten, Karten: `bdw:dishwasher`.

## Entitäten

Alle Namen werden über `translation_key` übersetzt, die Sprache folgt also deinem Home Assistant. Die vollständige Tabelle mit `translation_key` steht im [englischen README](README.md#entities-exposed-by-the-integration).

Am nützlichsten für Automationen:

- `event.*_program`: wird einmal mit `finished` oder `aborted` ausgelöst, wenn ein Programm endet
- `sensor.*_operation_state`, `sensor.*_door`, `sensor.*_remaining_time` (Endzeit)
- `button.*_start_program` + `number.*_start_delay` (Wartezeit in Minuten; 0 = sofort)
- `sensor.*_connection`: `local` / `cloud` / `offline`
- Nur lokal: `sensor.*_program_phase` (Vorspülen, Spülen, Klarspülen oder Trocknen während eines Programms; sonst `none`), Countdown zur Maschinenpflege, gestartete Programme und Hinweise wie Salz leer, Filter prüfen, Aqua-Stop

Ist der Geschirrspüler 2 Stunden lang nicht erreichbar, erscheint ein Hinweis unter *Einstellungen → Reparaturen*; er verschwindet von selbst, sobald das Gerät wieder verbunden ist.

## Fehlerbehebung

- **„Custom element not found: bosch-dishwasher-card“**: das Dashboard hart neu laden (Strg+Umschalt+R). Die Karte wird unter `/api/bosch_dishwasher/card.js` ausgeliefert; in der Companion-App den Frontend-Cache leeren.
- **Die Karte ist leer**: im Karteneditor den Geschirrspüler auswählen.
- **OAuth scheitert mit `invalid_redirect_uri`**: die Anwendung im Developer Portal muss genau **`https://my.home-assistant.io/redirect/oauth`** als Redirect URI haben.
- **„Leise“ ist deaktiviert**: Home Connect erlaubt das nur während des Spülens.
- **Einige Optionen fehlen**: Home Connect zeigt nur die Optionen des gewählten Programms. Zuerst ein Programm wählen.
- **Start aus HA klappt nicht**: am Geschirrspüler den Fernstart aktivieren und die Tür schließen; die Karte sagt, was fehlt.
- **Die Version ändert sich nach dem Update nicht**: Home Assistant zeigt die beim Start geladene Version; neu starten.

## Entwicklung

Der Quellcode der Karte liegt in `src/bosch-dishwasher-card.js`. Die Dateien `bosch-dishwasher-card.js` im Hauptverzeichnis und in `custom_components/bosch_dishwasher/www/` erzeugt esbuild – nicht von Hand bearbeiten.

```bash
npm install
npm run build        # minifiziertes Bundle → Hauptverzeichnis + custom_components/.../www/
npm run build:dev    # nicht minifiziert, mit Sourcemap

python3 -m http.server 8080
# http://localhost:8080/dev/test.html öffnen (?lang=de oder ?lang=en zum Testen der Sprache)
```

Die Python-Integration liegt in `custom_components/bosch_dishwasher/`. Die Architekturübersicht steht in [`CLAUDE.md`](CLAUDE.md).

## Lizenz

MIT – siehe [LICENSE](LICENSE).

## Hinweis

Kein Bezug zu BSH Hausgeräte GmbH und nicht von ihr unterstützt. „Bosch“, „Siemens“, „Neff“ und „Balay“ sind Marken ihrer jeweiligen Inhaber. Das Zifferblatt der Karte und das Symbol der Integration sind eigene Illustrationen eines generischen Sprüharms, keine Nachbildung eines Markenprodukts.

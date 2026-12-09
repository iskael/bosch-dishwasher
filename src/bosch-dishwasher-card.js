import { LitElement, html, svg, css, nothing } from 'lit';

// ─────────────────────────────────────────────────────────────────────────────
// Bosch Dishwasher card — v3 "spray-arm dial".
//
// One memorable element: a brushed-steel dial looking into the machine. The
// spray arm turns while washing, the ring is the progress (or the countdown
// to a delayed start), steam rises when it finishes. The ring colour is the
// state, not a brand accent. Everything else stays quiet.
//
// Config is a `hide:` list (what NOT to show), so features added later show
// up by themselves. Legacy `sensors:` / `controls:` lists are still read.
// ─────────────────────────────────────────────────────────────────────────────

const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Saira:wght@300;400;500;600&display=swap';
function ensureFont() {
  if (document.querySelector('link[data-bosch-dw-font]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = FONT_HREF;
  link.dataset.boschDwFont = '1';
  document.head.appendChild(link);
}

const I18N = {
  en: {
    ready: 'Ready', off: 'Off', running: 'Washing', paused: 'Paused', delayed: 'Waiting to start',
    finished: 'Finished', aborting: 'Cancelling', error: 'Needs attention', action_required: 'Needs attention',
    offline: 'Offline', inactive: 'Off',
    min_left: 'min left', h: 'h', ends_at: 'Ends at {t}', starts_at: 'Starts at {t}', starts_in: 'in {d}',
    can_open: 'You can open it', start_now: 'Start now', start_at: 'Start at {t}', cancel: 'Cancel start',
    stop: 'Stop', program: 'Program', delay: 'Start', now: 'now',
    door: 'Door', door_open: 'Open', door_closed: 'Closed', salt: 'Salt', rinse: 'Rinse aid', low: 'Low', ok: 'OK',
    link_local: 'Local', link_cloud: 'Cloud', link_offline: 'Offline',
    details: 'Details', energy: 'Energy', water: 'Water', expected: 'expected for this program',
    care: 'Machine care', care_in: 'in {n} washes', care_now: 'due now', washes: 'Washes', remote: 'Remote start',
    allowed: 'Allowed', not_allowed: 'Enable it on the dishwasher', link: 'Connection',
    why_door: 'Close the door to start', why_remote: 'Enable remote start on the dishwasher',
    why_program: 'Pick a program', why_offline: 'The dishwasher is offline',
    turbo: 'Speed', silence: 'Silence', extra_dry: 'Extra dry', half_load: 'Half load', child_lock: 'Child lock',
    power: 'Power', check: 'Check', pick_device: 'Open the editor and pick a Bosch dishwasher.',
    phase: 'Program phase',
    phase_pre_rinse: 'Pre-rinse',
    phase_main_wash: 'Wash',
    phase_final_rinse: 'Rinse',
    phase_drying: 'Dry',
    ed_device: 'Dishwasher',
    ed_device_help: 'The dishwasher this card shows and controls.',
    ed_name: 'Name',
    ed_name_help: 'Title at the top of the card. Leave it empty to use the device name.',
    ed_group_info: 'What to show',
    ed_group_controls: 'Buttons and options',
    ed_none: 'No Bosch dishwasher found. Add the Bosch Dishwasher integration under Settings → Devices & services, then come back here.',
    hide_status: 'Status chips',
    hide_status_help: 'Door, salt, rinse aid, connection and any warning.',
    hide_phase: 'Program phase',
    hide_phase_help: 'Pre-rinse, wash, rinse, dry while a program runs. Needs the local network connection.',
    hide_forecast: 'Energy and water forecast',
    hide_forecast_help: 'What the selected program is expected to use.',
    hide_details: 'Details',
    hide_details_help: 'Machine care, wash count and other extras, folded away.',
    hide_power: 'Power button',
    hide_power_help: 'Turns the dishwasher on and off.',
    hide_delay: 'Delayed start',
    hide_delay_help: 'Slider to start the program later (up to 12 h).',
  },
  es: {
    ready: 'Listo', off: 'Apagado', running: 'Lavando', paused: 'En pausa', delayed: 'Esperando para iniciar',
    finished: 'Terminó', aborting: 'Cancelando', error: 'Requiere atención', action_required: 'Requiere atención',
    offline: 'Sin conexión', inactive: 'Apagado',
    min_left: 'min restantes', h: 'h', ends_at: 'Termina a las {t}', starts_at: 'Empieza a las {t}', starts_in: 'en {d}',
    can_open: 'Ya se puede abrir', start_now: 'Iniciar ahora', start_at: 'Iniciar a las {t}', cancel: 'Cancelar inicio',
    stop: 'Detener', program: 'Programa', delay: 'Inicio', now: 'ahora',
    door: 'Puerta', door_open: 'Abierta', door_closed: 'Cerrada', salt: 'Sal', rinse: 'Abrillantador', low: 'Baja', ok: 'OK',
    link_local: 'Local', link_cloud: 'Nube', link_offline: 'Sin conexión',
    details: 'Detalles', energy: 'Energía', water: 'Agua', expected: 'previsto para este programa',
    care: 'Cuidado de la máquina', care_in: 'en {n} lavados', care_now: 'toca ahora', washes: 'Lavados', remote: 'Inicio remoto',
    allowed: 'Permitido', not_allowed: 'Actívalo en el lavavajillas', link: 'Conexión',
    why_door: 'Cierra la puerta para iniciar', why_remote: 'Activa el inicio remoto en el lavavajillas',
    why_program: 'Elige un programa', why_offline: 'El lavavajillas está sin conexión',
    turbo: 'Rápido', silence: 'Silencio', extra_dry: 'Extra seco', half_load: 'Media carga', child_lock: 'Bloqueo',
    power: 'Encendido', check: 'Revisar', pick_device: 'Abre el editor y elige un lavavajillas Bosch.',
    phase: 'Fase del programa',
    phase_pre_rinse: 'Prelavado',
    phase_main_wash: 'Lavado',
    phase_final_rinse: 'Enjuague',
    phase_drying: 'Secado',
    ed_device: 'Lavavajillas',
    ed_device_help: 'El lavavajillas que muestra y controla esta tarjeta.',
    ed_name: 'Nombre',
    ed_name_help: 'Título en la parte de arriba de la tarjeta. Déjalo vacío para usar el nombre del dispositivo.',
    ed_group_info: 'Qué mostrar',
    ed_group_controls: 'Botones y opciones',
    ed_none: 'No se encontró ningún lavavajillas Bosch. Agrega la integración Bosch Dishwasher en Ajustes → Dispositivos y servicios y vuelve aquí.',
    hide_status: 'Indicadores',
    hide_status_help: 'Puerta, sal, abrillantador, conexión y cualquier aviso.',
    hide_phase: 'Fase del programa',
    hide_phase_help: 'Prelavado, lavado, enjuague y secado mientras corre un programa. Requiere la conexión por red local.',
    hide_forecast: 'Consumo previsto de energía y agua',
    hide_forecast_help: 'Lo que se espera que gaste el programa elegido.',
    hide_details: 'Detalles',
    hide_details_help: 'Cuidado de la máquina, contador de lavados y otros datos, plegados.',
    hide_power: 'Botón de encendido',
    hide_power_help: 'Enciende y apaga el lavavajillas.',
    hide_delay: 'Inicio diferido',
    hide_delay_help: 'Deslizador para iniciar el programa más tarde (hasta 12 h).',
  },
  de: {
    ready: 'Bereit', off: 'Aus', running: 'Spült', paused: 'Pausiert', delayed: 'Wartet auf Start',
    finished: 'Fertig', aborting: 'Wird abgebrochen', error: 'Braucht Aufmerksamkeit', action_required: 'Braucht Aufmerksamkeit',
    offline: 'Offline', inactive: 'Aus',
    min_left: 'Min. übrig', h: 'Std.', ends_at: 'Fertig um {t}', starts_at: 'Startet um {t}', starts_in: 'in {d}',
    can_open: 'Kann geöffnet werden', start_now: 'Jetzt starten', start_at: 'Starten um {t}', cancel: 'Start abbrechen',
    stop: 'Stoppen', program: 'Programm', delay: 'Start', now: 'jetzt',
    door: 'Tür', door_open: 'Offen', door_closed: 'Geschlossen', salt: 'Salz', rinse: 'Klarspüler', low: 'Niedrig', ok: 'OK',
    link_local: 'Lokal', link_cloud: 'Cloud', link_offline: 'Offline',
    details: 'Details', energy: 'Energie', water: 'Wasser', expected: 'erwartet für dieses Programm',
    care: 'Maschinenpflege', care_in: 'in {n} Spülgängen', care_now: 'jetzt fällig', washes: 'Spülgänge', remote: 'Fernstart',
    allowed: 'Erlaubt', not_allowed: 'Am Geschirrspüler aktivieren', link: 'Verbindung',
    why_door: 'Zum Starten die Tür schließen', why_remote: 'Fernstart am Geschirrspüler aktivieren',
    why_program: 'Programm wählen', why_offline: 'Der Geschirrspüler ist offline',
    turbo: 'Schnell', silence: 'Leise', extra_dry: 'Extra trocken', half_load: 'Halbe Beladung', child_lock: 'Kindersicherung',
    power: 'Ein/Aus', check: 'Prüfen', pick_device: 'Öffne den Editor und wähle einen Bosch-Geschirrspüler.',
    phase: 'Programmphase',
    phase_pre_rinse: 'Vorspülen',
    phase_main_wash: 'Spülen',
    phase_final_rinse: 'Klarspülen',
    phase_drying: 'Trocknen',
    ed_device: 'Geschirrspüler',
    ed_device_help: 'Der Geschirrspüler, den diese Karte anzeigt und steuert.',
    ed_name: 'Name',
    ed_name_help: 'Titel oben auf der Karte. Leer lassen, um den Gerätenamen zu verwenden.',
    ed_group_info: 'Was angezeigt wird',
    ed_group_controls: 'Tasten und Optionen',
    ed_none: 'Kein Bosch-Geschirrspüler gefunden. Füge die Integration Bosch Dishwasher unter Einstellungen → Geräte & Dienste hinzu und komm dann hierher zurück.',
    hide_status: 'Statusanzeigen',
    hide_status_help: 'Tür, Salz, Klarspüler, Verbindung und Warnungen.',
    hide_phase: 'Programmphase',
    hide_phase_help: 'Vorspülen, Spülen, Klarspülen, Trocknen während eines Programms. Benötigt die lokale Netzwerkverbindung.',
    hide_forecast: 'Energie- und Wasserprognose',
    hide_forecast_help: 'Was das gewählte Programm voraussichtlich verbraucht.',
    hide_details: 'Details',
    hide_details_help: 'Maschinenpflege, Spülgangzähler und weitere Angaben, eingeklappt.',
    hide_power: 'Ein/Aus-Taste',
    hide_power_help: 'Schaltet den Geschirrspüler ein und aus.',
    hide_delay: 'Startzeitvorwahl',
    hide_delay_help: 'Schieberegler, um das Programm später zu starten (bis 12 Std.).',
  },
  pt: {
    ready: 'Pronta', off: 'Desligada', running: 'Lavando', paused: 'Pausada', delayed: 'Aguardando o início',
    finished: 'Concluído', aborting: 'Cancelando', error: 'Requer atenção', action_required: 'Requer atenção',
    offline: 'Sem conexão', inactive: 'Desligada',
    min_left: 'min restantes', h: 'h', ends_at: 'Termina às {t}', starts_at: 'Começa às {t}', starts_in: 'em {d}',
    can_open: 'Já pode abrir', start_now: 'Iniciar agora', start_at: 'Iniciar às {t}', cancel: 'Cancelar início',
    stop: 'Parar', program: 'Programa', delay: 'Início', now: 'agora',
    door: 'Porta', door_open: 'Aberta', door_closed: 'Fechada', salt: 'Sal', rinse: 'Abrilhantador', low: 'Baixo', ok: 'OK',
    link_local: 'Local', link_cloud: 'Nuvem', link_offline: 'Sem conexão',
    details: 'Detalhes', energy: 'Energia', water: 'Água', expected: 'previsto para este programa',
    care: 'Cuidado da máquina', care_in: 'em {n} lavagens', care_now: 'agora', washes: 'Lavagens', remote: 'Início remoto',
    allowed: 'Permitido', not_allowed: 'Ative na lava-louças', link: 'Conexão',
    why_door: 'Feche a porta para iniciar', why_remote: 'Ative o início remoto na lava-louças',
    why_program: 'Escolha um programa', why_offline: 'A lava-louças está sem conexão',
    turbo: 'Rápido', silence: 'Silêncio', extra_dry: 'Extra seco', half_load: 'Meia carga', child_lock: 'Trava infantil',
    power: 'Liga/desliga', check: 'Verificar', pick_device: 'Abra o editor e escolha uma lava-louças Bosch.',
    phase: 'Fase do programa',
    phase_pre_rinse: 'Pré-lavagem',
    phase_main_wash: 'Lavagem',
    phase_final_rinse: 'Enxágue',
    phase_drying: 'Secagem',
    ed_device: 'Lava-louças',
    ed_device_help: 'A lava-louças que este cartão mostra e controla.',
    ed_name: 'Nome',
    ed_name_help: 'Título no topo do cartão. Deixe vazio para usar o nome do dispositivo.',
    ed_group_info: 'O que mostrar',
    ed_group_controls: 'Botões e opções',
    ed_none: 'Nenhuma lava-louças Bosch encontrada. Adicione a integração Bosch Dishwasher em Configurações → Dispositivos e serviços e volte aqui.',
    hide_status: 'Indicadores',
    hide_status_help: 'Porta, sal, abrilhantador, conexão e qualquer aviso.',
    hide_phase: 'Fase do programa',
    hide_phase_help: 'Pré-lavagem, lavagem, enxágue e secagem enquanto um programa roda. Requer a conexão pela rede local.',
    hide_forecast: 'Consumo previsto de energia e água',
    hide_forecast_help: 'O que o programa escolhido deve gastar.',
    hide_details: 'Detalhes',
    hide_details_help: 'Cuidado da máquina, contador de lavagens e outros dados, recolhidos.',
    hide_power: 'Botão liga/desliga',
    hide_power_help: 'Liga e desliga a lava-louças.',
    hide_delay: 'Início programado',
    hide_delay_help: 'Controle deslizante para iniciar o programa mais tarde (até 12 h).',
  },
};

const PROGRAM_NAMES = {
  en: {
    auto_2: 'Auto', eco_50: 'Eco 50°', intensiv_70: 'Intensive 70°', intensiv_power: 'Intensive Power',
    kurz_60: 'Speed 60°', quick_45: 'Quick 45°', super_60: 'Super 60°', glas_40: 'Glass 40°',
    mixed_load: 'Mixed load', night_wash: 'Night wash', pre_rinse: 'Pre-rinse', machine_care: 'Machine care',
  },
  es: {
    auto_2: 'Auto', eco_50: 'Eco 50°', intensiv_70: 'Intensivo 70°', intensiv_power: 'Intensivo Power',
    kurz_60: 'Rápido 60°', quick_45: 'Rápido 45°', super_60: 'Super 60°', glas_40: 'Cristal 40°',
    mixed_load: 'Carga mixta', night_wash: 'Nocturno', pre_rinse: 'Prelavado', machine_care: 'Cuidado de la máquina',
  },
  de: {
    auto_2: 'Auto', eco_50: 'Eco 50°', intensiv_70: 'Intensiv 70°', intensiv_power: 'Intensiv Power',
    kurz_60: 'Kurz 60°', quick_45: 'Schnell 45°', super_60: 'Super 60°', glas_40: 'Glas 40°',
    mixed_load: 'Gemischte Beladung', night_wash: 'Nachtspülen', pre_rinse: 'Vorspülen', machine_care: 'Maschinenpflege',
  },
  pt: {
    auto_2: 'Auto', eco_50: 'Eco 50°', intensiv_70: 'Intensivo 70°', intensiv_power: 'Intensivo Power',
    kurz_60: 'Rápido 60°', quick_45: 'Rápido 45°', super_60: 'Super 60°', glas_40: 'Vidros 40°',
    mixed_load: 'Carga mista', night_wash: 'Noturno', pre_rinse: 'Pré-lavagem', machine_care: 'Cuidado da máquina',
  },
};

const LANGS = ['en', 'es', 'de', 'pt'];
function langOf(hass) {
  const l = (hass?.locale?.language ?? 'en').split('-')[0];
  return LANGS.includes(l) ? l : 'en';
}

// capability → (domain, translation_key) registered by the integration.
const CAPABILITIES = {
  power:             { domain: 'switch',        tk: 'power' },
  child_lock:        { domain: 'switch',        tk: 'child_lock' },
  vario_speed:       { domain: 'switch',        tk: 'vario_speed_plus' },
  silence_on_demand: { domain: 'switch',        tk: 'silence_on_demand' },
  extra_dry:         { domain: 'switch',        tk: 'extra_dry' },
  half_load:         { domain: 'switch',        tk: 'half_load' },
  active_program:    { domain: 'select',        tk: 'active_program' },
  selected_program:  { domain: 'select',        tk: 'selected_program' },
  door:              { domain: 'sensor',        tk: 'door_state' },
  operation_state:   { domain: 'sensor',        tk: 'operation_state' },
  progress:          { domain: 'sensor',        tk: 'program_progress' },
  phase:             { domain: 'sensor',        tk: 'program_phase' },
  finish_time:       { domain: 'sensor',        tk: 'remaining_program_time' },
  start_time:        { domain: 'sensor',        tk: 'start_in_relative' },
  salt:              { domain: 'binary_sensor', tk: 'salt_nearly_empty' },
  rinse:             { domain: 'binary_sensor', tk: 'rinse_aid_nearly_empty' },
  remote_start:      { domain: 'binary_sensor', tk: 'remote_control_start_allowed' },
  connected:         { domain: 'binary_sensor', tk: 'connected' },
  stop_program:      { domain: 'button',        tk: 'stop_program' },
  start_program:     { domain: 'button',        tk: 'start_program' },
  start_delay:       { domain: 'number',        tk: 'start_delay' },
  energy:            { domain: 'sensor',        tk: 'energy_forecast' },
  water:             { domain: 'sensor',        tk: 'water_forecast' },
  transport:         { domain: 'sensor',        tk: 'transport' },
  care_runs:         { domain: 'sensor',        tk: 'machine_care_remaining_runs' },
  washes:            { domain: 'sensor',        tk: 'programs_started' },
};

// LAN-only problem/reminder binary sensors; shown as a chip only when on.
const PROBLEM_KEYS = [
  'aqua_stop', 'low_water_pressure', 'salt_lack', 'rinse_aid_lack', 'check_filter',
  'drain_pump_blocked', 'draining_not_possible', 'waterheater_calcified', 'internal_error',
  'machine_care_reminder', 'machine_care_filter_reminder', 'filter_cleaning_reminder',
];

const OPTION_TOGGLES = [
  { key: 'vario_speed',       icon: 'mdi:flash-outline',       label: 'turbo' },
  { key: 'silence_on_demand', icon: 'mdi:volume-off',          label: 'silence' },
  { key: 'extra_dry',         icon: 'mdi:heat-wave',           label: 'extra_dry' },
  { key: 'half_load',         icon: 'mdi:circle-half-full',    label: 'half_load' },
  { key: 'child_lock',        icon: 'mdi:lock-outline',        label: 'child_lock' },
];

// What the editor can hide. Anything not listed in `hide` is shown. `group`
// decides which section of the editor it sits in; its label and help text are
// the `hide_<key>` / `hide_<key>_help` strings (or the control's own name).
const PHASES = ['pre_rinse', 'main_wash', 'final_rinse', 'drying'];
const HIDEABLE = [
  { key: 'status',   group: 'info' },
  { key: 'phase',    group: 'info' },
  { key: 'forecast', group: 'info' },
  { key: 'details',  group: 'info' },
  { key: 'power',    group: 'controls' },
  { key: 'delay',    group: 'controls' },
  ...OPTION_TOGGLES.map(o => ({ key: o.key, group: 'controls', label: o.label })),
];
const DEFAULT_HIDE = ['child_lock'];

// v1/v2 configs stored explicit show-lists; translate the unchecked ones.
const LEGACY_CONTROLS = ['power', 'vario_speed', 'silence_on_demand', 'extra_dry', 'half_load', 'child_lock'];
function hiddenFrom(config) {
  if (Array.isArray(config.hide)) return new Set(config.hide);
  if (Array.isArray(config.controls)) {
    return new Set(LEGACY_CONTROLS.filter(k => !config.controls.includes(k)));
  }
  return new Set(DEFAULT_HIDE);
}

const RING_R = 88;
const RING_C = 2 * Math.PI * RING_R;
const TICKS = 48;

class BoschDishwasherCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _open: { state: true },
    _delayDraft: { state: true },
    _tick: { state: true },
  };

  constructor() {
    super();
    this._open = false;
    this._delayDraft = null;
    this._tick = 0;
  }

  setConfig(config) {
    this.config = { ...config };
    this._hidden = hiddenFrom(this.config);
  }

  static getStubConfig(hass) {
    let device = '';
    for (const e of Object.values(hass?.entities ?? {})) {
      if (e.platform === 'bosch_dishwasher' && e.device_id) { device = e.device_id; break; }
    }
    return { type: 'custom:bosch-dishwasher-card', device };
  }

  static getConfigElement() { return document.createElement('bosch-dishwasher-card-editor'); }
  getCardSize() { return 5; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6, max_columns: 12 }; }

  connectedCallback() {
    super.connectedCallback();
    ensureFont();
    // Minutes-left and "starts at" move with the clock, not only with state.
    this._timer = setInterval(() => { this._tick++; }, 30000);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
  }

  // ── helpers ────────────────────────────────────────────────────────────
  _lang() { return langOf(this.hass); }
  _t(key, vars) {
    let s = I18N[this._lang()][key] ?? I18N.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }
  _shown(key) { return !this._hidden?.has(key); }

  _entityId(cap) {
    const c = CAPABILITIES[cap];
    if (!c || !this.config?.device || !this.hass?.entities) return undefined;
    for (const e of Object.values(this.hass.entities)) {
      if (e.device_id === this.config.device && e.entity_id?.startsWith(`${c.domain}.`) && e.translation_key === c.tk) {
        return e.entity_id;
      }
    }
    return undefined;
  }
  _st(cap) { const id = this._entityId(cap); return id ? this.hass.states[id] : undefined; }
  _s(cap) { return this._st(cap)?.state ?? 'unavailable'; }
  _has(cap) { const s = this._s(cap); return s !== 'unavailable' && s !== 'unknown'; }
  _call(cap, service, data = {}) {
    const id = this._entityId(cap);
    if (id) this.hass.callService(id.split('.')[0], service, { entity_id: id, ...data });
  }
  _problems() {
    if (!this.config?.device) return [];
    return Object.values(this.hass?.entities ?? {}).filter(e =>
      e.device_id === this.config.device && e.platform === 'bosch_dishwasher' &&
      e.entity_id?.startsWith('binary_sensor.') && PROBLEM_KEYS.includes(e.translation_key));
  }
  _watched() {
    return [...Object.keys(CAPABILITIES).map(c => this._entityId(c)), ...this._problems().map(e => e.entity_id)].filter(Boolean);
  }
  shouldUpdate(changed) {
    if (changed.has('config') || changed.has('_open') || changed.has('_delayDraft') || changed.has('_tick')) return true;
    if (!changed.has('hass')) return false;
    const old = changed.get('hass');
    if (!old) return true;
    return this._watched().some(id => old.states[id] !== this.hass.states[id]);
  }

  _program(key) {
    if (!key || key === 'unavailable' || key === 'unknown') return null;
    const slug = key.replace(/^.*_program_/, '');
    return PROGRAM_NAMES[this._lang()][slug] ?? slug.replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase());
  }
  // A time of day the way this user's Home Assistant profile writes it:
  // 12 or 24 hours as the profile says (or as its language / the browser
  // writes them), and on the server's clock if the profile asks for that.
  _clock(date) {
    const loc = this.hass?.locale ?? {};
    const fmt = loc.time_format;
    const twelve = !fmt || fmt === 'language' || fmt === 'system'
      ? new Date('January 1, 2023 22:00:00').toLocaleString(fmt === 'system' ? undefined : loc.language).includes('10')
      : fmt === '12';
    const zone = loc.time_zone === 'server' ? this.hass?.config?.time_zone : undefined;
    const opts = { hour: twelve ? 'numeric' : '2-digit', minute: '2-digit', hourCycle: twelve ? 'h12' : 'h23', timeZone: zone };
    try {
      return date.toLocaleTimeString(loc.language || undefined, opts);
    } catch (_err) {   // malformed language tag, or a time zone this browser lacks
      return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    }
  }
  _ts(cap) {
    const s = this._s(cap);
    if (!/^\d{4}-\d{2}-\d{2}T/.test(s)) return null;
    const d = new Date(s);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  _duration(min) {
    if (min < 60) return `${min} min`;
    const h = Math.floor(min / 60), m = min % 60;
    return m ? `${h} ${this._t('h')} ${m} min` : `${h} ${this._t('h')}`;
  }

  // phase: idle | off | running | paused | delayed | finished | error | offline
  _phase() {
    if (this._s('connected') === 'off' || this._s('transport') === 'offline') return 'offline';
    const op = this._s('operation_state').toLowerCase();
    if (op === 'run') return 'running';
    if (op === 'pause') return 'paused';
    if (op === 'delayed_start') return 'delayed';
    if (op === 'finished') return 'finished';
    if (op === 'error' || op === 'action_required' || op === 'aborting') return 'error';
    if (op === 'inactive' || this._s('power') === 'off') return 'off';
    return 'idle';
  }

  _startBlocker() {
    if (this._phase() === 'offline') return this._t('why_offline');
    if (this._s('door').toLowerCase() === 'open') return this._t('why_door');
    if (this._s('remote_start') === 'off') return this._t('why_remote');
    if (!this._program(this._s('selected_program'))) return this._t('why_program');
    return null;
  }

  // ── dial ───────────────────────────────────────────────────────────────
  _renderDial(phase, progress, centre) {
    const offset = RING_C * (1 - progress / 100);
    const ticks = [];
    for (let i = 0; i < TICKS; i++) {
      const a = (i / TICKS) * 2 * Math.PI - Math.PI / 2;
      const r1 = 97, r2 = i % 4 === 0 ? 91.5 : 94;
      ticks.push(svg`<line class="tick" x1=${100 + r1 * Math.cos(a)} y1=${100 + r1 * Math.sin(a)}
        x2=${100 + r2 * Math.cos(a)} y2=${100 + r2 * Math.sin(a)}></line>`);
    }
    const nozzles = [-66, -56, -46, 46, 56, 66];
    return html`
      <div class="dial ${phase}" role="img" aria-label=${centre.big + ' ' + (centre.small ?? '')}>
        <div class="bezel"></div>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <radialGradient id="bdw-water" cx="50%" cy="38%" r="70%">
              <stop offset="0%" class="w0"></stop>
              <stop offset="100%" class="w1"></stop>
            </radialGradient>
            <linearGradient id="bdw-arm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e9eef1"></stop>
              <stop offset="55%" stop-color="#9aa6ae"></stop>
              <stop offset="100%" stop-color="#6c7881"></stop>
            </linearGradient>
            <linearGradient id="bdw-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"></stop>
              <stop offset="45%" stop-color="#ffffff" stop-opacity="0"></stop>
            </linearGradient>
          </defs>
          <circle class="glass" cx="100" cy="100" r="80" fill="url(#bdw-water)"></circle>
          <g class="arm-wrap">
            <g class="arm">
              <g class="jets">
                ${nozzles.map((x, i) => svg`
                  <line class="jet j${i % 3}" x1=${100 + x} y1="96" x2=${100 + x + (x > 0 ? -6 : 6)} y2="78"></line>
                  <line class="jet j${(i + 1) % 3}" x1=${100 + x} y1="104" x2=${100 + x + (x > 0 ? 6 : -6)} y2="122"></line>`)}
              </g>
              <rect x="27" y="95.5" width="146" height="9" rx="4.5" fill="url(#bdw-arm)"></rect>
              ${nozzles.map(x => svg`<circle class="nozzle" cx=${100 + x} cy="100" r="1.6"></circle>`)}
              <circle cx="100" cy="100" r="11" fill="url(#bdw-arm)"></circle>
              <circle cx="100" cy="100" r="4" class="hub"></circle>
            </g>
          </g>
          <g class="steam">
            <path class="s0" d="M86 128 q-6 -10 0 -20 q6 -10 0 -20"></path>
            <path class="s1" d="M100 132 q-6 -10 0 -20 q6 -10 0 -20"></path>
            <path class="s2" d="M114 128 q-6 -10 0 -20 q6 -10 0 -20"></path>
          </g>
          <circle class="veil" cx="100" cy="100" r="80"></circle>
          <circle class="lens" cx="100" cy="100" r="44"></circle>
          <circle cx="100" cy="100" r="80" fill="url(#bdw-glass)"></circle>
          ${ticks}
          <circle class="track" cx="100" cy="100" r=${RING_R}></circle>
          <circle class="ring" cx="100" cy="100" r=${RING_R}
                  stroke-dasharray=${RING_C} stroke-dashoffset=${offset}
                  transform="rotate(-90 100 100)"></circle>
          <circle class="shimmer" cx="100" cy="100" r=${RING_R}
                  stroke-dasharray="10 ${RING_C}" transform="rotate(-90 100 100)"></circle>
        </svg>
        <div class="readout">
          <span class="big">${centre.big}</span>
          ${centre.unit ? html`<span class="unit">${centre.unit}</span>` : nothing}
          ${centre.small ? html`<span class="small">${centre.small}</span>` : nothing}
        </div>
      </div>`;
  }

  _centre(phase) {
    const now = Date.now();
    if (phase === 'running' || phase === 'paused') {
      const end = this._ts('finish_time');
      const min = end ? Math.max(0, Math.round((end - now) / 60000)) : null;
      return {
        big: min !== null ? (min >= 60 ? `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}` : `${min}`) : '…',
        unit: min !== null ? (min >= 60 ? this._t('h') : 'min') : null,
        small: this._phaseName(),
        ends: end ? this._t('ends_at', { t: this._clock(end) }) : null,
      };
    }
    if (phase === 'delayed') {
      const start = this._ts('start_time');
      return {
        big: start ? this._clock(start) : '…',
        unit: null,
        small: start ? this._t('starts_in', { d: this._duration(Math.max(0, Math.round((start - now) / 60000))) }) : null,
      };
    }
    if (phase === 'finished') return { big: '✓', unit: null, small: this._t('can_open') };
    return { big: this._t(phase === 'idle' ? 'ready' : phase), unit: null, small: null, word: true };
  }

  // Which wash step the appliance says it is in, or -1 when it says none (or
  // does not say at all: only the local connection reports it).
  _phaseIndex() {
    return this._shown('phase') ? PHASES.indexOf(this._s('phase')) : -1;
  }
  _phaseName() {
    const i = this._phaseIndex();
    return i < 0 ? null : this._t(`phase_${PHASES[i]}`);
  }
  _renderPhases() {
    if (!this._shown('phase') || !this._entityId('phase') || !this._has('phase')) return nothing;
    const now = this._phaseIndex();
    return html`<ol class="phases" aria-label=${this._t('phase')}>
      ${PHASES.map((p, i) => html`
        <li class=${i < now ? 'done' : i === now ? 'now' : ''} aria-current=${i === now ? 'step' : nothing}>
          <span class="dot"></span><span class="lbl">${this._t(`phase_${p}`)}</span>
        </li>`)}
    </ol>`;
  }

  _ringProgress(phase) {
    if (phase === 'running' || phase === 'paused') {
      const n = parseInt(this._s('progress'), 10);
      return Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, n));
    }
    if (phase === 'finished') return 100;
    if (phase === 'delayed') {
      // Countdown: the ring empties towards the start time (12 h = full ring).
      const start = this._ts('start_time');
      if (!start) return 0;
      const left = Math.max(0, (start - Date.now()) / 60000);
      return Math.min(100, (left / 720) * 100);
    }
    return 0;
  }

  // ── parts ──────────────────────────────────────────────────────────────
  _chip(icon, label, value, warn = false) {
    return html`<span class="chip ${warn ? 'warn' : ''}" title=${`${label}: ${value}`}>
      <ha-icon .icon=${icon}></ha-icon><span class="chip-label">${label}</span><span class="chip-value">${value}</span>
    </span>`;
  }

  _renderStatus() {
    if (!this._shown('status')) return nothing;
    const chips = [];
    const door = this._s('door').toLowerCase();
    if (this._has('door')) {
      chips.push(this._chip(door === 'open' ? 'mdi:door-open' : 'mdi:door-closed', this._t('door'),
        door === 'open' ? this._t('door_open') : this._t('door_closed'), door === 'open'));
    }
    if (this._has('salt')) {
      const low = this._s('salt') === 'on';
      chips.push(this._chip('mdi:shaker-outline', this._t('salt'), low ? this._t('low') : this._t('ok'), low));
    }
    if (this._has('rinse')) {
      const low = this._s('rinse') === 'on';
      chips.push(this._chip('mdi:water-opacity', this._t('rinse'), low ? this._t('low') : this._t('ok'), low));
    }
    const tr = this._s('transport');
    if (tr === 'local' || tr === 'cloud' || tr === 'offline') {
      chips.push(this._chip(tr === 'local' ? 'mdi:home-variant-outline' : tr === 'cloud' ? 'mdi:cloud-outline' : 'mdi:cloud-off-outline',
        this._t('link'), this._t(`link_${tr}`), tr === 'offline'));
    }
    for (const e of this._problems()) {
      const st = this.hass.states[e.entity_id];
      if (st?.state !== 'on') continue;
      const name = (st.attributes.friendly_name ?? '').replace(/^.*?(Lavaplatos|Lavavajillas|Dishwasher)\s*/i, '');
      chips.push(html`<span class="chip warn" title=${name}><ha-icon icon="mdi:alert-outline"></ha-icon><span class="chip-value">${name || this._t('check')}</span></span>`);
    }
    return html`<div class="chips">${chips}</div>`;
  }

  _renderForecast() {
    if (!this._shown('forecast')) return nothing;
    const bars = [['energy', 'mdi:lightning-bolt-outline'], ['water', 'mdi:water-outline']]
      .filter(([k]) => /^\d+(\.\d+)?$/.test(this._s(k)))
      .map(([k, icon]) => {
        const v = Math.round(Number(this._s(k)));
        return html`<div class="meter" title=${`${this._t(k)} ${v}% — ${this._t('expected')}`}>
          <ha-icon .icon=${icon}></ha-icon>
          <span class="meter-track"><span class="meter-fill" style=${`width:${Math.min(100, v)}%`}></span></span>
          <span class="meter-value">${v}%</span>
        </div>`;
      });
    return bars.length ? html`<div class="meters">${bars}</div>` : nothing;
  }

  _renderStart(phase) {
    if (!this._entityId('start_program')) return nothing;
    if (phase === 'delayed') {
      return html`<button class="primary ghost" @click=${() => this._call('stop_program', 'press')}>
        <ha-icon icon="mdi:close"></ha-icon>${this._t('cancel')}</button>`;
    }
    const committed = parseInt(this._s('start_delay'), 10) || 0;
    const delay = this._delayDraft ?? committed;
    const at = delay > 0 ? this._clock(new Date(Date.now() + delay * 60000)) : null;
    const blocker = this._startBlocker();
    const showDelay = this._shown('delay') && this._entityId('start_delay');
    return html`
      ${showDelay ? html`
        <div class="delay">
          <span class="delay-label">${this._t('delay')}</span>
          <input type="range" min="0" max="720" step="30" .value=${String(delay)}
                 aria-label=${this._t('delay')}
                 style=${`--fill:${(delay / 720) * 100}%`}
                 @input=${e => { this._delayDraft = Number(e.target.value); }}
                 @change=${e => { this._call('start_delay', 'set_value', { value: Number(e.target.value) }); this._delayDraft = null; }}>
          <span class="delay-value">${delay > 0 ? this._duration(delay) : this._t('now')}</span>
        </div>` : nothing}
      <button class="primary" ?disabled=${!!blocker} @click=${() => this._call('start_program', 'press')}>
        <ha-icon icon="mdi:play"></ha-icon>${at ? this._t('start_at', { t: at }) : this._t('start_now')}
      </button>
      ${blocker ? html`<p class="hint">${blocker}</p>` : nothing}`;
  }

  _renderOptions(phase) {
    const toggles = OPTION_TOGGLES.filter(o => this._shown(o.key) && this._entityId(o.key));
    if (!toggles.length) return nothing;
    return html`<div class="toggles">
      ${toggles.map(o => {
        const s = this._s(o.key);
        const on = s === 'on';
        const avail = s !== 'unavailable';
        return html`<button class="toggle ${on ? 'on' : ''}" ?disabled=${!avail} aria-pressed=${on}
                     @click=${() => this._call(o.key, 'toggle')}>
          <ha-icon .icon=${o.icon}></ha-icon><span>${this._t(o.label)}</span></button>`;
      })}
    </div>`;
  }

  _renderDetails() {
    if (!this._shown('details')) return nothing;
    const rows = [];
    for (const [k, icon] of [['energy', 'mdi:lightning-bolt-outline'], ['water', 'mdi:water-outline']]) {
      if (/^\d/.test(this._s(k))) rows.push([icon, this._t(k), `${Math.round(Number(this._s(k)))}%`, this._t('expected')]);
    }
    const care = parseInt(this._s('care_runs'), 10);
    if (!Number.isNaN(care)) rows.push(['mdi:wrench-clock', this._t('care'), care <= 0 ? this._t('care_now') : this._t('care_in', { n: care }), null, care <= 0]);
    const washes = parseInt(this._s('washes'), 10);
    if (!Number.isNaN(washes)) rows.push(['mdi:counter', this._t('washes'), String(washes)]);
    if (this._has('remote_start')) {
      const ok = this._s('remote_start') === 'on';
      rows.push(['mdi:remote', this._t('remote'), ok ? this._t('allowed') : this._t('not_allowed'), null, !ok]);
    }
    if (!rows.length) return nothing;
    return html`
      <button class="details-toggle" aria-expanded=${this._open} @click=${() => { this._open = !this._open; }}>
        ${this._t('details')}<ha-icon icon="mdi:chevron-down" class=${this._open ? 'flip' : ''}></ha-icon>
      </button>
      <div class="details ${this._open ? 'open' : ''}" ?inert=${!this._open}>
        <div class="details-inner">
          ${rows.map(([icon, label, value, note, warn]) => html`
            <div class="detail ${warn ? 'warn' : ''}">
              <ha-icon .icon=${icon}></ha-icon>
              <span class="detail-label">${label}${note ? html`<small>${note}</small>` : nothing}</span>
              <span class="detail-value">${value}</span>
            </div>`)}
        </div>
      </div>`;
  }

  // ── render ─────────────────────────────────────────────────────────────
  render() {
    if (!this.hass || !this.config) return nothing;
    if (!this.config.device) {
      return html`<ha-card><div class="empty"><ha-icon icon="bdw:dishwasher"></ha-icon><p>${this._t('pick_device')}</p></div></ha-card>`;
    }
    const dev = this.hass.devices?.[this.config.device];
    const name = this.config.name ?? dev?.name_by_user ?? dev?.name ?? 'Dishwasher';
    const phase = this._phase();
    const progress = this._ringProgress(phase);
    const centre = this._centre(phase);
    const active = this._s('active_program');
    const selected = this._s('selected_program');
    const programKey = this._program(active) ? active : selected;
    const programName = this._program(programKey);
    const working = phase === 'running' || phase === 'paused';
    const options = this._st('selected_program')?.attributes?.options ?? [];
    const powerOn = this._s('power') === 'on';

    return html`
      <ha-card>
        <div class="wrap phase-${phase}">
          <header>
            <div class="titles">
              <h2>${name}</h2>
              <p class="state">${['running', 'paused', 'delayed', 'finished', 'error', 'offline'].includes(phase)
                ? html`<span>${this._t(phase)}</span>` : nothing}${programName && phase !== 'off' ? html`<span class="prog">${programName}</span>` : nothing}</p>
            </div>
            ${this._shown('power') && this._entityId('power') ? html`
              <button class="power ${powerOn ? 'on' : ''}" aria-pressed=${powerOn} title=${this._t('power')}
                      @click=${() => this._call('power', 'toggle')}><ha-icon icon="mdi:power"></ha-icon></button>` : nothing}
          </header>

          <div class="main">
            ${this._renderDial(phase, progress, centre)}
            <div class="side">
              ${working ? html`
                <div class="running-info">
                  ${this._renderPhases()}
                  ${centre.ends ? html`<p class="ends">${centre.ends}</p>` : nothing}
                  <button class="primary ghost danger" @click=${() => this._call('stop_program', 'press')}>
                    <ha-icon icon="mdi:stop"></ha-icon>${this._t('stop')}</button>
                </div>` : html`
                <label class="field">
                  <span>${this._t('program')}</span>
                  <select ?disabled=${phase === 'delayed' || !options.length}
                          @change=${e => this._call('selected_program', 'select_option', { option: e.target.value })}>
                    ${options.map(o => html`<option value=${o} ?selected=${o === selected}>${this._program(o)}</option>`)}
                  </select>
                </label>
                ${phase !== 'delayed' ? this._renderForecast() : nothing}
                ${this._renderStart(phase)}`}
              ${this._renderOptions(phase)}
            </div>
          </div>

          ${this._renderStatus()}
          ${this._renderDetails()}
        </div>
      </ha-card>`;
  }

  static styles = css`
    :host {
      --bd-bg: #16212b;
      --bd-raised: #1c2a36;
      --bd-line: #2a3d4b;
      --bd-text: #e6eef2;
      --bd-muted: #8ba1ad;
      --bd-water: #57c7ec;
      --bd-water-deep: #1f6fb8;
      --bd-wait: #f0b24a;
      --bd-done: #6fe0b4;
      --bd-alert: #ff7a6e;
      --bd-ring: var(--bd-line);
      --bd-display: 'Saira', 'Roboto', system-ui, sans-serif;
    }
    ha-card {
      background: var(--bd-bg); color: var(--bd-text); border-radius: 22px; overflow: hidden;
      border: 1px solid #ffffff0d;
      font-family: var(--paper-font-body1_-_font-family, 'Roboto', system-ui, sans-serif);
    }
    .wrap { container-type: inline-size; padding: 18px 20px 14px; display: flex; flex-direction: column; gap: 14px; }
    .wrap.phase-running, .wrap.phase-paused { --bd-ring: var(--bd-water); }
    .wrap.phase-delayed  { --bd-ring: var(--bd-wait); }
    .wrap.phase-finished { --bd-ring: var(--bd-done); }
    .wrap.phase-error    { --bd-ring: var(--bd-alert); }

    header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
    h2 { margin: 0; font: 500 20px/1.2 var(--bd-display); letter-spacing: .2px; }
    .state { margin: 2px 0 0; color: var(--bd-muted); font-size: 13px; display: flex; flex-wrap: wrap; gap: 0 10px; }
    .phase-running .state, .phase-paused .state { color: var(--bd-water); }
    .phase-delayed .state { color: var(--bd-wait); }
    .phase-finished .state { color: var(--bd-done); }
    .phase-error .state, .phase-offline .state { color: var(--bd-alert); }
    .state .prog { color: var(--bd-muted); }
    .power {
      width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--bd-line); background: transparent;
      color: var(--bd-muted); cursor: pointer; display: grid; place-items: center; flex-shrink: 0;
      transition: color .2s, border-color .2s, box-shadow .2s;
    }
    .power.on { color: var(--bd-water); border-color: color-mix(in srgb, var(--bd-water) 55%, transparent);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--bd-water) 12%, transparent); }

    .main { display: grid; grid-template-columns: 1fr; gap: 18px; justify-items: center; }
    @container (min-width: 540px) {
      .main { grid-template-columns: 228px 1fr; justify-items: stretch; align-items: center; gap: 26px; }
    }
    .side { width: 100%; display: flex; flex-direction: column; gap: 12px; min-width: 0; }

    /* ── dial ─────────────────────────────────────────── */
    .dial { position: relative; width: 228px; aspect-ratio: 1; }
    .bezel {
      position: absolute; inset: 0; border-radius: 50%;
      background: conic-gradient(from 210deg, #7f8b94, #e9eef1 12%, #8c99a2 24%, #d5dde2 38%, #6f7b84 52%,
                                 #eef2f4 64%, #85929b 78%, #cbd4da 90%, #7f8b94);
      -webkit-mask: radial-gradient(closest-side, transparent 96%, #000 96.5%, #000 99.5%, transparent 100%);
              mask: radial-gradient(closest-side, transparent 96%, #000 96.5%, #000 99.5%, transparent 100%);
      opacity: .75;
    }
    .dial svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .w0 { stop-color: #20313e; } .w1 { stop-color: #0f1820; }
    .running .w0, .paused .w0 { stop-color: #2c86c4; } .running .w1, .paused .w1 { stop-color: #0b2a45; }
    .finished .w0 { stop-color: #2a6b5b; } .finished .w1 { stop-color: #0d2720; }
    .delayed .w0 { stop-color: #3b3424; } .delayed .w1 { stop-color: #17140d; }
    .error .w0 { stop-color: #4a2723; } .error .w1 { stop-color: #1c0f0d; }
    .glass { transition: opacity .6s; }
    .veil { fill: #0b1218; opacity: .38; transition: opacity .6s; }
    .running .veil, .paused .veil { opacity: .05; }
    .off .veil, .offline .veil { opacity: .6; }
    .tick { stroke: #ffffff24; stroke-width: 1; }
    .lens { fill: #0c151c; fill-opacity: .93; stroke: #ffffff14; stroke-width: 1; }
    .finished .lens { fill-opacity: .7; }
    .track { fill: none; stroke: #ffffff12; stroke-width: 5; }
    .ring {
      fill: none; stroke: var(--bd-ring); stroke-width: 5; stroke-linecap: round;
      transition: stroke-dashoffset 1s cubic-bezier(.4,0,.2,1), stroke .4s;
      filter: drop-shadow(0 0 6px color-mix(in srgb, var(--bd-ring) 55%, transparent));
    }
    .shimmer { fill: none; stroke: #ffffff; stroke-width: 5; stroke-linecap: round; opacity: 0; }
    .running .shimmer { opacity: .55; animation: shimmer 4.5s linear infinite; }
    @keyframes shimmer { from { stroke-dashoffset: 0; } to { stroke-dashoffset: ${-RING_C}; } }

    .arm-wrap { transform-origin: 100px 100px; transform: rotate(-18deg); }
    .arm { transform-origin: 100px 100px; }
    .running .arm { animation: spin 2.8s linear infinite; }
    .paused .arm { animation: spin 2.8s linear infinite; animation-play-state: paused; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .nozzle { fill: #22313b; }
    .hub { fill: #30414d; }
    .jet { stroke: #bfe9f8; stroke-width: 1.4; stroke-linecap: round; opacity: 0; }
    .running .jet { animation: jet 0.9s ease-out infinite; }
    .running .jet.j1 { animation-delay: .3s; } .running .jet.j2 { animation-delay: .6s; }
    @keyframes jet { 0% { opacity: 0; } 30% { opacity: .9; } 100% { opacity: 0; } }
    .off .arm, .offline .arm { opacity: .55; }

    .steam path { fill: none; stroke: #e6fff5; stroke-width: 2.4; stroke-linecap: round; opacity: 0; }
    .finished .steam path { animation: steam 3.2s ease-in-out infinite; }
    .finished .steam .s1 { animation-delay: 1s; } .finished .steam .s2 { animation-delay: 2s; }
    @keyframes steam { 0% { opacity: 0; transform: translateY(8px); } 40% { opacity: .55; }
                       100% { opacity: 0; transform: translateY(-18px); } }
    .finished .arm { opacity: .35; }

    .readout {
      position: absolute; inset: 29%; display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; pointer-events: none; text-shadow: 0 1px 12px #000a;
    }
    .big { font: 300 44px/1 var(--bd-display); font-variant-numeric: tabular-nums; letter-spacing: -.5px; }
    .unit { font: 400 13px/1.2 var(--bd-display); color: var(--bd-muted); margin-top: 2px; }
    .small { font-size: 11px; color: var(--bd-muted); margin-top: 5px; max-width: 86px; line-height: 1.25; }
    .idle .big, .off .big, .offline .big, .error .big { font-size: 17px; font-weight: 400; letter-spacing: .2px; }
    .delayed .big { font-size: 26px; font-weight: 400; color: var(--bd-wait); }
    .finished .big { color: var(--bd-done); font-size: 40px; }

    /* ── side ─────────────────────────────────────────── */
    .field { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: var(--bd-muted); }
    select {
      appearance: none; -webkit-appearance: none; width: 100%;
      background: var(--bd-raised) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238ba1ad' stroke-width='1.6'/%3E%3C/svg%3E") no-repeat right 14px center;
      color: var(--bd-text); border: 1px solid var(--bd-line); border-radius: 12px;
      padding: 11px 38px 11px 14px; font: 500 15px/1.2 var(--bd-display); cursor: pointer;
    }
    select:disabled { opacity: .5; cursor: default; }
    .meters { display: flex; gap: 14px; }
    .meter { flex: 1; display: flex; align-items: center; gap: 7px; color: var(--bd-muted); font-size: 12px; }
    .meter ha-icon { --mdc-icon-size: 16px; }
    .meter-track { flex: 1; height: 4px; border-radius: 2px; background: #ffffff12; overflow: hidden; }
    .meter-fill { display: block; height: 100%; background: var(--bd-muted); border-radius: 2px; }
    .meter-value { font-variant-numeric: tabular-nums; color: var(--bd-text); min-width: 32px; text-align: right; }

    .delay { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; font-size: 13px; }
    .delay-label { color: var(--bd-muted); }
    .delay-value { font: 500 14px/1 var(--bd-display); font-variant-numeric: tabular-nums; min-width: 64px; text-align: right; }
    input[type=range] {
      -webkit-appearance: none; appearance: none; width: 100%; height: 28px; background: transparent; cursor: pointer; margin: 0;
    }
    input[type=range]::-webkit-slider-runnable-track {
      height: 4px; border-radius: 2px;
      background: linear-gradient(90deg, var(--bd-wait) var(--fill), #ffffff1a var(--fill));
    }
    input[type=range]::-moz-range-track { height: 4px; border-radius: 2px; background: #ffffff1a; }
    input[type=range]::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--bd-wait); }
    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; margin-top: -8px;
      background: #eef2f4; border: 4px solid var(--bd-bg); box-shadow: 0 0 0 1px var(--bd-line);
    }
    input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #eef2f4; border: 3px solid var(--bd-bg); }

    button { font: inherit; }
    .primary {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
      padding: 13px 16px; border-radius: 14px; border: 0; cursor: pointer;
      background: var(--bd-water); color: #04202d; font: 600 15px/1 var(--bd-display); letter-spacing: .2px;
      transition: filter .15s, transform .1s;
    }
    .primary:hover:not(:disabled) { filter: brightness(1.08); }
    .primary:active:not(:disabled) { transform: scale(.99); }
    .primary:disabled { background: var(--bd-raised); color: var(--bd-muted); cursor: not-allowed; }
    .primary.ghost { background: transparent; color: var(--bd-text); border: 1px solid var(--bd-line); }
    .primary.ghost.danger { color: var(--bd-alert); border-color: color-mix(in srgb, var(--bd-alert) 40%, transparent); }
    .phase-delayed .primary.ghost { color: var(--bd-wait); border-color: color-mix(in srgb, var(--bd-wait) 45%, transparent); }
    .primary ha-icon { --mdc-icon-size: 18px; }
    .hint { margin: -4px 0 0; font-size: 12px; color: var(--bd-wait); }
    .running-info { display: flex; flex-direction: column; gap: 12px; }
    .ends { margin: 0; font: 400 22px/1.2 var(--bd-display); }
    .phases { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); }
    .phases li {
      position: relative; display: flex; flex-direction: column; align-items: center; gap: 7px;
      font-size: 11.5px; line-height: 1.2; text-align: center; color: var(--bd-muted); min-width: 0;
    }
    .phases .lbl { overflow-wrap: anywhere; }
    .phases li::before {   /* line from the previous step's dot to this one */
      content: ''; position: absolute; top: 5px; right: 50%; width: 100%; height: 2px; background: var(--bd-line);
    }
    .phases li:first-child::before { display: none; }
    .phases .dot {
      position: relative; z-index: 1; width: 12px; height: 12px; border-radius: 50%; box-sizing: border-box;
      background: var(--bd-bg); border: 2px solid var(--bd-line);
    }
    .phases li.done::before, .phases li.now::before { background: var(--bd-water); }
    .phases li.done .dot { background: var(--bd-water); border-color: var(--bd-water); }
    .phases li.now { color: var(--bd-text); font-weight: 500; }
    .phases li.now .dot {
      border-color: var(--bd-water); animation: phase-pulse 2.2s ease-in-out infinite;
    }
    @keyframes phase-pulse {
      0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--bd-water) 45%, transparent); }
      50%      { box-shadow: 0 0 0 5px color-mix(in srgb, var(--bd-water) 0%, transparent); }
    }

    .toggles { display: flex; flex-wrap: wrap; gap: 8px; }
    .toggle {
      display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 999px;
      background: transparent; border: 1px solid var(--bd-line); color: var(--bd-muted); font-size: 13px; cursor: pointer;
      transition: color .15s, border-color .15s, background .15s;
    }
    .toggle ha-icon { --mdc-icon-size: 16px; }
    .toggle.on { color: var(--bd-text); background: var(--bd-raised); border-color: color-mix(in srgb, var(--bd-water) 50%, transparent); }
    .toggle.on ha-icon { color: var(--bd-water); }
    .toggle:disabled { opacity: .35; cursor: default; }

    /* ── status + details ─────────────────────────────── */
    .chips { display: flex; flex-wrap: wrap; gap: 6px 16px; padding-top: 12px; border-top: 1px solid #ffffff0f; }
    .chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--bd-muted); }
    .chip ha-icon { --mdc-icon-size: 16px; }
    .chip-value { color: var(--bd-text); }
    .chip.warn, .chip.warn .chip-value { color: var(--bd-wait); }

    .details-toggle {
      align-self: flex-start; display: inline-flex; align-items: center; gap: 2px; margin-top: -4px;
      background: none; border: 0; color: var(--bd-muted); font-size: 12.5px; padding: 4px 0; cursor: pointer;
    }
    .details-toggle ha-icon { --mdc-icon-size: 18px; transition: transform .25s; }
    .details-toggle ha-icon.flip { transform: rotate(180deg); }
    .details { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
    .details.open { grid-template-rows: 1fr; }
    .details-inner { overflow: hidden; display: grid; grid-template-columns: 1fr; gap: 0 24px; }
    @container (min-width: 540px) { .details-inner { grid-template-columns: 1fr 1fr; } }
    .detail { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid #ffffff0a; font-size: 13px; }
    .detail ha-icon { --mdc-icon-size: 18px; color: var(--bd-muted); }
    .detail-label { flex: 1; color: var(--bd-muted); display: flex; flex-direction: column; }
    .detail-label small { font-size: 11px; opacity: .7; }
    .detail-value { font-variant-numeric: tabular-nums; }
    .detail.warn .detail-value { color: var(--bd-wait); }

    .empty { padding: 32px 20px; text-align: center; color: var(--bd-muted); }
    .empty ha-icon { --mdc-icon-size: 40px; }

    button:focus-visible, select:focus-visible, input:focus-visible {
      outline: 2px solid var(--bd-water); outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      .running .arm, .running .jet, .running .shimmer, .finished .steam path { animation: none; }
      .running .jet { opacity: .5; }
      .ring, .details { transition: none; }
      .phases li.now .dot { animation: none; }
    }
  `;
}

// ── Editor ───────────────────────────────────────────────────────────────
// Built on <ha-form>, Home Assistant's own schema-driven form, so every field
// looks and behaves like the rest of HA and keeps working when HA swaps its
// internal components (the old hand-made fields were the first thing to break).
// The stored config keeps its shape (`device`, `name`, `hide: [...]`): the form
// shows one switch per thing and turns the ones switched off back into `hide`.
const SHOW = key => `show_${key}`;

class BoschDishwasherCardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };

  setConfig(config) { this._config = { ...config }; }
  _t(key) { const l = langOf(this.hass); return I18N[l][key] ?? I18N.en[key] ?? key; }

  _hasDevices() {
    return Object.values(this.hass?.entities ?? {}).some(e => e.platform === 'bosch_dishwasher' && e.device_id);
  }

  _schema() {
    const group = g => HIDEABLE.filter(h => h.group === g).map(h => ({ name: SHOW(h.key), selector: { boolean: {} } }));
    return [
      { name: 'device', required: true, selector: { device: { integration: 'bosch_dishwasher' } } },
      { name: 'name', selector: { text: {} } },
      { type: 'expandable', name: '', title: this._t('ed_group_info'), icon: 'mdi:eye-outline', expanded: true, schema: group('info') },
      { type: 'expandable', name: '', title: this._t('ed_group_controls'), icon: 'mdi:gesture-tap-button', expanded: true, schema: group('controls') },
    ];
  }

  _data() {
    const hidden = hiddenFrom(this._config);
    const data = { device: this._config.device ?? '', name: this._config.name ?? '' };
    for (const h of HIDEABLE) data[SHOW(h.key)] = !hidden.has(h.key);
    return data;
  }

  _label = schema => {
    if (schema.name === 'device') return this._t('ed_device');
    if (schema.name === 'name') return this._t('ed_name');
    const h = HIDEABLE.find(x => SHOW(x.key) === schema.name);
    return h ? this._t(h.label ?? `hide_${h.key}`) : schema.title ?? schema.name;
  };
  _help = schema => {
    if (schema.name === 'device') return this._t('ed_device_help');
    if (schema.name === 'name') return this._t('ed_name_help');
    const h = HIDEABLE.find(x => SHOW(x.key) === schema.name);
    return h && !h.label ? this._t(`hide_${h.key}_help`) : undefined;
  };

  _changed(ev) {
    ev.stopPropagation();
    const value = ev.detail.value;
    const next = { ...this._config, device: value.device };
    if (value.name) next.name = value.name; else delete next.name;
    next.hide = HIDEABLE.filter(h => value[SHOW(h.key)] === false).map(h => h.key);
    delete next.sensors; delete next.controls;   // migrate legacy show-lists
    this._config = next;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    return html`
      ${this._hasDevices() ? nothing : html`<ha-alert alert-type="info">${this._t('ed_none')}</ha-alert>`}
      <ha-form .hass=${this.hass} .data=${this._data()} .schema=${this._schema()}
               .computeLabel=${this._label} .computeHelper=${this._help}
               @value-changed=${this._changed}></ha-form>`;
  }

  static styles = css`
    :host { display: block; }
    ha-alert { display: block; margin-bottom: 16px; }
  `;
}

customElements.define('bosch-dishwasher-card', BoschDishwasherCard);
customElements.define('bosch-dishwasher-card-editor', BoschDishwasherCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'bosch-dishwasher-card',
  name: 'Bosch Dishwasher',
  description: 'Bosch / Siemens / Neff / Balay dishwasher: live spray-arm dial, delayed start, maintenance.',
  preview: true,
  documentationURL: 'https://github.com/iskael/bosch-dishwasher',
});

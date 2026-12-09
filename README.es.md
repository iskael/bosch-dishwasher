# Bosch Dishwasher

[English](README.md) | **Español** | [Deutsch](README.de.md) | [Português](README.pt.md)

Integración para Home Assistant **y** tarjeta de Lovelace para lavavajillas Bosch / Siemens / Neff / Balay, por la API en la nube de Home Connect y, si quieres, **directo por tu red local**. Una sola instalación, un dispositivo por lavavajillas y una tarjeta para el panel sin configurar entidades a mano.

La integración **no depende** del componente `home_connect` de Home Assistant: solo entiende de lavavajillas y trae todo lo que necesita.

![tarjeta lavando](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-running.png)

![tarjeta lista, con detalles abiertos](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-details.png)

## Qué incluye

- Una integración `bosch_dishwasher` que encuentra cada lavavajillas de tu cuenta Home Connect y crea un dispositivo por aparato
- Todas las entidades de Home Connect: encendido, bloqueo infantil, los 9 interruptores de opciones (Intensiv Zone, Brilliance Dry, VarioSpeed+, Silence on Demand, Media carga, Extra seco, Hygiene+, Eco Dry, Zeolite Dry), selectores de programa, puerta, estado, avance, tiempo restante, avisos de sal y abrillantador, permisos de control remoto y botones para abrir, pausar, reanudar y detener
- Una tarjeta de Lovelace que se registra sola como `custom:bosch-dishwasher-card`, con editor visual y selector de dispositivo: no hay que escribir IDs de entidades
- Conexión local (LAN) opcional con respaldo automático en la nube, más datos de mantención que la nube no entrega
- Iniciar ahora o con inicio diferido, un evento *terminado / cancelado* para automatizaciones y un aviso de reparación cuando el lavavajillas se cae del WiFi
- Español, inglés, alemán, portugués e italiano

## Requisitos

Necesitas una cuenta en el **Home Connect Developer Portal** y una aplicación registrada. Es **OAuth 2.0 con Client ID + Client Secret**, no hay «API key». El paso a paso completo está en [`docs/developer-portal-setup.md`](docs/developer-portal-setup.md).

En corto:

1. Regístrate en <https://developer.home-connect.com/>
2. Crea una aplicación en <https://developer.home-connect.com/applications/add>
3. Pon como **Redirect URI**: `https://my.home-assistant.io/redirect/oauth`
4. Anota el **Client ID** y el **Client Secret**

## Instalación (HACS / Marketplace)

1. En HACS → **Integraciones** → ⋮ → **Repositorios personalizados**, agrega la URL de este repositorio con la categoría **Integración**.
2. Instala **Bosch Dishwasher**.
3. Reinicia Home Assistant.
4. **Configuración → Dispositivos y servicios → ⋮ → Credenciales de aplicación → Agregar** → elige `Bosch Dishwasher` y pega el Client ID y el Client Secret.
5. **Configuración → Dispositivos y servicios → Agregar integración → Bosch Dishwasher** → completa el inicio de sesión OAuth en el navegador.
6. Cada lavavajillas de tu cuenta Home Connect se crea solo como dispositivo.

La tarjeta se registra sola: no hay que copiar nada a `www/` ni agregar recursos.

## Conexión local (LAN)

Desde la v2.0 el lavavajillas se puede controlar **directo por tu red**, con la nube como respaldo:

1. *Configuración → Dispositivos y servicios → Bosch Dishwasher → Configurar → Conectar por la red local*.
2. Abre el enlace de inicio de sesión y entra con la cuenta de la **app Home Connect** (la página tiene captcha, por eso este paso se hace en tu navegador).
3. El navegador termina en una página de Home Connect (puede mostrar un código QR). Copia la **dirección completa** de la barra del navegador y pégala en el formulario.

Eso descarga una sola vez la clave del lavavajillas y su archivo de descripción. Desde entonces:

- el estado llega directo del aparato y las órdenes van directo a él: sin pasar por la nube y sin límite diario de consultas;
- si la red local se cae, las órdenes vuelven a la nube solas;
- aparecen datos que la nube no entrega: recordatorios de mantención, Aqua-Stop, sin sal o sin abrillantador, revisar filtro, cuenta regresiva del cuidado de la máquina y total de programas;
- un sensor **Conexión** dice si se está usando la red local, la nube o ninguna.

El aparato se encuentra por mDNS (`_homeconnect._tcp`), así que su IP puede cambiar sin problema. *Desconectar la red local*, en el mismo menú, vuelve a usar solo la nube.

El código del protocolo local (`local/hcp.py`, `local/iddf.py` y partes de `local/auth.py`, `account.py` y `finder.py`) viene de [Home Connect NG](https://github.com/renaudallard/homeassistant_homeconnect), de Renaud Allard, con licencia BSD 2-Clause; ver `custom_components/bosch_dishwasher/local/LICENSE-NG.txt`.

## Agregar la tarjeta

Edita un panel → **Agregar tarjeta** → abre la pestaña **Por tarjeta** (la pestaña *Por entidad*, que viene por defecto, solo sugiere tarjetas de HA y no la lista) → busca **Bosch Dishwasher**.

El editor no necesita YAML:

1. **Lavavajillas** – elige el tuyo entre los que encontró la integración.
2. **Nombre** – título opcional; vacío usa el nombre del dispositivo.
3. **Qué mostrar** y **Botones y opciones** – un interruptor por cada parte de la tarjeta, con una línea que explica qué es. Apaga lo que no quieras; la vista previa de la derecha cambia al instante.

Pulsa **Guardar** y listo.

En YAML:

```yaml
type: custom:bosch-dishwasher-card
device: 2c4a1f8b9e7d4f6a8c3b1d5e7f9a2b4c   # device_id del selector
name: Lavavajillas                          # opcional
hide: [child_lock]                          # opcional: partes que NO se muestran
```

La tarjeta gira en torno a un dial que mira hacia adentro de la máquina: el brazo aspersor gira mientras lava, el anillo muestra el avance (o la cuenta regresiva de un inicio diferido) y sale vapor cuando termina. El color del anillo sigue el estado. Alrededor van los indicadores, el consumo previsto, el inicio diferido con un solo deslizador, las opciones y un panel *Detalles* plegable (consumo previsto, cuidado de la máquina, lavados, inicio remoto). Las animaciones respetan la opción *reducir movimiento*.

`hide` acepta: `status`, `phase`, `forecast`, `delay`, `details`, `power`, `vario_speed`, `silence_on_demand`, `extra_dry`, `half_load`, `child_lock`. Todo lo que no se oculta se muestra, así que lo que agreguen versiones nuevas aparece solo. Las configuraciones de v1/v2 (listas `sensors:` / `controls:`) siguen funcionando y se migran la próxima vez que se edite la tarjeta.

## Ícono

La integración agrega su propio juego de íconos, así que el dial se puede usar como ícono en cualquier parte de Home Assistant (paneles del menú lateral, entidades, tarjetas): `bdw:dishwasher`.

## Entidades

Todos los nombres se traducen con `translation_key`, así que el idioma sigue al de tu Home Assistant. La tabla completa de entidades, con su `translation_key`, está en el [README en inglés](README.md#entities-exposed-by-the-integration).

Lo más útil para automatizaciones:

- `event.*_program`: se dispara una vez con `finished` o `aborted` cuando termina un programa
- `sensor.*_operation_state`, `sensor.*_door`, `sensor.*_remaining_time` (hora de término)
- `button.*_start_program` + `number.*_start_delay` (minutos de espera; 0 = ahora)
- `sensor.*_connection`: `local` / `cloud` / `offline`
- Solo por red local: `sensor.*_program_phase` (prelavado, lavado, enjuague final o secado mientras corre un programa; `none` el resto del tiempo), `sensor.*_machine_care_in`, `sensor.*_programs_started` y avisos como `binary_sensor.*_salt_empty`, `*_check_filter`, `*_aqua_stop`

Si el lavavajillas pasa 2 horas sin responder, aparece un aviso en *Configuración → Reparaciones*, que se borra solo al reconectarse.

## Solución de problemas

- **«Custom element not found: bosch-dishwasher-card»**: recarga el panel forzando (Ctrl+Shift+R). La tarjeta se sirve en `/api/bosch_dishwasher/card.js`; en la app del celular, borra la caché del frontend.
- **La tarjeta sale vacía**: abre el editor de la tarjeta y elige el lavavajillas.
- **OAuth falla con `invalid_redirect_uri`**: la aplicación del Developer Portal debe tener exactamente **`https://my.home-assistant.io/redirect/oauth`** como Redirect URI.
- **«Silencio» está desactivado**: Home Connect solo lo permite durante el lavado.
- **No aparecen algunas opciones**: Home Connect solo muestra las opciones del programa elegido. Elige un programa primero.
- **No puedo iniciar desde HA**: activa el inicio remoto en el panel del lavavajillas y cierra la puerta; la tarjeta dice qué falta.
- **La versión no cambia después de actualizar**: Home Assistant muestra la versión que cargó al arrancar; reinícialo.

## Desarrollo

El código de la tarjeta está en `src/bosch-dishwasher-card.js`. Los archivos `bosch-dishwasher-card.js` de la raíz y de `custom_components/bosch_dishwasher/www/` los genera esbuild: no se editan a mano.

```bash
npm install
npm run build        # paquete minificado → raíz + custom_components/.../www/
npm run build:dev    # sin minificar, con sourcemap

python3 -m http.server 8080
# Abre http://localhost:8080/dev/test.html  (agrega ?lang=de o ?lang=en para probar idiomas)
```

La integración en Python está en `custom_components/bosch_dishwasher/`. El mapa de la arquitectura está en [`CLAUDE.md`](CLAUDE.md).

## Licencia

MIT, ver [LICENSE](LICENSE).

## Créditos y aviso

Sin relación ni respaldo de BSH Hausgeräte GmbH. «Bosch», «Siemens», «Neff» y «Balay» son marcas de sus respectivos dueños. El dial de la tarjeta y el ícono de la integración son ilustraciones originales de un brazo aspersor genérico, no la reproducción de un producto de marca.

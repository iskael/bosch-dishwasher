# Bosch Dishwasher

[English](README.md) | [Español](README.es.md) | [Deutsch](README.de.md) | **Português**

Integração para o Home Assistant **e** cartão do Lovelace para lava-louças Bosch / Siemens / Neff / Balay, pela API em nuvem do Home Connect e, se você quiser, **direto pela sua rede local**. Uma única instalação, um dispositivo por lava-louças e um cartão para o painel sem configurar entidades à mão.

A integração **não depende** do componente `home_connect` do Home Assistant: ela só entende de lava-louças e traz tudo o que precisa.

![cartão lavando](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-running.png)

![cartão pronto, com detalhes abertos](https://raw.githubusercontent.com/iskael/bosch-dishwasher/main/docs/images/card-details.png)

## O que inclui

- Uma integração `bosch_dishwasher` que encontra cada lava-louças da sua conta Home Connect e cria um dispositivo por aparelho
- Todas as entidades do Home Connect: liga/desliga, trava infantil, os 9 interruptores de opções (Zona intensiva, Brilliance Dry, VarioSpeed+, Silêncio sob demanda, Meia carga, Extra seco, Hygiene+, Eco seco, Secagem com zeólita), seletores de programa, porta, estado, progresso, tempo restante, avisos de sal e abrilhantador, permissões de controle remoto e botões para abrir, pausar, retomar e parar
- Um cartão do Lovelace que se registra sozinho como `custom:bosch-dishwasher-card`, com editor visual e seletor de dispositivo: não é preciso digitar IDs de entidades
- Conexão local (LAN) opcional com reserva automática na nuvem, mais dados de manutenção que a nuvem não entrega
- Iniciar agora ou com início programado, um evento *concluído / cancelado* para automações e um aviso de reparo quando a lava-louças perde o Wi-Fi
- Português, espanhol, inglês, alemão e italiano

## Requisitos

Você precisa de uma conta no **Home Connect Developer Portal** e de uma aplicação registrada. É **OAuth 2.0 com Client ID + Client Secret**, não existe «API key». O passo a passo completo está em [`docs/developer-portal-setup.md`](docs/developer-portal-setup.md).

Resumindo:

1. Cadastre-se em <https://developer.home-connect.com/>
2. Crie uma aplicação em <https://developer.home-connect.com/applications/add>
3. Defina a **Redirect URI** como `https://my.home-assistant.io/redirect/oauth`
4. Anote o **Client ID** e o **Client Secret**

## Instalação (HACS / Marketplace)

1. No HACS → **Integrações** → ⋮ → **Repositórios personalizados**, adicione a URL deste repositório com a categoria **Integração**.
2. Instale o **Bosch Dishwasher**.
3. Reinicie o Home Assistant.
4. **Configurações → Dispositivos e serviços → ⋮ → Credenciais de aplicativo → Adicionar** → escolha `Bosch Dishwasher` e cole o Client ID e o Client Secret.
5. **Configurações → Dispositivos e serviços → Adicionar integração → Bosch Dishwasher** → conclua o login OAuth no navegador.
6. Cada lava-louças da sua conta Home Connect é criada sozinha como dispositivo.

O cartão se registra sozinho: não é preciso copiar nada para `www/` nem adicionar recursos.

## Conexão local (LAN)

Desde a v2.0 a lava-louças pode ser controlada **direto pela sua rede**, com a nuvem como reserva:

1. *Configurações → Dispositivos e serviços → Bosch Dishwasher → Configurar → Conectar pela rede local*.
2. Abra o link de login e entre com a conta do **app Home Connect** (a página tem captcha, por isso este passo é feito no seu navegador).
3. O navegador termina numa página do Home Connect (pode mostrar um QR code). Copie o **endereço completo** da barra de endereços e cole no formulário.

Isso baixa uma única vez a chave da lava-louças e o arquivo de descrição dela. A partir daí:

- o estado chega direto do aparelho e os comandos vão direto para ele: sem passar pela nuvem e sem limite diário de consultas;
- se a rede local cair, os comandos voltam a ir pela nuvem sozinhos;
- aparecem dados que a nuvem não entrega: lembretes de manutenção, Aqua-Stop, sem sal ou sem abrilhantador, verificar filtro, contagem regressiva do cuidado da máquina e total de programas;
- um sensor **Conexão** mostra se está sendo usada a rede local, a nuvem ou nenhuma.

O aparelho é encontrado por mDNS (`_homeconnect._tcp`), então o IP dele pode mudar sem problema. *Desconectar a rede local*, no mesmo menu, volta a usar só a nuvem.

O código do protocolo local (`local/hcp.py`, `local/iddf.py` e partes de `local/auth.py`, `account.py` e `finder.py`) vem do [Home Connect NG](https://github.com/renaudallard/homeassistant_homeconnect), de Renaud Allard, com licença BSD 2-Clause; veja `custom_components/bosch_dishwasher/local/LICENSE-NG.txt`.

## Adicionar o cartão

Edite um painel → **Adicionar cartão** → abra a aba **Por cartão** (a aba padrão *Por entidade* só sugere cartões do HA e não o lista) → procure **Bosch Dishwasher**.

O editor não precisa de YAML:

1. **Lava-louças** – escolha a sua entre as que a integração encontrou.
2. **Nome** – título opcional; vazio usa o nome do dispositivo.
3. **O que mostrar** e **Botões e opções** – um interruptor para cada parte do cartão, com uma linha explicando o que é. Desligue o que não quiser; a pré-visualização à direita muda na hora.

Clique em **Salvar**. Pronto.

Em YAML:

```yaml
type: custom:bosch-dishwasher-card
device: 2c4a1f8b9e7d4f6a8c3b1d5e7f9a2b4c   # device_id do seletor
name: Lava-louças                           # opcional
hide: [child_lock]                          # opcional: partes que NÃO são mostradas
```

O cartão gira em torno de um mostrador que olha para dentro da máquina: o braço aspersor gira enquanto lava, o anel mostra o progresso (ou a contagem regressiva de um início programado) e sai vapor quando termina. A cor do anel acompanha o estado. Em volta ficam os indicadores, o consumo previsto, o início programado com um único controle deslizante, as opções e um painel *Detalhes* recolhível (consumo previsto, cuidado da máquina, lavagens, início remoto). As animações respeitam a opção *reduzir movimento*.

`hide` aceita: `status`, `phase`, `forecast`, `delay`, `details`, `power`, `vario_speed`, `silence_on_demand`, `extra_dry`, `half_load`, `child_lock`. Tudo o que não é ocultado é mostrado, então o que versões novas adicionarem aparece sozinho. As configurações da v1/v2 (listas `sensors:` / `controls:`) continuam funcionando e são migradas na próxima vez que o cartão for editado.

## Ícone

A integração adiciona o próprio conjunto de ícones, então o mostrador pode ser usado como ícone em qualquer lugar do Home Assistant (painéis do menu lateral, entidades, cartões): `bdw:dishwasher`.

## Entidades

Todos os nomes são traduzidos com `translation_key`, então o idioma acompanha o do seu Home Assistant. A tabela completa de entidades, com o `translation_key` de cada uma, está no [README em inglês](README.md#entities-exposed-by-the-integration).

O mais útil para automações:

- `event.*_program`: dispara uma vez com `finished` ou `aborted` quando um programa termina
- `sensor.*_operation_state`, `sensor.*_door`, `sensor.*_remaining_time` (hora de término)
- `button.*_start_program` + `number.*_start_delay` (minutos de espera; 0 = agora)
- `sensor.*_connection`: `local` / `cloud` / `offline`
- Só pela rede local: `sensor.*_program_phase` (pré-lavagem, lavagem, enxágue ou secagem enquanto um programa roda; `none` no resto do tempo), contagem regressiva do cuidado da máquina, programas iniciados e avisos como sem sal, verificar filtro, Aqua-Stop

Se a lava-louças passar 2 horas sem responder, aparece um aviso em *Configurações → Reparos*, que some sozinho quando ela se reconecta.

## Solução de problemas

- **«Custom element not found: bosch-dishwasher-card»**: recarregue o painel forçando (Ctrl+Shift+R). O cartão é servido em `/api/bosch_dishwasher/card.js`; no app do celular, limpe o cache do frontend.
- **O cartão aparece vazio**: abra o editor do cartão e escolha a lava-louças.
- **O OAuth falha com `invalid_redirect_uri`**: a aplicação do Developer Portal precisa ter exatamente **`https://my.home-assistant.io/redirect/oauth`** como Redirect URI.
- **«Silêncio» está desativado**: o Home Connect só permite durante a lavagem.
- **Algumas opções não aparecem**: o Home Connect só mostra as opções do programa escolhido. Escolha um programa primeiro.
- **Não consigo iniciar pelo HA**: ative o início remoto no painel da lava-louças e feche a porta; o cartão diz o que falta.
- **A versão não muda depois de atualizar**: o Home Assistant mostra a versão carregada na inicialização; reinicie-o.

## Desenvolvimento

O código do cartão está em `src/bosch-dishwasher-card.js`. Os arquivos `bosch-dishwasher-card.js` da raiz e de `custom_components/bosch_dishwasher/www/` são gerados pelo esbuild: não são editados à mão.

```bash
npm install
npm run build        # pacote minificado → raiz + custom_components/.../www/
npm run build:dev    # sem minificar, com sourcemap

python3 -m http.server 8080
# Abra http://localhost:8080/dev/test.html  (adicione ?lang=pt, ?lang=de ou ?lang=en para testar idiomas)
```

A integração em Python está em `custom_components/bosch_dishwasher/`. O mapa da arquitetura está em [`CLAUDE.md`](CLAUDE.md).

## Licença

MIT, veja [LICENSE](LICENSE).

## Créditos e aviso

Sem relação nem endosso da BSH Hausgeräte GmbH. «Bosch», «Siemens», «Neff» e «Balay» são marcas de seus respectivos donos. O mostrador do cartão e o ícone da integração são ilustrações originais de um braço aspersor genérico, não a reprodução de um produto de marca.

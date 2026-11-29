# StreamDaemon — Plan de Versiones, Optimización de Recursos y Proyecto de Monetización

> **Documento de trabajo y arquitectura (v0.8.0 → v1.0)**  
> **Estado:** Borrador técnico para revisión — *Ningún archivo de código ha sido modificado.*

---

## 1. Estrategia de 3 Versiones del Software

Para evitar mantener tres repositorios o ramas divergentes que multipliquen el coste de mantenimiento, las tres ediciones se construirán desde **el mismo monorepo** utilizando **Feature Flags en tiempo de compilación** (`STREAMDAEMON_EDITION=standard|lite|beta` y `VITE_EDITION=standard|lite|beta`) junto con perfiles específicos de `electron-builder`.

Esto permite:
- **Tree-shaking real en Vite:** los módulos desactivados en `Lite` ni siquiera se compilan ni se incluyen en el bundle final ni en el instalador.
- **Arranque condicional en Backend:** Fastify solo registra las rutas, sockets y timers de los módulos activos en esa edición.
- **Actualizaciones y convivencia limpia:** `Beta` puede instalarse en paralelo a `Standard` o `Lite` gracias a un `appId` y directorio `userData` independientes.

### 1.1 Matriz Comparativa de las 3 Ediciones

| Característica | **StreamDaemon Standard** | **StreamDaemon Lite** | **StreamDaemon Beta** |
| :--- | :--- | :--- | :--- |
| **Público objetivo** | Streamers habituales que quieren la suite completa (Twitch + YouTube + OBS + Overlays + Analítica + Avatares). | Streamers con PCs modestos, portátiles o jugadores competitivos que priorizan **mínimo uso de RAM/CPU** y solo herramientas esenciales. | Early adopters, testers y comunidad que prueban novedades antes de pasar a `Standard`. |
| **Identificador (`appId`)** | `com.streamdaemon.app` | `com.streamdaemon.lite` | `com.streamdaemon.beta` |
| **Nombre del producto** | `StreamDaemon` | `StreamDaemon Lite` | `StreamDaemon Beta` |
| **Carpeta `userData`** | `%APPDATA%/StreamDaemon` | `%APPDATA%/StreamDaemon Lite` | `%APPDATA%/StreamDaemon Beta` |
| **Objetivo de RAM en uso** | < 220 MB | **< 110 MB** | < 260 MB (con telemetría de diagnóstico extra) |
| **Objetivo tamaño instalador** | ~95–120 MB | **~55–75 MB** | ~110–135 MB |
| **Módulos activos** | Suite completa estable (26 secciones). | Subconjunto modular definido a medida *(ver sección 1.3)*. | Todo `Standard` + módulos experimentales (IA local, nuevos overlays, CV experimental, nuevas integraciones). |
| **Canal de actualizaciones** | Estable (`latest` en GitHub Releases). | Estable Lite (`lite-latest`). | Pre-release (`beta` en GitHub Releases, actualizaciones frecuentes). |
| **Publicidad In-App** | Sí (discreta y pausada en directo). | Sí (formato ultraligero sin scripts pesados). | Opcional / desactivada para testers (o en modo prueba de integración). |

---

### 1.2 Arquitectura Técnica de Feature Flags (`@streamdaemon/shared`)

En lugar de condicionales dispersos por todo el código, se creará un manifiesto centralizado en `packages/shared/src/editions.ts`:

```ts
export type AppEdition = 'standard' | 'lite' | 'beta';

export interface EditionCapabilities {
  edition: AppEdition;
  modules: {
    dashboard: boolean;
    chat: boolean;
    obsOverlays: boolean;
    alertSounds: boolean;
    mod: boolean;
    commands: boolean;
    security: boolean;
    kpi: boolean;
    tracker: boolean;
    giveaway: boolean;
    prediction: boolean;
    subathon: boolean;
    timer: boolean;
    scoreboard: boolean;
    hud: boolean;
    builder: boolean;
    avatars2d: boolean;       // PixiJS + Matter.js
    streamAvatar: boolean;    // Lip-sync + store pesado
    vibeDaemon: boolean;      // Alertas automáticas + CV HUD
    speedrun: boolean;
    calendar: boolean;
    diary: boolean;
    adsScheduler: boolean;    // Programador de anuncios Twitch
    bitrate: boolean;
    vertical: boolean;
  };
  overlaysPack: 'core' | 'full' | 'beta';
  inAppAds: {
    enabled: boolean;
    mode: 'light' | 'standard' | 'disabled';
  };
  experimentalFlags: boolean;
}
```

#### Cómo impacta en cada paquete del monorepo:
1. **`packages/frontend`**:
   - `vite.config.ts` inyecta `__EDITION__` y alias vacíos (stubs) para dependencias no usadas en `lite` (ej. si `avatars2d` está en `false`, `pixi.js` y `matter-js` se excluyen completamente del build).
   - `Sidebar.tsx`, `MainContent.tsx` y `CommandPalette.tsx` filtran dinámicamente las pestañas según `EDITION_CAPABILITIES.modules`.
   - `ObsPanel.tsx` filtra `OVERLAY_REGISTRY` según `overlaysPack` (y el script de empaquetado solo copia a `dist/overlays/` los HTML permitidos en esa edición).
2. **`packages/backend`**:
   - `startServer()` lee `STREAMDAEMON_EDITION` y solo invoca `setupXxx(app)` para los módulos habilitados, evitando abrir sockets, cargar JSONs en memoria o lanzar `setInterval` innecesarios.
3. **`packages/desktop`**:
   - 3 archivos ligeros de configuración de build (`electron-builder.standard.yml`, `electron-builder.lite.yml`, `electron-builder.beta.yml`) y scripts raíz:
     - `npm run dist:standard`
     - `npm run dist:lite`
     - `npm run dist:beta`
   - En `Lite`, si `vibeDaemon` no está incluido, Electron ni siquiera carga `desktopCapturer` ni registra timers de `VibeCv` o hotkeys de Vibe Daemon.

---

### 1.3 Definición Cerrada de **StreamDaemon Lite** ✅

Con la selección confirmada, **StreamDaemon Lite** incluirá únicamente **7 secciones** (6 funcionales + Configuración obligatoria), manteniendo el **100% de la potencia de Chat, Gestor Multistream y el catálogo completo de Game Overlays**, pero eliminando por completo todos los motores pesados (WebGL/PixiJS, físicas Matter.js, gráficas Recharts, Lip-Sync y captura de pantalla CV).

#### Módulos INCLUIDOS en `StreamDaemon Lite`
| Sección UI (`Tab`) | Qué incluye en Lite | Módulos Backend requeridos |
| :--- | :--- | :--- |
| **1. Gestor del Stream** (`dashboard`) | Telemetría Twitch + YouTube + Multistream, monitor dual, editor de título/categoría/tags y actividad reciente. | `auth`, `youtube`, `hud`, `activity`, `eventsub`, `socket` |
| **2. Chat** (`chat`) | Todo lo actual: Chat unificado Twitch + YouTube, TTS (Web Speech + Piper), Cyan Chat, ventana transparente click-through y saludos automáticos. | `chat`, `chat/piper`, `youtube`, `socket` |
| **3. Game Overlays** (`obs`) | **Todos** los overlays actuales (`138 archivos`, 1.81 MB): Fortnite, VALORANT, WoW Forever, Sun City, Subnautica 2, RetroWave, Win95, 8-bits, Sci-Fi, Cyberpunk, DJ, Verticales, Editor Drag & Drop (`SDLayout`) y módulos separables. | `obs`, `layouts`, `fortnite`, `wow`, `hud`, `socket` |
| **4. Sorteos** (`giveaway`) | Sorteos completos en directo, entrada por chat (`!sorteo`), boletos por canje de puntos y overlay de sorteo. | `giveaways`, `eventsub`, `chat` |
| **5. Predicciones** (`prediction`) | Creación, cierre y resolución de predicciones de Twitch + overlay. | `predictions` |
| **6. Publicidad** (`ads`) | Programador de anuncios de Twitch (`AdsPanel`) + soporte para el sistema de publicidad in-app del proyecto de monetización. | `ads` |
| **7. Configuración** (`config`) | Imprescindible: conexión Twitch/YouTube, idioma, tema oscuro/claro, ventana siempre visible y comprobador de actualizaciones. | `auth`, `youtube` |

#### Módulos EXCLUIDOS del Build de `StreamDaemon Lite` (Tree-Shaking + Backend Desactivado)
- **Motores gráficos y de audio pesados (máximo ahorro de RAM/GPU/Disco):**
  - ❌ `avatars` — Elimina **`pixi.js` + `matter-js` (~1.2 MB JS + contexto WebGL)** y **5.27 MB** de `public/sprites/`.
  - ❌ `stream-avatar` — Elimina **`streamAvatarStore` (378 KB JS)** y captura de micrófono Web Audio.
  - ❌ `kpi` — Elimina **`recharts` (431 KB JS)** y snapshots históricos continuos.
  - ❌ `vibedaemon` — Elimina el escáner `desktopCapturer` (`VibeCv`) y el polling de hotkeys globales en Electron.
- **Resto de módulos secundarios (se mantienen en `Standard` y `Beta`):**
  - ❌ `builder`, `tracker`, `security`, `mod`, `commands`, `subathon`, `hud` *(panel independiente; el backend `/hud` sigue activo para Gestor y Game Overlays)*, `timer`, `scoreboard`, `speedrun`, `calendar`, `diary`, `bitrate`, `vertical`, `alertsounds`.

#### Impacto Estimado en Recursos de `StreamDaemon Lite` (frente a `v0.8.0` actual)
- **JavaScript eliminado del bundle frontend:** **~2.2 MB** sin comprimir (~620 KB gzip) menos de código parseado por Chromium.
- **Assets eliminados del instalador:** **5.27 MB** (`public/sprites/`).
- **Módulos de backend no cargados al arrancar:** **15 módulos menos** (menos memoria base, menos archivos JSON leídos y menos timers activos).
- **RAM objetivo en uso (con *Background Gaming Mode*):** **85–110 MB** (frente a ~280–450 MB actuales cuando los previews de vídeo quedan activos en segundo plano).

> **Nota sobre `StreamDaemon Beta`:** Incluirá todo `Standard` + los módulos en pruebas (nuevos overlays experimentales, nuevas funciones de Vibe Daemon CV / IA local / integraciones en desarrollo) con `appId` independiente (`com.streamdaemon.beta`) para que los testers puedan instalarla sin afectar a su instalación principal.

---

## 2. Auditoría de Recursos y Plan de Optimización del Código

Tras auditar `packages/backend`, `packages/frontend` y `packages/desktop` en `v0.8.0`, se han identificado **8 cuellos de botella reales** que afectan al consumo de RAM, CPU, tiempo de arranque y tamaño del instalador:

### 2.1 Hallazgos Principales en el Código Actual

| # | Área | Problema Detectado en el Código Actual | Impacto |
| :-: | :--- | :--- | :--- |
| **1** | **Empaquetado Electron** | En `packages/desktop/package.json` línea 40 está configurado `"asar": false`, y `prisma` (CLI completa de ~35–45 MB) está en `dependencies` en vez de `devDependencies`. | Instalador inflado, extracción lenta y análisis más lento de Windows Defender al arrancar. |
| **2** | **Backend Monolítico al Arranque** | `packages/backend/src/index.ts` inicializa los **28 módulos** de golpe en `startServer()`, cargando archivos JSON en RAM, abriendo intervalos (`kpi`, `youtube`, `chat-timers`, `security`) aunque el usuario no use esos módulos. | Mayor RAM base y picos de CPU en segundo plano. |
| **3** | **Dependencias Duplicadas en Frontend** | `packages/frontend/package.json` incluye **dos motores de animación** (`framer-motion` y `gsap`) y **dos librerías de descomprimido** en backend (`adm-zip` y `extract-zip`). | ~120–180 KB extra de JS parseado en cada carga. |
| **4** | **Assets de Sprites siempre incluidos** | `packages/frontend/public/sprites/` pesa **5.27 MB** y `packages/frontend/public/overlays/` contiene **138 archivos (1.81 MB)** que se copian íntegramente siempre, aunque no se usen avatares. | Tamaño innecesario en `Lite` y copias lentas en disco. |
| **5** | **Bundle Inicial del Frontend** | `ChatPanel` está importado de forma estática en `MainContent.tsx` y `index.js` (~308 KB) + `overlay.js` (~280 KB) no tienen `manualChunks` en Vite para separar `react`, `socket.io-client` y `framer-motion`. | Peor caché y mayor tiempo de primera pintura (FCP). |
| **6** | **Polling Redundante** | Existen múltiples intervalos independientes: `hud/start-poll` (10–15s), `youtube` live chat (3.5–15s), `youtube` broadcast check (60s), `vibe-hotkeys` (60s), `VibeCvSection` (2.5s), `KpiPanel` (15s). Si el usuario abre el Dashboard y además tiene overlays en OBS, se duplican llamadas HTTP. | Desperdicio de CPU, red y cuota de API de YouTube. |
| **7** | **Ventanas Secundarias y Modo Segundo Plano en Electron** | Cuando la ventana principal de Electron está minimizada mientras el usuario juega (ej. Fortnite/Valorant), Chromium sigue ejecutando animaciones CSS/Framer Motion, timers de React y previsualizaciones (iframes de Twitch/YouTube en `StreamDashboard`!). | **Alto consumo de GPU/CPU en segundo plano** (los iframes de Twitch/YouTube Player pueden consumir 150–300 MB de RAM y 8–15% de GPU aunque la app esté minimizada!). |
| **8** | **Persistencia Síncrona en Disco** | Varios módulos del backend usan `fs.writeFileSync` dentro de flujos activos (`kpi_snapshots.json`, `vibe-daemon.json`, `youtube-auth.json`). | Micro-bloqueos del event loop de Node.js durante directos con mucho chat. |

### 2.2 Plan de Mejoras por Prioridad (Para Aplicar Tras tu Aprobación)

#### Prioridad P0 — Alto Impacto Inmediato (RAM / GPU / FPS en Juego)
1. **Auto-Suspensión de Preview de Vídeo y Animaciones al Minimizar (`Background Gaming Mode`):**
   - Detectar `document.visibilityState === 'hidden'` y eventos `minimize` / `restore` de Electron (`window:visibility`).
   - Al minimizar la app o cambiar de pestaña fuera de *Gestor de Stream*, desmontar los `<iframe>` de Twitch/YouTube Player y pausar los `setInterval` de refresco visual del dashboard (los overlays de OBS siguen recibiendo eventos desde el backend sin interrupción).
   - **Ahorro estimado:** 150–300 MB de RAM y hasta 10% de GPU mientras el streamer juega.
2. **Limpieza de `packages/desktop/package.json` y Compresión:**
   - Mover `prisma` CLI a `devDependencies` (manteniendo solo `@prisma/client` y el motor SQLite).
   - Evaluar activación de `asar: true` con `asarUnpack` selectivo para binarios nativos (`better-sqlite3`, `.prisma/client`, `extra/frontend/dist`).
   - **Ahorro estimado:** ~35–45 MB menos en disco y arranque más rápido.
3. **Inicialización Modular por Edición en Backend (`index.ts`):**
   - Registrar únicamente los módulos activos en `EDITION_CAPABILITIES` y centralizar un **Scheduler único de Polling** (evitar duplicar `fetchHud` o `fetchYouTubeHud` si varios consumidores piden datos a la vez mediante una caché TTL de 5s en memoria).

#### Prioridad P1 — Optimización de Bundle y Memoria
4. **Consolidación de Librerías:**
   - Eliminar `gsap` si solo se usa en puntos menores (sustituirlo por CSS animations / `framer-motion`) y unificar `adm-zip`/`extract-zip` en una sola librería en backend.
   - Configurar `build.rollupOptions.output.manualChunks` en `packages/frontend/vite.config.ts` y hacer `lazy()` también a `ChatPanel`.
5. **Escrituras Asíncronas con Debounce en Backend:**
   - Migrar `fs.writeFileSync` frecuentes (como `kpi_snapshots.json`) a `fs.promises.writeFile` con debounce de 2–5 segundos.
6. **Limpieza Estricta de WebGL / PixiJS / Matter.js:**
   - Verificar que `AvatarsPanel` y `StreamAvatarPanel` invoquen `app.destroy(true, { children: true, texture: true })` y liberen `MediaStreamTrack` del micrófono al cambiar de pestaña.

#### Prioridad P2 — Eficiencia de Overlays OBS
7. **Pausa Automática de Overlays Inactivos:**
   - Aprovechar `document.hidden` en los overlays HTML de `public/overlays/` para pausar loops `requestAnimationFrame` cuando la escena de OBS no está visible (si el usuario activa «Desactivar fuente cuando no sea visible» o cambia de escena).

---

## 3. Proyecto de Implementación de Publicidad In-App (Monetización)

### 3.1 Realidad Técnica y Legal: ¿Por qué NO se puede usar Google AdSense directamente dentro de Electron?

Antes de implementar nada, es crítico conocer las restricciones contractuales de Google:
- **Google AdSense** exige que los anuncios se sirvan en un **dominio web público verificable** (`https://tudominio.com`) accesible por el crawler de Google.
- Cargar el script de AdSense (`adsbygoogle.js`) dentro de una app Electron (`localhost:3000` o `file://`) **viola las políticas de AdSense** (tráfico de software/aplicación no web) y provoca la **suspensión permanente de la cuenta y retención de ingresos**.
- **Google AdMob** solo ofrece SDK oficial para **Android e iOS**, no para Windows/Electron.

### 3.2 Estudio de Viabilidad: **Amazon Ads vs Amazon Afiliados (Associates)** en Electron

Es muy importante distinguir los dos productos de Amazon, ya que uno **no sirve para monetizar apps de escritorio** y el otro **sí es excelente** si se integra correctamente:

| Producto de Amazon | ¿Qué es? | ¿Viable en StreamDaemon Desktop (Electron)? | Conclusión |
| :--- | :--- | :--- | :--- |
| **Amazon Ads / Amazon Publisher Services (APS / TAM / UAM)** | Plataforma programática de *header bidding* y display para grandes medios web y apps móviles (iOS/Android/FireTV). | **❌ No viable para indie desktop.** Exige millones de impresiones mensuales, dominio web público o SDK móvil (no hay SDK para Windows/Electron). | Descartado para la app de escritorio. |
| **Amazon Associates (Afiliados) + PA-API 5.0 / Enlaces Curados** | Programa de recomendación de productos de Amazon (comisiones del 3% al 10% en periféricos gaming, micrófonos, webcams, luces LED, capturadoras, sillas, etc.). | **✅ SÍ, con matiz legal clave:** Amazon prohíbe usar *Native Shopping Ads* (scripts JS) dentro de apps de escritorio locales (`localhost`), **pero SÍ permite enlaces de afiliado curados y recomendaciones de producto** que abren el navegador externo del usuario (`shell.openExternal`) siempre que se muestre el aviso obligatorio (*«Como Afiliado de Amazon, StreamDaemon obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables»*) y se cumpla la política de precios/imágenes (sin cachear precios estáticos >24h). | **Opción ganadora para StreamDaemon** (alta conversión en nicho streamers: Elgato, Shure, Logitech, Razer). |

#### Arquitectura Segura Recomendada con Amazon Afiliados (`StreamDaemon Gear & Deals`):
1. **Catálogo remoto JSON (`cdn/amazon-gear.json`) o backend ligero:** muestra recomendaciones útiles para streamers (ej. *«Equipo recomendado para tu setup»*: micrófono, Stream Deck, brazo articulado, capturadora, aro de luz) con tu etiqueta de afiliado (`?tag=tu-tag-21`).
2. **Apertura siempre en navegador externo:** al hacer clic, Electron abre la URL en Chrome/Edge mediante `shell.openExternal()` (nunca dentro de un iframe interno).
3. **Sin precios hardcodeados:** en lugar de mostrar precios fijos que puedan caducar y violar las reglas de Amazon Associates, mostrar el botón limpio **`Ver oferta en Amazon ↗`** (100% conforme con el Acuerdo Operativo de Amazon Afiliados incluso sin PA-API).
4. **Cero impacto en rendimiento:** 0 scripts externos, 0 trackers, < 1 MB de RAM y pausa total cuando la app está minimizada o en directo.
5. **Escalable a patrocinios directos:** el mismo componente `AdSlot.tsx` puede alternar recomendaciones de **Amazon Afiliados** con patrocinadores directos de marcas gaming.

---

### 3.3 Diseño de Emplazamientos (No Intrusivos y Respetuosos con el Directo)

**Regla de Oro:** Los anuncios **NUNCA** aparecerán en:
- Ningún overlay de OBS (`packages/frontend/public/overlays/*` ni `overlay.html`).
- La ventana transparente de chat (`TransparentOverlay`).
- Popups modales que bloqueen al streamer en mitad de un directo.

**Ubicaciones propuestas dentro del Dashboard:**

| Emplazamiento | Tamaño | Comportamiento | Edición |
| :--- | :--- | :--- | :--- |
| **1. Tarjeta fija en pie de Sidebar** (`SidebarAdSlot`) | `220×110 px` | Visible solo cuando la barra lateral está expandida. Tarjeta compacta con etiqueta clara `Patrocinado`. | `Standard` y `Lite` |
| **2. Banner inferior discreto en paneles secundarios** (`FooterAdSlot`) | `728×90 px` (adaptable) | Visible en secciones de configuración/utilidades (Bitrate, Overlays, Calendario, Diario). Nunca en el Chat en vivo. | `Standard` |
| **3. Tarjeta de Patrocinador en Pantalla de Descarga / Catálogo** | `320×100 px` | Integrada en el listado de temas de *Game Overlays*. | `Standard`, `Lite` y `Beta` |

---

### 3.4 Protección de Rendimiento y Modo Directo («Zero-FPS-Drop Ads»)

Para que la publicidad jamás degrade el rendimiento del juego ni moleste al streamer:
1. **Pausa automática en directo (`isLive === true`):** opción de congelar la rotación de anuncios (dejar una imagen estática o pausar refrescos) mientras el usuario está emitiendo en vivo.
2. **Desmontaje al minimizar:** si la ventana de Electron se minimiza (`document.hidden`), los slots publicitarios detienen cualquier timer de rotación y liberan memoria.
3. **Sin anuncios de vídeo con sonido:** prohibidos los formatos de vídeo autoplay o audio forzado.
4. **CSP segura en `packages/backend/src/index.ts`:** añadir únicamente los dominios exactos del proveedor elegido a `img-src`, `connect-src` y `script-src` (nunca comodines abiertos `*`).
5. **Cumplimiento legal (RGPD / Privacidad):**
   - Etiqueta visible «Anuncio» / «Patrocinado».
   - Sin seguimiento invasivo de datos personales (el modo contextual gaming/streaming funciona sin cookies de terceros).
   - Preparado para una futura clave de licencia **Supporter / Pro** que desactive los slots (`adFree: true`) sin cambiar el instalador.

---

### 3.5 Hoja de Ruta de Implementación (Por Fases)

- **Fase 1 — Definición de Ediciones ✅ COMPLETADA:**
  - Confirmada la lista exacta de módulos de **Versión Lite** (Gestor del Stream, Chat completo, todos los Game Overlays, Sorteos, Predicciones, Publicidad + Configuración).
  - Confirmado **EthicalAds** como proveedor publicitario principal (con respaldo ultraligero opcional) para Fase 4.
- **Fase 2 — Optimización Base de Recursos ✅ COMPLETADA:**
  - Implementado *Background Gaming Mode* en `StreamDashboard.tsx` (suspende los `<iframe>` de Twitch/YouTube Player al minimizar/ocultar la ventana).
  - Activado `backgroundThrottling: true` en ventanas secundarias y principal de Electron (manteniendo `false` en la ventana overlay transparente de chat).
  - Movido `prisma` CLI a `devDependencies` en `packages/desktop/package.json`.
  - Configurado `manualChunks` en `packages/frontend/vite.config.ts` (`vendor-react`, `vendor-motion`, `vendor-socket`, `vendor-recharts`, `vendor-pixi`) y carga diferida `lazy()` en `ChatPanel`.
  - Añadida caché TTL de 4s con deduplicación in-flight en `packages/backend/src/hud/index.ts` y escrituras asíncronas con debounce en `packages/backend/src/kpi/index.ts`.
- **Fase 3 — Sistema de Ediciones (`Standard` / `Lite` / `Beta`) *(Siguiente paso)*:**
  - Crear `packages/shared/src/editions.ts` con capacidades por edición.
  - Conectar flags en `backend/src/index.ts`, `frontend` (`Sidebar`, `MainContent`, `ObsPanel`) y `desktop/src/main.ts`.
  - Crear los 3 perfiles de `electron-builder` (`dist:standard`, `dist:lite`, `dist:beta`).
- **Fase 4 — Integración del Motor de Publicidad con EthicalAds:**
  - Crear componente `AdSlot.tsx` aislado con integración **EthicalAds** (script oficial `media.ethicalads.io`, modo imagen/texto ultraligero sin cookies, pausa automática al minimizar o en directo) + respaldo ligero y CSP segura en `packages/backend/src/index.ts`.

---

*Cuando me indiques qué módulos llevará exactamente la **Versión Lite** y qué enfoque publicitario prefieres priorizar, actualizamos este documento y pasamos a la implementación paso a paso.*

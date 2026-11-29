<div align="center">

<img src="packages/frontend/public/logo.svg" width="88" height="88" alt="StreamDaemon Logo">

# StreamDaemon

### Production-Grade, Local-First Broadcast Suite for Twitch & YouTube Live Creators

[![Version](https://img.shields.io/badge/Version-0.8.2-7c3aed?style=flat-square)](https://github.com/JuanEntrena18/StreamDaemon/releases)
[![Editions](https://img.shields.io/badge/Editions-Standard_%7C_Lite_%7C_Beta-06b6d4?style=flat-square)](versions.md)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-2563eb?style=flat-square)](LICENSE)
[![Platform: Windows](https://img.shields.io/badge/Platform-Windows_10%2F11-0078D4?style=flat-square&logo=windows&logoColor=white)](https://github.com/JuanEntrena18/StreamDaemon/releases)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Twitch API](https://img.shields.io/badge/Twitch-EventSub_%26_IRC-9146FF?style=flat-square&logo=twitch&logoColor=white)](https://dev.twitch.tv)
[![YouTube Live](https://img.shields.io/badge/YouTube_Live-Data_API_v3_%26_OAuth2-FF0033?style=flat-square&logo=youtube&logoColor=white)](https://developers.google.com/youtube/v3/live)

**StreamDaemon** is a self-contained, open-source broadcast production platform built for Windows streamers—now available in **3 tailored editions (`Standard`, `Lite`, and `Beta`)**. It combines **native Twitch + YouTube Live multistreaming**, **130+ real-time HTML5/WebGL overlays** (including the new modular **Sun City · Miami 80s / GTA VI Sunset** suite), **direct OBS WebSocket v5 automation**, **Fortnite Cartoon Vibe Daemons**, **microphone-synced Live Avatars**, **interactive 2D physics chat avatars**, **anti-bot security**, and **deep multistream analytics**—all running 100% locally on your machine with zero cloud subscriptions or recurring fees.

[**⬇ Download for Windows (.exe)**](https://github.com/JuanEntrena18/StreamDaemon/releases) · [**✨ Explore What's New in v0.8.2**](#-whats-new-in-v082) · [**📦 Editions (Standard / Lite / Beta)**](#-three-editions-standard-lite--beta) · [**🚀 Quick Start**](#-quick-start) · [**☕ Support Development**](https://buymeacoffee.com/jentrena)

</div>

---

## 📑 Table of Contents

- [Why StreamDaemon?](#-why-streamdaemon)
- [Three Editions: Standard, Lite & Beta](#-three-editions-standard-lite--beta)
- [What's New in v0.8.2](#-whats-new-in-v082)
- [Core Capabilities](#-core-capabilities)
- [Quick Start (Windows)](#-quick-start)
- [OBS Studio Integration & Overlay Catalog](#-obs-studio-integration--overlay-catalog)
- [System Architecture & Tech Stack](#️-system-architecture--tech-stack)
- [Keyboard Shortcuts](#️-keyboard-shortcuts)
- [Roadmap](#-roadmap)
- [Contributing & Community](#-contributing--community)
- [License](#-license)

---

## 💡 Why StreamDaemon?

Commercial streaming ecosystems frequently lock essential broadcast tools behind monthly paywalls, harvest channel telemetry in the cloud, or inject heavy browser scripts that degrade in-game frame rates.

**StreamDaemon** is engineered around three uncompromising principles:

1. **100% Local-First & Private:** Every Twitch & YouTube OAuth token / API Key (encrypted at rest via **AES-256-GCM**), SQLite database (WAL mode), custom asset, and computer-vision frame stays exclusively on your PC.
2. **Broadcast-Grade Performance:** Standalone overlays are crafted in hardware-accelerated vanilla HTML/CSS/JS and PixiJS 8 WebGL, ensuring rock-solid 60 FPS in OBS Browser Sources with minimal CPU/GPU overhead during demanding games.
3. **Unified Multistream Studio Workflow:** Replace half a dozen disconnected browser tabs and third-party bots with a single native Windows application that talks directly to **Twitch** (IRC + EventSub WebSocket), **YouTube Live** (Data API v3 + OAuth 2.0), and **OBS Studio**.

| Capability | **StreamDaemon** | StreamElements | Streamlabs | Meld Studio |
| :--- | :---: | :---: | :---: | :---: |
| **100% Free & Open Source (AGPLv3)** | ✅ | ❌ | ❌ | ❌ |
| **Local-First Execution (Zero Cloud Lock-In)** | ✅ | ❌ | ✅ | ✅ |
| **Native Windows Desktop App** | ✅ | ❌ | ✅ | ✅ |
| **Simultaneous Twitch + YouTube Live Multistreaming** | ✅ | ❌ | Paid | — |
| **80+ Ready-to-Air Horizontal & Vertical Overlays** | ✅ | — | — | — |
| **Gameplay-Reactive Vibe Daemons + Local CV** | ✅ | ❌ | ❌ | ❌ |
| **Built-In Live Avatar (Lip-Sync) & 2D Chat Avatars** | ✅ | ❌ | ❌ | ❌ |
| **Integrated Anti-Bot & Follow-Bot Shield** | ✅ | ❌ | ✅ | ❌ |
| **One-Click OBS WebSocket Scene Injection** | ✅ | ❌ | ❌ | — |

---

## 📦 Three Editions: Standard, Lite & Beta

StreamDaemon is now built from a single unified codebase into **three Windows editions**, allowing every creator to pick the exact footprint they need:

| Edition | Installer Artifact | Included Modules | Best For |
| :--- | :--- | :--- | :--- |
| **StreamDaemon Standard** | `StreamDaemon-Standard-Setup-0.8.2.exe` | Full 26-module broadcast suite (Twitch + YouTube + OBS + KPIs + Avatars + Vibe Daemons + Security) | Daily streamers who want the complete all-in-one production studio. |
| **StreamDaemon Lite** | `StreamDaemon-Lite-Setup-0.8.2.exe` | **Stream Manager**, **Full Unified Chat** (Twitch/YouTube, TTS, Cyan Chat, Transparent Window), **All Game Overlays** (130+ scenes & Drag & Drop), **Giveaways**, **Predictions**, **Ads**, and **Settings** *(excludes heavy WebGL/PixiJS, Recharts, Lip-Sync, and CV engines)* | Competitive gamers & low-RAM PCs seeking ultra-low CPU/RAM footprint without giving up chat or overlays. |
| **StreamDaemon Beta** | `StreamDaemon-Beta-Setup-0.8.2.exe` | Everything in `Standard` + experimental features & isolated `userData` profile (`com.streamdaemon.beta`) | Early adopters testing upcoming features alongside their stable install. |

---

## ✨ What's New in v0.8.2

Version **0.8.2** delivers a major leap in **performance optimization**, **multistream parity across Twitch & YouTube Live**, **modular overlays**, and **three dedicated editions**:

### ⚡ Performance & Resource Optimization Engine
- **Background Gaming Mode:** Automatically suspends embedded Twitch/YouTube Player `<iframe>` previews and throttles main dashboard rendering when minimized while gaming (saving **150–300 MB RAM** and up to **10% GPU**), while keeping transparent chat overlays and OBS Browser Sources running at 60 FPS.
- **9× Lighter Fortnite HUD Scanner (Vibe CV):** Live HUD capture downscaled from `1920×1080` to `640×360` with adaptive 4-second backoff when Fortnite is closed and anti-false-positive lobby/desktop guards.
- **Aggressive Code Splitting & Backend Deduplication:** Vendor chunk isolation (`vendor-react`, `vendor-motion`, `vendor-socket`, `vendor-recharts`, `vendor-pixi`) dropped the initial JS entry from **308 KB → 7 KB**, paired with a 4-second in-flight HUD cache and debounced async disk writes.

### 🌴 New Modular Game Overlay: **Sun City** (GTA VI / Miami 80s Sunset)
- **Editorial Vice Sunset Aesthetic:** Art Deco double-hairline frames, flamingo coral / golden amber / Ocean Drive turquoise palette, palm silhouettes, and a live **5-Star Hype Wanted Meter**.
- **Full Drag & Drop (`?edit=true` + `SDLayout`) & 6 Separable OBS Widgets (`?widget=...`):** Telemetry (`TW` + `YT`), Session & Hype Card, Dual-Platform Radio Chat, Recent Follower Postcard, Sunset Lower-Third Info Bar, and Widescreen Postcard Alerts.

### 📡 Broadcast Master Control Room (Stream Manager) & Multistream Analytics (KPIs)
- **Full Twitch + YouTube Live Parity in Stream Manager:** Live `Multistream | Twitch | YouTube` telemetry strip, **Dual 50/50 Split-Screen Video Monitor**, direct YouTube Live broadcast detection/linking, unified & per-platform metadata editor (Title, Game/YouTube Category, Privacy, Description, Tags), and persisted cross-platform Activity Feed with built-in event simulator.
- **Remodeled 8-Tab Analytics Suite (`Estadísticas`):** Low-quota YouTube Data API v3 channel & video analytics (views, likes, comments, engagement rate, historical channel views, YouTube Gaming global trends), real-time dual-platform audience graph (`TW` + `YT`), live Top Chatters leaderboard, interactive Post-Stream / Video Auditor, and Prime Time schedule intelligence.

### 🪂 Fortnite Cartoon Vibe Daemons & Customizable Hotkeys
- **Comic-Pop Fortnite UI & OBS Overlay:** Redesigned both the control panel and `vibe-daemon.html` in bold Fortnite cartoon style.
- **Interactive Global Hotkey Recorder & Conflict Detector:** Customize global hotkeys for Kills, Deaths, and Victories with instant Windows re-registration and automatic conflict warnings against reserved StreamDaemon shortcuts (`Ctrl+Shift+T`, `Ctrl+K`, `Ctrl+1..9`, Speedrun keys).
- **Fixed Streak & State Automation:** Kill streaks, victory streaks, TTS triggers, and exact trigger testing now fire reliably across Twitch and YouTube rooms.

---

### Previous Highlights (v0.7.0)

Version **0.7.0** introduces full **YouTube Live & Simultaneous Multistream integration**, **modular OBS Browser Source widgets**, and a comprehensive studio UI/UX architecture:

### 📺 Native YouTube Live & Multistream Engine
- **Three Broadcast Modes Out of the Box:** Run StreamDaemon exclusively with **Twitch**, exclusively with **YouTube Live**, or in **Simultaneous Multistream (Twitch + YouTube)** where both platforms feed a single unified dashboard and overlay ecosystem.
- **Dual Connection Modes in Setup Wizard & Settings:**
  - **⚡ Quick Connect (`API Key + @handle` / Channel ID):** Paste your `YouTube Data API v3 Key` and `@handle` (or `UC...` ID) on the initial Setup Wizard or Configuration screen to connect your YouTube channel in seconds without configuring OAuth redirects.
  - **🔐 Full Google OAuth 2.0 (`Client ID + Client Secret`):** Authenticate your channel with Google OAuth 2.0 (with automatic token refresh and `AES-256-GCM` local encryption) to unlock **bidirectional live chat** (send messages from the Dashboard to Twitch and YouTube simultaneously) and **live moderation**.
- **100% Overlay & Widget Compatibility via Event Normalization:** Adaptive `liveChatMessages.list` polling (respecting YouTube's dynamic `pollingIntervalMillis` quota control) normalizes all YouTube Live events onto StreamDaemon's real-time Socket.IO bus:
  - **Super Chats & Super Stickers** → Highlighted chat cards with official tier colors + `channel:cheer` alerts + Subathon time + Giveaway tickets.
  - **New Channel Members (`newSponsorEvent`)** → `channel:subscribe` alerts + Subathon time + Giveaway multiplier tickets.
  - **Member Milestones (`memberMilestoneChatEvent`)** → `channel:subscription-message` resub alerts.
  - **Gifted Memberships (`membershipGiftingEvent`)** → `channel:subgift` alerts + Subathon additions.
  - **New Channel Subscribers** → `channel:follow` alerts.
  - **Live Chat Commands (`!sorteo`, Custom Commands, KPIs)** → Viewers on both Twitch and YouTube can enter the same giveaway wheel, trigger custom commands, and spawn 2D physics chat avatars together.
- **Unified Multistream Chat & Aggregated HUD:** The virtualized `ChatPanel` displays `YT` (red) and `TW` (purple) platform badges alongside formatted **Super Chat** banners (`💸 20.00 €`), while the stream HUD combines live viewer counts, subscriber totals, and per-platform breakdowns (`platformBreakdown`).
- **Built-In YouTube Event Simulator:** Test **YouTube Chat Messages**, **New Subscribers**, **New Members**, **6-Month Milestones**, **5 Gifted Memberships**, and **Super Chats** directly from the Configuration panel before going live.

### 🧩 Modular OBS Browser Source Widgets (`?widget=...`)
- **Independent Draggable HUD Components:** Both the **Fortnite Tactical Overlay** (`fortnite.html`) and **Fortnite Gameplay Cartoon API HUD** (`fortnite_horizontal_hud_api.html`) now support rendering either as a full `1920×1080` scene or as **6 independent OBS Browser Sources** (`?widget=stats`, `uptime`, `chat`, `follower`, `infobar`, `alerts`).
- **One-Click Widget Drawer in Game Overlays:** Expand the **"🧩 Componentes Separados para OBS (6 Widgets)"** drawer on supported cards to copy individual widget URLs or inject each component into OBS Studio with its optimal width and height pre-configured.

### 🎨 Complete Studio UI/UX Redesign
- **Visual Universe Deck (`Game Overlays`):** Browse 12 distinct visual universes (*CyberPunk*, *Extraction*, *Fortnite*, *DJ Studio*, *RetroWave*, *Retro 8-bit*, *Tactical Sci-Fi*, *Retro Win95*, *WoW Horde*, *WoW Alliance*, *Subnautica 2*, and *General*) featuring bespoke vector emblems, live scene counters, and instant `16:9` / `9:16` format filtering.
- **Adaptive Dual Theme & HiDPI Scaling:** Seamlessly toggle between **Cyber Dark** and **Liquid Glass Light** modes, with built-in interface scaling (`Auto`, `100%`, `125%`, `150%`, `200%`) tailored for 2K and 4K production monitors.
- **Customizable Workspace Sidebar:** Pin favorite panels for instant access and export or import your sidebar layout across setups.

### ⚡ Vibe Daemons & Local Computer Vision (Beta)
- **Event-Driven Gameplay Reactions:** Configure automated rules (*Vibe Daemons*) that trigger custom overlay animations, WebM/image media, audio stingers, chat messages, or TTS announcements upon reaching kill streaks, victory streaks, or session milestones.
- **Zero-Risk Local Computer Vision for Fortnite:** Optional local screen/window analyzer (0.5–2 FPS ROI color telemetry) automatically detects low shield, low health, and storm phases to trigger live stream reactions without reading game memory or risking anti-cheat flags.
- **Global Desktop Hotkeys:** Trigger kills, deaths, victories, or custom events while your game is in fullscreen focus.

### 🎭 Live Stream Avatar (PNGTuber / WebGL Lip-Sync) & 2D Chat Avatars
- **Real-Time Microphone Lip-Sync:** Replace or complement your webcam with an animated avatar driven by real-time voice detection, adjustable mic sensitivity, movement smoothing, and noise gating. Choose from 5 built-in styles or upload custom `.zip` sprite packs.
- **PixiJS 8 + Matter.js Crowd Engine:** Active Twitch and YouTube chatters spawn on-screen 2D avatars with gravity, collisions, nametags, speech bubbles, and automatic reactions to subscriptions, Super Chats, Bits, and raids.

---

## 🧩 Core Capabilities

<table>
<tr>
<td width="50%" valign="top">

### 🎬 Overlays & OBS Automation
- **80+ Standalone Scenes & Widgets:** Starting Soon, Gameplay HUDs, Just Chatting, BRB, Ending screens, and full-screen Alerts—all compatible with Twitch, YouTube Live, and Multistreaming.
- **Dual-Format Ready:** Dedicated `1920×1080` (16:9) and `1080×1920` (9:16 Vertical) scenes for simultaneous Twitch, YouTube Live, TikTok, and Shorts broadcasts.
- **Direct OBS WebSocket v5 Sync:** Push any full scene or modular HUD widget directly into OBS Studio as a configured Browser Source with a single click (`Send to OBS`).
- **In-App Live Preview Modal:** Inspect any horizontal or vertical overlay with simulated **Demo Mode** (`?demo=true`) events and customizable preview backdrops (checkerboard, black, white, chroma green).

</td>
<td width="50%" valign="top">

### 💬 Multistream Chat, TTS & Engagement
- **Virtualized High-FPS Chat (`@tanstack/react-virtual`):** Handles massive message spikes from Twitch and YouTube at 60 FPS with `TW`/`YT` badges, Super Chat highlights, quick moderation actions, and transparent click-through desktop window support.
- **Dual TTS Engine:** Web Speech API and offline neural **Piper TTS** with voice selection, rate/volume controls, and bot/link filtering.
- **Custom Commands & Periodic Timers:** Dynamic variables (`{user}`, `{uptime}`, `{viewers}`, `{game}`, `{random}`), aliases, mod-only restrictions, and automated chat timers across platforms.
- **Giveaways, Predictions & Subathon:** Cross-platform `!sorteo` giveaways with subscriber/member ticket multipliers (`×2`, `×5`, `×10`), animated spin wheel, Twitch Predictions, and an extendable Subathon countdown timer.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Channel Analytics & Game Widgets
- **KPI & Stream Tracker Dashboards:** Analyze viewer trends, chat engagement rates, best streaming time slots, post-stream reports, and channel records across 7d, 30d, 90d, and all-time windows.
- **Affiliate & Partner Milestone Tracker:** Real-time progress bars toward channel growth milestones.
- **Live Fortnite Telemetry HUD:** Connects to `Fortnite-API.com` to display live K/D, wins, and match stats across Solo, Duo, Trio, and Squad modes.
- **Tournament Scoreboard & Bitrate Calculator:** 1v1 fighting-game health/round HUDs and an upload-aware OBS bitrate recommender.

</td>
<td width="50%" valign="top">

### 🛡️ Local Security & Anti-Bot Shield
- **Sery-Inspired Anti-Bot Engine:** Real-time heuristic detection of follow-bots, malicious shortened links, and chat spam patterns across Twitch and YouTube chat.
- **Account Age Gate & Auto-Ban:** Automatically block or flag suspicious accounts younger than your configured hour threshold, with one-click manual follower scanning and whitelisting.
- **Hardened Local Architecture:** Every frontend-to-backend request is authenticated via `x-local-api-token`, validated with strict **Zod** schemas, and protected by **AES-256-GCM** token encryption.

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Option 1: Windows Installer (Recommended for Streamers)

No coding or terminal setup required:

1. Download the Windows installer for your preferred edition from [**GitHub Releases**](https://github.com/JuanEntrena18/StreamDaemon/releases):
   - `StreamDaemon-Standard-Setup-0.8.2.exe` (Full Suite)
   - `StreamDaemon-Lite-Setup-0.8.2.exe` (Ultra-Lightweight Edition)
   - `StreamDaemon-Beta-Setup-0.8.2.exe` (Beta Channel)
2. Run the installer and launch **StreamDaemon**.
3. In the initial **Setup Wizard**, connect your **Twitch** account (via Device Code), your **YouTube Live** channel (via Quick API Key + `@handle` or Google OAuth 2.0), or **both** for simultaneous multistreaming.

---

### Option 2: Local Development Setup (Windows)

#### Prerequisites
- **OS:** Windows 10 or Windows 11 (64-bit)
- **Runtime:** [Node.js 20 LTS or newer](https://nodejs.org/)
- **Platform Credentials (Twitch, YouTube, or Both):**
  - **Twitch:** Client ID & Secret from the [Twitch Developer Console](https://dev.twitch.tv/console) (`http://localhost:3000/auth/callback`)
  - **YouTube Live:** A **YouTube Data API v3 Key** (or OAuth 2.0 Client ID & Secret with Redirect URI `http://localhost:3000/auth/youtube/callback`) from the [Google Cloud Console](https://console.cloud.google.com/). You can enter these directly inside the app's **Setup Wizard** or **Configuration** panel.

#### 1. Clone & Install Dependencies

```powershell
git clone https://github.com/JuanEntrena18/StreamDaemon.git
cd StreamDaemon
npm install
```

> *Note:* `npm install` automatically generates the local Prisma SQLite client via the `postinstall` hook.

#### 2. Configure Environment Variables

```powershell
Copy-Item packages/backend/.env.example packages/backend/.env
```

Open `packages/backend/.env` and populate your optional default credentials (`TWITCH_CLIENT_ID`, `TWITCH_CLIENT_SECRET`, `YOUTUBE_API_KEY`, `YOUTUBE_CLIENT_ID`, `YOUTUBE_CLIENT_SECRET`, and `TOKEN_ENCRYPTION_KEY`), or configure YouTube credentials directly from the UI at startup.

#### 3. Launch in Development Mode

```powershell
# Launch the full Windows Desktop App (Vite + Electron + Fastify Backend)
npm run dev:desktop

# Or launch in Web Dashboard mode (Fastify API on :3000 + Vite UI on :5173)
npm run dev
```

#### 4. Build Production Windows Installers (Standard, Lite & Beta)

```powershell
# Build & package Standard edition
npm run dist:standard

# Build & package Lite edition (ultra-low footprint)
npm run dist:lite

# Build & package Beta edition
npm run dist:beta
```

---

## 🎮 OBS Studio Integration & Overlay Catalog

All overlays are accessible directly from the **Game Overlays** panel inside StreamDaemon. You can either click **Send to OBS** (when connected via OBS WebSocket v5) or copy the URL into an OBS **Browser Source** (`1920×1080` for horizontal scenes, `1080×1920` for vertical scenes).

### Core Interactive Overlays

| Overlay Module | Default Browser Source URL |
| :--- | :--- |
| **Live Chat (Twitch + YouTube)** | `http://localhost:3000/overlay.html?mode=chat&channel=YOUR_CHANNEL` |
| **Animated Alerts (Twitch + YouTube)** | `http://localhost:3000/overlays/alerts.html?channel=YOUR_CHANNEL` |
| **Live Stream Avatar** | `http://localhost:3000/overlay.html?mode=stream-avatar&channel=YOUR_CHANNEL` |
| **2D Chat Avatars** | `http://localhost:3000/overlay.html?mode=avatars&channel=YOUR_CHANNEL` |
| **Subathon Timer** | `http://localhost:3000/overlays/subathon.html?channel=YOUR_CHANNEL` |
| **Giveaways & Wheel** | `http://localhost:3000/overlay.html?mode=giveaway&channel=YOUR_CHANNEL` |
| **Twitch Predictions** | `http://localhost:3000/overlay.html?mode=prediction&channel=YOUR_CHANNEL` |
| **Stream HUD** | `http://localhost:3000/overlay.html?mode=hud&channel=YOUR_CHANNEL` |
| **Countdown Timer** | `http://localhost:3000/overlay.html?mode=timer&channel=YOUR_CHANNEL` |
| **Tournament Scoreboard** | `http://localhost:3000/overlay.html?mode=scoreboard&channel=YOUR_CHANNEL` |
| **Speedrun Suite** | `http://localhost:3000/overlays/suite_de_overlays_speedrun.html?channel=YOUR_CHANNEL` |
| **Stream Calendar** | `http://localhost:3000/overlays/calendar.html?channel=YOUR_CHANNEL` |
| **Game Diary (HLTB)** | `http://localhost:3000/overlays/diary.html?channel=YOUR_CHANNEL` |
| **Sponsor / Ads Rotator** | `http://localhost:3000/overlays/ads.html?channel=YOUR_CHANNEL` |
| **Social Media Rotator** | `http://localhost:3000/overlay.html?mode=social&channel=YOUR_CHANNEL` |

### Visual Universe Suites (Horizontal `16:9` & Vertical `9:16`)

Each themed universe includes coordinated **Starting Soon**, **Gameplay HUD**, **Just Chatting**, **Be Right Back (BRB)**, **Stream Ending**, **Standalone Chat**, and **Alert** scenes:

- **🌴 Sun City · Miami 80s / Vice Sunset (Full & 6 Modular Widgets):** GTA VI-inspired tropical sunset Art Deco HUD with 5-star Hype meter, Twitch/YouTube Radio Chat, postcard alerts, Drag & Drop editor, and 6 separable OBS widgets (`?widget=stream-stats|career-stats|chat|recent-follow|info-bar|alerts`).
- **🌆 CyberPunk:** Glitch-framed neon overlays, AFK warning terminals, and vertical mobile scenes.
- **🎯 Extraction:** Tactical squad comms, raid timers, and extraction telemetry.
- **🔫 Fortnite (Full & 6 Modular Widgets):** Live Epic Games API stat HUDs, Victory Royale ending screens, cartoon/tactical layouts, and separable OBS widgets (`?widget=stats|uptime|chat|follower|infobar|alerts`).
- **🎧 DJ Studio:** Spinning vinyl equalizers, chroma-key camera frames, and club banners.
- **🌅 RetroWave:** Outrun 3D perspective grids, VHS highway screensavers, and synthwave neon frames.
- **🕹️ Retro 8-Bit:** CRT scanlines, NES-inspired RPG dialogue boxes, and bouncing pixel screensavers.
- **🪟 Retro Win95:** Authentic beveled 32-bit OS windows, system tray widgets, and classic error screensavers.
- **🛸 Tactical Sci-Fi:** Octagonal DRADIS radar sweeps and military comms telemetry.
- **🛡️ WoW Horde & 👑 WoW Alliance:** Faction crests, animated embers/stars, and bastion frames.
- **🌊 Subnautica 2:** Abyssal bioluminescent HUD with sonar sweep and particle effects.

> **💡 Pro Tip — Simulated Demo Mode:** Append `&demo=true` to any overlay URL to preview animated alerts, chat messages, and telemetry counters without going live.

---

## 🏗️ System Architecture & Tech Stack

StreamDaemon is organized as a strict TypeScript **npm workspaces** monorepo:

```text
StreamDaemon/
├── packages/
│   ├── shared/      # @streamdaemon/shared   — Zod schemas, TypeScript contracts, Socket.IO constants, LRU/TTL cache
│   ├── backend/     # @streamdaemon/backend  — Fastify v5 API, Twurple (Twitch), YouTube Live Engine (Data API v3 + OAuth2), Socket.IO Hub, OBS WS, Prisma
│   ├── frontend/    # @streamdaemon/frontend — React 18 Dashboard, PixiJS 8 + Matter.js engines, 80+ standalone HTML overlays
│   └── desktop/     # @streamdaemon/desktop  — Electron 33 Windows shell, transparent click-through windows, global hotkeys
└── scripts/         # Asset, spritesheet, and thumbnail generation utilities
```

| Layer | Technologies |
| :--- | :--- |
| **Frontend Dashboard** | React 18 · TypeScript · Vite 6 · Framer Motion · Recharts · `@tanstack/react-virtual` · CSS Modules |
| **2D & Avatar Engines** | PixiJS 8 (WebGL) · Matter.js (2D Physics) · Web Audio API Lip-Sync Detector |
| **Backend Server** | Node.js 20+ (ESM) · Fastify v5 · Socket.IO · `@twurple/*` · YouTube Data API v3 & Google OAuth 2.0 · `obs-websocket-js` · Pino Logger |
| **Persistence & Security** | SQLite (WAL Mode) · Prisma ORM · AES-256-GCM Token Encryption · Zod Validation |
| **Windows Desktop** | Electron 33 · `electron-store` · NSIS Windows Installer (`electron-builder`) |
| **Internationalization** | Full UI & overlay localization in **5 languages**: English, Español, Français, Deutsch, Italiano |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + K` | Open Global Command Palette |
| `Ctrl + 1` – `Ctrl + 9` | Switch between primary sidebar panels |
| `Ctrl + Shift + C` | Jump directly to Live Chat |
| `Escape` | Close active modal or preview window |
| `F12` | Toggle Developer Tools (Desktop App) |

---

## 🧭 Roadmap

| Initiative | Status |
| :--- | :---: |
| 📦 **v0.8.2 Three Editions (`Standard`, `Lite`, `Beta`) & Resource Optimization** | ✅ Completed |
| 🌴 **v0.8.2 Sun City (GTA VI / Miami 80s) Modular Overlay** | ✅ Completed |
| 📊 **v0.8.2 Full YouTube Parity in Stream Manager & 8-Tab Analytics Suite** | ✅ Completed |
| 📺 **v0.7 YouTube Live & Simultaneous Multistream Integration** | ✅ Completed |
| 🧩 **v0.7 Modular OBS Browser Source Widgets (`?widget=...`)** | ✅ Completed |
| 🎨 **v0.6 Studio UI/UX & Visual Universe Deck** | ✅ Completed |
| 🎭 **Live Stream Avatar (Lip-Sync) & 2D Physics Chat Avatars** | ✅ Completed |
| ⚡ **Vibe Daemons & Local Fortnite Computer Vision (Beta)** | ✅ Completed |
| 🏃 **Speedrun Suite, Game Diary (HLTB) & Stream Calendar** | ✅ Completed |
| 🎛️ **Elgato Stream Deck Plugin Integration** | 🗓️ Planned |
| 🤖 **Local LLM (Ollama) AI Chat Co-Pilot & Highlights** | 🗓️ Planned |
| 🎬 **Automated Vertical Clip Exporter for TikTok / Shorts** | 🗓️ Planned |

---

## 🤝 Contributing & Community

Contributions, bug reports, and new overlay themes are warmly welcomed!

1. **Fork** the repository on GitHub.
2. **Create a feature branch:** `git checkout -b feat/your-feature-name`
3. **Validate code quality:**
   ```powershell
   npm run lint
   npm run typecheck
   npm test -w packages/backend
   npm test -w packages/frontend
   ```
4. **Commit your changes** following Conventional Commits (`feat:`, `fix:`, `docs:`).
5. **Open a Pull Request** detailing your improvements.

Found a bug or have a feature request? [**Open an Issue on GitHub**](https://github.com/JuanEntrena18/StreamDaemon/issues).

---

## 📈 Star History

<div align="center">
<a href="https://www.star-history.com/?repos=JuanEntrena18%2FStreamDaemon&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=JuanEntrena18/StreamDaemon&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=JuanEntrena18/StreamDaemon&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=JuanEntrena18/StreamDaemon&type=date&legend=top-left" />
 </picture>
</a>
</div>

---

## 📄 License

Distributed under the **GNU Affero General Public License v3.0 (AGPLv3)**. See [`LICENSE`](LICENSE) for full terms. Commercial licensing inquiries are welcome.

<div align="center">

**☕ Enjoying StreamDaemon?** Support independent open-source development on [**Buy Me a Coffee**](https://buymeacoffee.com/jentrena)

*Forged with 💜 by **Cyber Haute Couture** for the global streaming community.*

</div>

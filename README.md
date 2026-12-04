<div align="center">

# Leang-Talk

### Real-time avatar video chat by Nol Chhonleang

**GitHub profile:** [@nolchhonleang](https://github.com/nolchhonleang)  
**Repository:** [nolchhonleang/Leang-Talk](https://github.com/nolchhonleang/Leang-Talk)

[![Profile](https://img.shields.io/badge/GitHub-@nolchhonleang-181717?style=for-the-badge&logo=github)](https://github.com/nolchhonleang)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-leang--talk.onrender.com-0ea5e9?style=for-the-badge&logo=render&logoColor=white)](https://leang-talk.onrender.com)
[![Repo](https://img.shields.io/badge/Repo-nolchhonleang%2FLeang--Talk-181717?style=for-the-badge&logo=github)](https://github.com/nolchhonleang/Leang-Talk)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![Author](https://img.shields.io/badge/Author-Nol%20Chhonleang-0284c7?style=for-the-badge)](https://github.com/nolchhonleang)
[![Version](https://img.shields.io/badge/Version-1.0.0-green?style=for-the-badge)](https://github.com/nolchhonleang/Leang-Talk/releases)

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![WebRTC](https://img.shields.io/badge/WebRTC-Ready-333?logo=webrtc&logoColor=white)](https://webrtc.org)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-Face%20Tracking-0097A7)](https://developers.google.com/mediapipe)
[![Capacitor](https://img.shields.io/badge/Capacitor-Android-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com)

[Live Demo](https://leang-talk.onrender.com) · [Report Bug](https://github.com/nolchhonleang/Leang-Talk/issues) · [Request Feature](https://github.com/nolchhonleang/Leang-Talk/issues)

</div>

---

## Tags

`Nol Chhonleang` · `nolchhonleang` · `@nolchhonleang` · `nol-chhonleang` · `Leang-Talk` · `leang-talk` · `WebRTC` · `video-chat` · `avatar` · `face-tracking` · `MediaPipe` · `React` · `TypeScript` · `Vite` · `Capacitor` · `Android` · `WebSocket` · `open-source`

Topics on GitHub:  
[`nol-chhonleang`](https://github.com/topics/nol-chhonleang) · [`leang-talk`](https://github.com/topics/leang-talk) · [`webrtc`](https://github.com/topics/webrtc) · [`video-chat`](https://github.com/topics/video-chat) · [`face-tracking`](https://github.com/topics/face-tracking) · [`mediapipe`](https://github.com/topics/mediapipe) · [`react`](https://github.com/topics/react) · [`typescript`](https://github.com/topics/typescript)

---

## Overview

**Leang-Talk** is a browser-based video meeting app with face-tracked animal avatars, created by **Nol Chhonleang**. Create a room, share a link, and join from any modern device — no install required for the web app.

| | |
|---|---|
| **Author** | [Nol Chhonleang](https://github.com/nolchhonleang) (`@nolchhonleang`) |
| **Project** | [Leang-Talk](https://github.com/nolchhonleang/Leang-Talk) |
| **Live** | [leang-talk.onrender.com](https://leang-talk.onrender.com) |
| **License** | [MIT](LICENSE) |
| **Stack** | React 19 · TypeScript · Vite · WebRTC · MediaPipe · Capacitor |

---

## Screenshots

<p align="center">
  <img src="docs/screenshots/welcome.png" alt="Leang-Talk welcome screen by Nol Chhonleang" width="100%" />
  <br />
  <em>Welcome — choose from 23 animals, customize, and start a meeting</em>
</p>

<p align="center">
  <img src="docs/screenshots/video-room.png" alt="Leang-Talk video room light mode" width="100%" />
  <br />
  <em>Video room — face-tracked avatar, invite link, chat, and reactions</em>
</p>

<p align="center">
  <img src="docs/screenshots/welcome-dark.png" alt="Leang-Talk welcome dark mode" width="48%" />
  &nbsp;
  <img src="docs/screenshots/video-room-dark.png" alt="Leang-Talk video room dark mode" width="48%" />
  <br />
  <em>Dark mode — welcome and in-call views</em>
</p>

---

## Features

- **Multi-user rooms** — WebRTC peer connections with shareable invite links (`#room-id`)
- **23 animal avatars** — colors, accessories, and live face tracking
- **Face tracking** — MediaPipe landmarks for gaze, blink, and expression
- **In-call tools** — chat, emoji reactions, screen sharing
- **Themes** — light and dark mode
- **Responsive UI** — desktop, tablet, and mobile browsers
- **Android app** — Capacitor project in `mobile/` (optional)

---

## Tech stack

| Layer | Technologies |
|-------|----------------|
| Frontend | React 19, TypeScript, Vite, Framer Motion, Tailwind CSS |
| Realtime | WebRTC, WebSocket (`ws`), Express |
| Face tracking | MediaPipe Tasks Vision |
| State | Zustand |
| Mobile | Capacitor 8 (Android) |
| Deploy | Render (`render.yaml`) |

---

## Getting started

### Requirements

- Node.js **18+**
- npm
- A browser with camera / microphone and WebRTC support

### Install & run (development)

```bash
git clone https://github.com/nolchhonleang/Leang-Talk.git
cd Leang-Talk
npm install
npm run dev
```

Then open **[http://localhost:5173](http://localhost:5173)**.

| Process | Port |
|---------|------|
| Vite (UI) | `5173` |
| Signaling server | `3001` |

### Production locally

```bash
npm run build
npm start
```

Open **[http://localhost:3001](http://localhost:3001)**.

---

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite + WebSocket signaling |
| `npm run build` | Build the web app to `dist/` |
| `npm start` | Serve production build + signaling |
| `npm run typecheck` | Run TypeScript checks |
| `npm run mobile:sync` | Build and sync into the Android project |
| `npm run mobile:open` | Open the project in Android Studio |

---

## Deployment

This repo includes [`render.yaml`](render.yaml) for [Render](https://render.com).

| Setting | Value |
|---------|--------|
| Build | `npm install && npm run build` |
| Start | `npm start` |
| Health check | `/health` |

Optional environment variables (see [`.env.example`](.env.example)):

| Variable | Description |
|----------|-------------|
| `VITE_ICE_SERVERS` | Custom STUN/TURN servers (JSON) |
| `VITE_SIGNALING_HOST` | Signaling host for the Android app |

---

## Android

```bash
npm run mobile:sync
npm run mobile:open
```

- **App name:** Leang-Talk  
- **Package:** `com.leangtalk.app`  
- **Guide:** [mobile/README.md](mobile/README.md)

---

## Project structure

```text
Leang-Talk/
├── components/           # WelcomeScreen, VideoRoom
├── hooks/                # WebRTC, signaling, face landmarker
├── utils/                # Avatars, ICE, invite links, rendering
├── store/                # Zustand store
├── docs/screenshots/     # README screenshots
├── mobile/               # Capacitor Android app + assets
├── public/               # og-cover, robots.txt
├── server.js             # Express static host + WebSocket signaling
├── App.tsx
└── capacitor.config.ts
```

---

## Architecture

1. Clients join a room through the WebSocket signaling server (`server.js`).
2. Peers exchange SDP offers/answers and ICE candidates.
3. Media streams connect peer-to-peer with WebRTC (STUN + TURN fallback).
4. The local camera feeds MediaPipe landmarks that drive the avatar canvas.

---

## Author

<div align="center">

### Nol Chhonleang

Software developer · Creator of **Leang-Talk**  
GitHub: **[@nolchhonleang](https://github.com/nolchhonleang)**

[![GitHub](https://img.shields.io/badge/GitHub-@nolchhonleang-181717?style=for-the-badge&logo=github)](https://github.com/nolchhonleang)
[![Leang-Talk](https://img.shields.io/badge/Project-Leang--Talk-0ea5e9?style=for-the-badge)](https://github.com/nolchhonleang/Leang-Talk)
[![Demo](https://img.shields.io/badge/Demo-Online-22c55e?style=for-the-badge)](https://leang-talk.onrender.com)

Search tags: **Nol Chhonleang** · **@nolchhonleang** · **nolchhonleang** · **Leang-Talk**

If this project helps you, star the repository — it helps others discover **Nol Chhonleang** (@nolchhonleang) and Leang-Talk.

</div>

---

## License

This project is licensed under the **MIT License**.

Copyright © 2026 [Nol Chhonleang](https://github.com/nolchhonleang)

See [LICENSE](LICENSE) for full terms.

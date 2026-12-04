<div align="center">

# Leang-Talk

**Real-time avatar video chat**

Built by [**Nol Chhonleang**](https://github.com/nolchhonleang) · [@nolchhonleang](https://github.com/nolchhonleang)

<br />

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-22c55e?style=flat-square)](https://leang-talk.onrender.com)
[![GitHub](https://img.shields.io/badge/GitHub-nolchhonleang%2FLeang--Talk-181717?style=flat-square&logo=github)](https://github.com/nolchhonleang/Leang-Talk)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-0ea5e9?style=flat-square)](https://github.com/nolchhonleang/Leang-Talk/releases/tag/v1.0.0)

<br />

[Try the live app](https://leang-talk.onrender.com) · [View source](https://github.com/nolchhonleang/Leang-Talk) · [Open issues](https://github.com/nolchhonleang/Leang-Talk/issues)

</div>

---

## About

**Leang-Talk** is a browser-based meeting app where your face drives a custom animal avatar in real time. Create a room, share a link, and join from any modern device — no install needed for the web version.

| | |
| :--- | :--- |
| **Author** | [Nol Chhonleang](https://github.com/nolchhonleang) (`@nolchhonleang`) |
| **Live demo** | [https://leang-talk.onrender.com](https://leang-talk.onrender.com) |
| **Repository** | [github.com/nolchhonleang/Leang-Talk](https://github.com/nolchhonleang/Leang-Talk) |
| **License** | [MIT](LICENSE) |

---

## Preview

<p align="center">
  <img src="docs/screenshots/welcome.png" alt="Leang-Talk welcome screen — avatar picker by Nol Chhonleang" width="900" />
</p>

<p align="center"><sub>Welcome screen — pick an avatar, set your name, start or join a meeting</sub></p>

<p align="center">
  <img src="docs/screenshots/video-room.png" alt="Leang-Talk video room with face-tracked avatar" width="900" />
</p>

<p align="center"><sub>Video room — face-tracked avatar, invite link, chat, reactions, and controls</sub></p>

<p align="center">
  <img src="docs/screenshots/welcome-dark.png" alt="Leang-Talk dark mode welcome" width="430" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/video-room-dark.png" alt="Leang-Talk dark mode video room" width="430" />
</p>

<p align="center"><sub>Dark mode — welcome and in-call</sub></p>

---

## Features

- Multi-user **WebRTC** rooms with shareable invite links (`#room-id`)
- **23 animal avatars** with colors and accessories
- **MediaPipe** face tracking (gaze, blink, expression)
- In-call **chat**, emoji reactions, and screen sharing
- Light / dark theme
- Responsive layout for desktop and mobile
- Optional **Android** app via Capacitor (`mobile/`)

---

## Tech stack

| Area | Tools |
| :--- | :--- |
| UI | React 19, TypeScript, Vite, Framer Motion, Tailwind CSS |
| Realtime | WebRTC, WebSocket (`ws`), Express |
| Face tracking | MediaPipe Tasks Vision |
| State | Zustand |
| Mobile | Capacitor 8 (Android) |
| Hosting | Render (`render.yaml`) |

---

## Quick start

**Requirements:** Node.js 18+, npm, and a browser with camera / mic + WebRTC.

```bash
git clone https://github.com/nolchhonleang/Leang-Talk.git
cd Leang-Talk
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

| Service | Port |
| :--- | ---: |
| Vite frontend | `5173` |
| Signaling server | `3001` |

### Production build

```bash
npm run build
npm start
```

Then open [http://localhost:3001](http://localhost:3001).

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Development (Vite + WebSocket) |
| `npm run build` | Production build → `dist/` |
| `npm start` | Serve build + signaling |
| `npm run typecheck` | TypeScript check |
| `npm run mobile:sync` | Build & sync Android project |
| `npm run mobile:open` | Open in Android Studio |

---

## Deploy

Ready for [Render](https://render.com) via [`render.yaml`](render.yaml):

| Setting | Value |
| :--- | :--- |
| Build | `npm install && npm run build` |
| Start | `npm start` |
| Health | `/health` |

Optional env vars — see [`.env.example`](.env.example):

| Variable | Purpose |
| :--- | :--- |
| `VITE_ICE_SERVERS` | Custom STUN / TURN JSON |
| `VITE_SIGNALING_HOST` | Signaling host for Android |

---

## Android

```bash
npm run mobile:sync
npm run mobile:open
```

App name **Leang-Talk** · package `com.leangtalk.app` · see [mobile/README.md](mobile/README.md).

---

## Project structure

```text
Leang-Talk/
├── components/         # WelcomeScreen, VideoRoom
├── hooks/              # WebRTC, signaling, face landmarker
├── utils/              # Avatars, ICE, invite links, rendering
├── store/              # Zustand store
├── docs/screenshots/   # README previews
├── mobile/             # Capacitor Android app
├── public/             # Static assets
├── server.js           # Express + WebSocket signaling
└── App.tsx
```

---

## How it works

1. Clients join a room through the WebSocket signaling server.
2. Peers exchange SDP offers / answers and ICE candidates.
3. Media connects peer-to-peer with WebRTC (STUN + TURN fallback).
4. The camera feeds MediaPipe landmarks that animate the avatar.

---

## Topics

`Nol Chhonleang` · `nolchhonleang` · `Leang-Talk` · `webrtc` · `video-chat` · `avatar` · `face-tracking` · `mediapipe` · `react` · `typescript` · `vite` · `capacitor` · `android`

---

<div align="center">

## Author

### Nol Chhonleang

Creator of **Leang-Talk**

[![GitHub](https://img.shields.io/badge/@nolchhonleang-181717?style=for-the-badge&logo=github)](https://github.com/nolchhonleang)
[![Demo](https://img.shields.io/badge/Live%20Demo-0ea5e9?style=for-the-badge)](https://leang-talk.onrender.com)

[github.com/nolchhonleang](https://github.com/nolchhonleang) · [leang-talk.onrender.com](https://leang-talk.onrender.com)

<br />

If this project is useful, please ⭐ the repo — it helps others find **Nol Chhonleang** and Leang-Talk.

</div>

---

## License

MIT © [Nol Chhonleang](https://github.com/nolchhonleang) — see [LICENSE](LICENSE).

# Leang-Talk

**Avatar video chat by [Nol Chhonleang](https://github.com/nolchhonleang)**

Real-time meetings with face-tracked animal avatars, WebRTC peer connections, invite links, chat, reactions, and screen sharing.

[![Live Demo](https://img.shields.io/badge/demo-leang--talk.onrender.com-0ea5e9?style=for-the-badge)](https://leang-talk.onrender.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![Author](https://img.shields.io/badge/author-Nol%20Chhonleang-0284c7?style=for-the-badge)](https://github.com/nolchhonleang)

**Live app:** [https://leang-talk.onrender.com](https://leang-talk.onrender.com)  
**Repository:** [github.com/nolchhonleang/Leang-Talk](https://github.com/nolchhonleang/Leang-Talk)

---

## Screenshots

### Welcome — pick an avatar and start a meeting

![Leang-Talk welcome screen by Nol Chhonleang](docs/screenshots/welcome.png)

### Video room — face-tracked avatar in a live call

![Leang-Talk video room light mode](docs/screenshots/video-room.png)

### Dark mode

![Leang-Talk welcome screen dark mode](docs/screenshots/welcome-dark.png)

![Leang-Talk video room dark mode](docs/screenshots/video-room-dark.png)

---

## Features

- Multi-user WebRTC video rooms with shareable invite links (`#room-id`)
- 23 animal avatars with colors and accessories
- MediaPipe face tracking (gaze, blink, expression)
- In-call chat, emoji reactions, and screen sharing
- Light / dark theme
- Responsive web UI
- Optional Android app via Capacitor (`mobile/`)

---

## Quick start

```bash
git clone https://github.com/nolchhonleang/Leang-Talk.git
cd Leang-Talk
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

| Service | URL |
|---------|-----|
| Vite frontend | http://localhost:5173 |
| Signaling server | http://localhost:3001 |

### Production locally

```bash
npm run build
npm start
```

Then open [http://localhost:3001](http://localhost:3001).

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Vite + WebSocket signaling (development) |
| `npm run build` | Production build → `dist/` |
| `npm start` | Serve `dist/` + WebSocket on port 3001 |
| `npm run typecheck` | TypeScript check |
| `npm run mobile:sync` | Build web app and sync into Android |
| `npm run mobile:open` | Open Android Studio |

---

## Deploy

`render.yaml` is included for [Render](https://render.com).

- **Build:** `npm install && npm run build`
- **Start:** `npm start`
- **Health check:** `/health`

Optional environment variables (see `.env.example`):

| Variable | Purpose |
|----------|---------|
| `VITE_ICE_SERVERS` | Custom STUN/TURN JSON |
| `VITE_SIGNALING_HOST` | Signaling host for the Android app |

---

## Android

```bash
npm run mobile:sync
npm run mobile:open
```

App name: **Leang-Talk** · Package: `com.leangtalk.app`  
More detail: [mobile/README.md](mobile/README.md)

---

## Project structure

```
Leang-Talk/
├── components/          # WelcomeScreen, VideoRoom
├── hooks/               # WebRTC, signaling, face landmarker
├── utils/               # Avatars, ICE, meeting links, rendering
├── store/               # Zustand state
├── docs/screenshots/    # README screenshots
├── mobile/              # Capacitor Android app
├── public/              # Static assets (og-cover, robots.txt)
├── server.js            # Express + WebSocket signaling
└── App.tsx
```

---

## How it works

1. Clients join a room over WebSocket (`server.js`).
2. Peers exchange offers, answers, and ICE candidates.
3. Media connects peer-to-peer with WebRTC (STUN + TURN fallback).
4. Local camera frames drive MediaPipe landmarks that animate the avatar.

---

## Author

**Nol Chhonleang**

- GitHub: [nolchhonleang](https://github.com/nolchhonleang)
- Project: [Leang-Talk](https://github.com/nolchhonleang/Leang-Talk)
- Demo: [leang-talk.onrender.com](https://leang-talk.onrender.com)

If you find this useful, star the repo — it helps others discover **Nol Chhonleang** and Leang-Talk.

---

## License

MIT © [Nol Chhonleang](https://github.com/nolchhonleang) — see [LICENSE](LICENSE).

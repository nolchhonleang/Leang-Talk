# Leang-Talk Android

Capacitor wrapper around the Leang Talk web app.

## Requirements

- Node.js 18+
- Android Studio with SDK Platform tools
- JDK 17+

## Build and run

From the repository root:

```bash
npm install
npm run mobile:sync
npm run mobile:open
```

In Android Studio, run on an emulator or USB device.

```bash
npm run mobile:run
```

## Signaling

The APK bundles the UI. WebRTC signaling defaults to:

`wss://leang-talk.onrender.com`

Override for local testing (use your PC LAN IP while `node server.js` is running):

```env
VITE_SIGNALING_HOST=192.168.1.10:3001
```

Then run `npm run mobile:sync` and rebuild.

## Icons

Source artwork: `mobile/assets/icon.png` (chat-bubble logo matching the website).

```bash
npm run mobile:assets
```

## Layout

| Path | Purpose |
|------|---------|
| `mobile/assets/` | Icon and splash sources |
| `mobile/android/` | Native Android Gradle project |
| `capacitor.config.ts` | App id (`com.leangtalk.app`) and Capacitor settings |

import { Capacitor } from '@capacitor/core';

const DEFAULT_SIGNALING_HOST = 'leang-talk.onrender.com';

function normalizeHost(raw: string): string {
  return raw.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

/** WebSocket URL for the signaling server (deployed host on native, port 3001 in local dev). */
export function getSignalingUrl(): string {
  if (Capacitor.isNativePlatform()) {
    const host = normalizeHost(
      (import.meta.env.VITE_SIGNALING_HOST as string | undefined) || DEFAULT_SIGNALING_HOST,
    );
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
    const protocol = isLocal ? 'ws:' : 'wss:';
    return `${protocol}//${host}`;
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const isLocal =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  if (import.meta.env.DEV && isLocal) {
    return `${protocol}//${window.location.hostname}:3001`;
  }

  return `${protocol}//${window.location.host}`;
}

/** Public web origin for invite links (native app uses deployed site). */
export function getAppOrigin(): string {
  if (Capacitor.isNativePlatform()) {
    const host = normalizeHost(
      (import.meta.env.VITE_SIGNALING_HOST as string | undefined) || DEFAULT_SIGNALING_HOST,
    );
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
    return `${isLocal ? 'http' : 'https'}://${host}`;
  }
  return window.location.origin;
}

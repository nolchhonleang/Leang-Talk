/** ICE servers for WebRTC — STUN + TURN so calls work across networks when deployed. */
export function getRtcConfiguration(): RTCConfiguration {
  const stun: RTCIceServer[] = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
  ];

  const turn: RTCIceServer[] = [
    {
      urls: [
        'turn:openrelay.metered.ca:80',
        'turn:openrelay.metered.ca:443',
        'turn:openrelay.metered.ca:443?transport=tcp',
      ],
      username: 'openrelayproject',
      credential: 'openrelayproject',
    },
  ];

  const custom = parseEnvIceServers();
  const iceServers = custom ?? [...stun, ...turn];

  return {
    iceServers,
    iceCandidatePoolSize: 10,
    bundlePolicy: 'max-bundle',
  };
}

function parseEnvIceServers(): RTCIceServer[] | null {
  const raw = import.meta.env.VITE_ICE_SERVERS;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as RTCIceServer[];
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    console.warn('Invalid VITE_ICE_SERVERS — using defaults');
    return null;
  }
}

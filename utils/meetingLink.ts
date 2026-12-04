import { getAppOrigin } from './signalingUrl';

export function getMeetingLink(roomId: string): string {
  const base = getAppOrigin().replace(/\/$/, '') + '/';
  return `${base}#${encodeURIComponent(roomId)}`;
}

export async function copyMeetingLink(roomId: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(getMeetingLink(roomId));
    return true;
  } catch {
    return false;
  }
}

export async function shareMeetingLink(
  roomId: string,
  displayName?: string
): Promise<'shared' | 'copied' | 'failed'> {
  const url = getMeetingLink(roomId);
  const title = 'Join my Leang-Talk meeting';
  const text = displayName
    ? `${displayName} invited you to room "${roomId}"`
    : `Join room "${roomId}" on Leang-Talk`;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (err) {
      if ((err as Error).name === 'AbortError') return 'failed';
    }
  }

  return (await copyMeetingLink(roomId)) ? 'copied' : 'failed';
}

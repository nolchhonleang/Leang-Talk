import type { FaceLandmarker } from '@mediapipe/tasks-vision';
import { AvatarConfig } from '../types';
import { drawAvatar, drawStaticAvatar } from './avatarRenderer';

export interface RenderAvatarFrameOptions {
  /** Draw a soft live-camera preview behind the avatar */
  showCameraBackground?: boolean;
}

/**
 * Renders one avatar frame from a live video element onto a canvas.
 * Returns true when a face was detected and the avatar is tracking.
 */
export function renderAvatarFrame(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  landmarker: FaceLandmarker | null,
  config: AvatarConfig,
  width: number,
  height: number,
  timestampMs: number,
  options: RenderAvatarFrameOptions = {}
): boolean {
  if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    return false;
  }

  if (options.showCameraBackground) {
    ctx.save();
    ctx.filter = 'blur(6px) brightness(0.85)';
    ctx.drawImage(video, 0, 0, width, height);
    ctx.restore();
  }

  if (!landmarker) {
    drawStaticAvatar(ctx, config, width, height);
    return false;
  }

  try {
    const result = landmarker.detectForVideo(video, timestampMs);

    if (result.faceLandmarks.length > 0) {
      drawAvatar(
        ctx,
        result.faceLandmarks[0],
        result.faceBlendshapes,
        config,
        width,
        height
      );
      return true;
    }
  } catch (e) {
    console.warn('Face detection frame error:', e);
  }

  if (!options.showCameraBackground) {
    drawStaticAvatar(ctx, config, width, height);
  } else {
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, 0, width, height);
    drawStaticAvatar(ctx, config, width, height);
  }

  return false;
}

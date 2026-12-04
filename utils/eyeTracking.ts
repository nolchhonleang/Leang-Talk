/** MediaPipe face mesh indices for eye gaze */
const LEFT_IRIS = 468;
const RIGHT_IRIS = 473;
const LEFT_EYE = { outer: 33, inner: 133, top: 159, bottom: 145 };
const RIGHT_EYE = { outer: 263, inner: 362, top: 386, bottom: 374 };

export interface Point2D {
  x: number;
  y: number;
}

export interface EyeGaze {
  /** Pupil offset in eye-radius units (smoothed) */
  offsetX: number;
  offsetY: number;
  blink: number;
  squint: number;
  wide: number;
}

type Landmark = { x: number; y: number; z?: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const getScore = (blendshapes: unknown, name: string): number => {
  const bs = blendshapes as { categories?: { categoryName: string; score: number }[] }[] | undefined;
  if (!bs?.[0]?.categories) return 0;
  const cat = bs[0].categories.find((c) => c.categoryName === name);
  return cat?.score ?? 0;
};

const lmPx = (lm: Landmark, w: number, h: number): Point2D => ({
  x: lm.x * w,
  y: lm.y * h,
});

const eyeCenterPx = (landmarks: Landmark[], eye: typeof LEFT_EYE, w: number, h: number): Point2D => {
  const pts = [eye.outer, eye.inner, eye.top, eye.bottom].map((i) => lmPx(landmarks[i], w, h));
  return {
    x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
    y: pts.reduce((s, p) => s + p.y, 0) / pts.length,
  };
};

const eyeSpanPx = (landmarks: Landmark[], eye: typeof LEFT_EYE, w: number, h: number): number => {
  const a = lmPx(landmarks[eye.outer], w, h);
  const b = lmPx(landmarks[eye.inner], w, h);
  const top = lmPx(landmarks[eye.top], w, h);
  const bottom = lmPx(landmarks[eye.bottom], w, h);
  const horiz = Math.hypot(a.x - b.x, a.y - b.y);
  const vert = Math.hypot(top.x - bottom.x, top.y - bottom.y);
  return Math.max(horiz, vert, 1);
};

/** Gaze from iris position relative to eye socket (normalized -1..1) */
function gazeFromIris(
  landmarks: Landmark[],
  irisIdx: number,
  eye: typeof LEFT_EYE,
  w: number,
  h: number
): Point2D {
  const center = eyeCenterPx(landmarks, eye, w, h);
  const iris = lmPx(landmarks[irisIdx], w, h);
  const span = eyeSpanPx(landmarks, eye, w, h);
  const gain = 2.8;
  return {
    x: ((iris.x - center.x) / span) * gain,
    y: ((iris.y - center.y) / span) * gain,
  };
}

/** Gaze from ARKit-style eye look blendshapes */
function gazeFromBlendshapes(blendshapes: unknown, side: 'left' | 'right'): Point2D {
  const L = side === 'left';
  const lookIn = getScore(blendshapes, L ? 'eyeLookInLeft' : 'eyeLookInRight');
  const lookOut = getScore(blendshapes, L ? 'eyeLookOutLeft' : 'eyeLookOutRight');
  const lookUp = getScore(blendshapes, L ? 'eyeLookUpLeft' : 'eyeLookUpRight');
  const lookDown = getScore(blendshapes, L ? 'eyeLookDownLeft' : 'eyeLookDownRight');
  return {
    x: (lookIn - lookOut) * 1.4,
    y: (lookDown - lookUp) * 1.4,
  };
}

function clampGaze(x: number, y: number, max = 0.55): Point2D {
  const len = Math.hypot(x, y);
  if (len <= max) return { x, y };
  const s = max / len;
  return { x: x * s, y: y * s };
}

let smoothLeft: Point2D = { x: 0, y: 0 };
let smoothRight: Point2D = { x: 0, y: 0 };
let smoothSquintL = 0;
let smoothSquintR = 0;
let smoothWideL = 0;
let smoothWideR = 0;

export function computeEyeGaze(
  landmarks: Landmark[],
  blendshapes: unknown,
  canvasW: number,
  canvasH: number
): { left: EyeGaze; right: EyeGaze } {
  const irisL = gazeFromIris(landmarks, LEFT_IRIS, LEFT_EYE, canvasW, canvasH);
  const irisR = gazeFromIris(landmarks, RIGHT_IRIS, RIGHT_EYE, canvasW, canvasH);
  const blendL = gazeFromBlendshapes(blendshapes, 'left');
  const blendR = gazeFromBlendshapes(blendshapes, 'right');

  const rawL = clampGaze(irisL.x * 0.75 + blendL.x * 0.25, irisL.y * 0.75 + blendL.y * 0.25);
  const rawR = clampGaze(irisR.x * 0.75 + blendR.x * 0.25, irisR.y * 0.75 + blendR.y * 0.25);

  const gazeSmooth = 0.45;
  smoothLeft = {
    x: lerp(smoothLeft.x, rawL.x, gazeSmooth),
    y: lerp(smoothLeft.y, rawL.y, gazeSmooth),
  };
  smoothRight = {
    x: lerp(smoothRight.x, rawR.x, gazeSmooth),
    y: lerp(smoothRight.y, rawR.y, gazeSmooth),
  };

  const targetSquintL = getScore(blendshapes, 'eyeSquintLeft');
  const targetSquintR = getScore(blendshapes, 'eyeSquintRight');
  const targetWideL = getScore(blendshapes, 'eyeWideLeft');
  const targetWideR = getScore(blendshapes, 'eyeWideRight');

  smoothSquintL = lerp(smoothSquintL, targetSquintL, 0.35);
  smoothSquintR = lerp(smoothSquintR, targetSquintR, 0.35);
  smoothWideL = lerp(smoothWideL, targetWideL, 0.35);
  smoothWideR = lerp(smoothWideR, targetWideR, 0.35);

  return {
    left: {
      offsetX: smoothLeft.x,
      offsetY: smoothLeft.y,
      blink: getScore(blendshapes, 'eyeBlinkLeft'),
      squint: smoothSquintL,
      wide: smoothWideL,
    },
    right: {
      offsetX: smoothRight.x,
      offsetY: smoothRight.y,
      blink: getScore(blendshapes, 'eyeBlinkRight'),
      squint: smoothSquintR,
      wide: smoothWideR,
    },
  };
}

export function resetEyeGazeSmoothing(): void {
  smoothLeft = { x: 0, y: 0 };
  smoothRight = { x: 0, y: 0 };
  smoothSquintL = 0;
  smoothSquintR = 0;
  smoothWideL = 0;
  smoothWideR = 0;
}

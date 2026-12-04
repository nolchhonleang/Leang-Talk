import { useEffect, useState, useRef } from 'react';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';

const WASM_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.18/wasm';
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

export const useFaceLandmarker = () => {
  const [landmarker, setLandmarker] = useState<FaceLandmarker | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const landmarkerRef = useRef<FaceLandmarker | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadLandmarker = async () => {
      try {
        const filesetResolver = await FilesetResolver.forVisionTasks(WASM_BASE);

        const create = async (delegate: 'GPU' | 'CPU') =>
          FaceLandmarker.createFromOptions(filesetResolver, {
            baseOptions: {
              modelAssetPath: MODEL_URL,
              delegate,
            },
            outputFaceBlendshapes: true,
            runningMode: 'VIDEO',
            numFaces: 1,
          });

        let instance: FaceLandmarker;
        try {
          instance = await create('GPU');
        } catch {
          instance = await create('CPU');
        }

        if (!isMounted) {
          instance.close();
          return;
        }

        landmarkerRef.current = instance;
        setLandmarker(instance);
        setError(null);
        setIsLoading(false);
      } catch (err: unknown) {
        console.error('Error loading MediaPipe:', err);
        if (isMounted) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          setError(`Face tracking unavailable: ${message}`);
          setIsLoading(false);
        }
      }
    };

    loadLandmarker();

    return () => {
      isMounted = false;
      landmarkerRef.current?.close();
      landmarkerRef.current = null;
    };
  }, []);

  return { landmarker, isLoading, error };
};

/** MediaPipe VIDEO mode requires strictly increasing timestamps (ms). */
export function createVideoTimestampSource() {
  let last = -1;
  return () => {
    let t = performance.now();
    if (t <= last) t = last + 1;
    last = t;
    return t;
  };
}

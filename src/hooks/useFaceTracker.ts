import { useEffect, useRef, useState } from 'react';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import {
  FaceEffectsConfig,
  hasAnyFaceEffect,
} from '../utils/constants/arEffects';
import { NormalizedPoint, smoothLandmarks } from '../utils/ar/faceGeometry';
import { renderFaceEffectsOnCanvas } from '../utils/ar/faceEffectsRenderer';
import {
  withFilteredMediaPipeLogsAsync,
  withFilteredMediaPipeLogsSync,
} from '../utils/ar/mediaPipeLogFilter';

export type FaceTrackerStatus = 'idle' | 'loading' | 'ready' | 'error';

const MODEL_ASSET_URL =
  'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';

// Singleton promise so the lightweight face model is loaded at most once per browser session
let sharedLandmarkerPromise: Promise<FaceLandmarker> | null = null;

async function getSharedFaceLandmarker(): Promise<FaceLandmarker> {
  if (sharedLandmarkerPromise) {
    return sharedLandmarkerPromise;
  }

  sharedLandmarkerPromise = (async () => {
    let vision;
    try {
      vision = await FilesetResolver.forVisionTasks('/mediapipe/wasm');
    } catch {
      vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm'
      );
    }

    const baseOptions = {
      modelAssetPath: MODEL_ASSET_URL,
    };

    return await withFilteredMediaPipeLogsAsync(async () => {
      try {
        return await FaceLandmarker.createFromOptions(vision, {
          baseOptions: { ...baseOptions, delegate: 'GPU' },
          runningMode: 'VIDEO',
          numFaces: 2,
          minFaceDetectionConfidence: 0.45,
          minFacePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      } catch {
        return await FaceLandmarker.createFromOptions(vision, {
          baseOptions: { ...baseOptions, delegate: 'CPU' },
          runningMode: 'VIDEO',
          numFaces: 2,
          minFaceDetectionConfidence: 0.45,
          minFacePresenceConfidence: 0.45,
          minTrackingConfidence: 0.45,
        });
      }
    });
  })();

  try {
    return await sharedLandmarkerPromise;
  } catch (err) {
    sharedLandmarkerPromise = null;
    throw err;
  }
}

interface UseFaceTrackerOptions {
  videoRef: React.RefObject<HTMLVideoElement>;
  overlayCanvasRef: React.RefObject<HTMLCanvasElement>;
  isCameraActive: boolean;
  isMirrored: boolean;
  faceEffects: FaceEffectsConfig;
}

export function useFaceTracker({
  videoRef,
  overlayCanvasRef,
  isCameraActive,
  isMirrored,
  faceEffects,
}: UseFaceTrackerOptions) {
  const isEnabled = isCameraActive && hasAnyFaceEffect(faceEffects);
  const [status, setStatus] = useState<FaceTrackerStatus>('idle');
  const [faceCount, setFaceCount] = useState(0);

  const latestLandmarksRef = useRef<NormalizedPoint[][]>([]);
  const smoothedFacesRef = useRef<NormalizedPoint[][]>([]);
  const effectsRef = useRef<FaceEffectsConfig>(faceEffects);
  const mirroredRef = useRef<boolean>(isMirrored);

  effectsRef.current = faceEffects;
  mirroredRef.current = isMirrored;

  useEffect(() => {
    if (!isEnabled) {
      latestLandmarksRef.current = [];
      smoothedFacesRef.current = [];
      setFaceCount(0);
      setStatus('idle');

      const canvas = overlayCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let lastDetectTime = 0;
    let lastVideoTime = -1;
    let lastReportedFaceCount = -1;

    setStatus('loading');

    getSharedFaceLandmarker()
      .then((landmarker) => {
        if (cancelled) return;
        setStatus('ready');

        const loop = (now: number) => {
          if (cancelled) return;
          rafId = window.requestAnimationFrame(loop);

          const video = videoRef.current;
          const canvas = overlayCanvasRef.current;
          if (!video || !canvas || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
            return;
          }

          // Match overlay backing canvas to displayed CSS box (capped DPR <= 1.5 for lightweight rendering)
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          const targetW = Math.max(1, Math.round(canvas.clientWidth * dpr));
          const targetH = Math.max(1, Math.round(canvas.clientHeight * dpr));
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }

          // Throttle landmark inference to ~30 FPS to stay smooth and cool on mobile devices
          if (now - lastDetectTime >= 32 && video.currentTime !== lastVideoTime) {
            lastDetectTime = now;
            lastVideoTime = video.currentTime;
            try {
              const result = withFilteredMediaPipeLogsSync(() =>
                landmarker.detectForVideo(video, performance.now())
              );
              const rawFaces = result.faceLandmarks || [];
              const nextSmoothed = rawFaces.map((face, idx) =>
                smoothLandmarks(smoothedFacesRef.current[idx] || null, face, 0.52)
              );
              smoothedFacesRef.current = nextSmoothed;
              latestLandmarksRef.current = nextSmoothed;

              if (nextSmoothed.length !== lastReportedFaceCount) {
                lastReportedFaceCount = nextSmoothed.length;
                setFaceCount(nextSmoothed.length);
              }
            } catch {
              // Skip transient frame errors silently
            }
          }

          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (smoothedFacesRef.current.length > 0) {
            renderFaceEffectsOnCanvas(
              ctx,
              smoothedFacesRef.current,
              video.videoWidth,
              video.videoHeight,
              canvas.width,
              canvas.height,
              mirroredRef.current,
              effectsRef.current,
              now
            );
          }
        };

        rafId = window.requestAnimationFrame(loop);
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('error');
        }
      });

    return () => {
      cancelled = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isEnabled, videoRef, overlayCanvasRef]);

  return {
    status,
    faceCount,
    latestLandmarksRef,
  };
}

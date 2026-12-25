export interface NormalizedPoint {
  x: number;
  y: number;
  z?: number;
}

export interface CanvasPoint {
  x: number;
  y: number;
}

export interface CoverCropRect {
  sx: number;
  sy: number;
  sWidth: number;
  sHeight: number;
}

export interface FaceMetrics {
  leftEyeCenter: CanvasPoint;
  rightEyeCenter: CanvasPoint;
  eyesMidpoint: CanvasPoint;
  interOcularDist: number;
  faceWidth: number;
  faceHeight: number;
  rollAngle: number;
  foreheadTop: CanvasPoint;
  crownAnchor: CanvasPoint;
  noseTip: CanvasPoint;
  leftCheek: CanvasPoint;
  rightCheek: CanvasPoint;
  outerLip: CanvasPoint[];
  innerLip: CanvasPoint[];
}

// MediaPipe FaceMesh 468/478 canonical landmark indices
export const FACE_LANDMARKS = {
  FOREHEAD_TOP: 10,
  CHIN: 152,
  NOSE_TIP: 4,
  NOSE_BRIDGE: 168,
  LEFT_CHEEK_EDGE: 234,
  RIGHT_CHEEK_EDGE: 454,
  LEFT_EYE_OUTER: 33,
  LEFT_EYE_INNER: 133,
  RIGHT_EYE_INNER: 362,
  RIGHT_EYE_OUTER: 263,
  LEFT_UNDER_EYE_CHEEK: 117,
  LEFT_CHEEK_CENTER: 50,
  RIGHT_UNDER_EYE_CHEEK: 346,
  RIGHT_CHEEK_CENTER: 280,
  OUTER_LIP_RING: [
    61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17,
    84, 181, 91, 146,
  ],
  INNER_LIP_RING: [
    78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14,
    87, 178, 88, 95,
  ],
} as const;

/**
 * Computes object-cover center crop rectangle from source video dimensions
 * to match target canvas dimensions.
 */
export function computeCoverCrop(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number
): CoverCropRect {
  if (sourceWidth <= 0 || sourceHeight <= 0 || targetWidth <= 0 || targetHeight <= 0) {
    return { sx: 0, sy: 0, sWidth: Math.max(1, sourceWidth), sHeight: Math.max(1, sourceHeight) };
  }

  const targetRatio = targetWidth / targetHeight;
  const sourceRatio = sourceWidth / sourceHeight;

  let sx = 0;
  let sy = 0;
  let sWidth = sourceWidth;
  let sHeight = sourceHeight;

  if (sourceRatio > targetRatio + 0.001) {
    sWidth = sourceHeight * targetRatio;
    sx = (sourceWidth - sWidth) / 2;
  } else if (sourceRatio < targetRatio - 0.001) {
    sHeight = sourceWidth / targetRatio;
    sy = (sourceHeight - sHeight) / 2;
  }

  return { sx, sy, sWidth, sHeight };
}

/**
 * Projects a normalized MediaPipe landmark [0..1] onto a cover-cropped target canvas,
 * respecting horizontal mirroring when active.
 */
export function mapLandmarkToCanvas(
  point: NormalizedPoint,
  sourceWidth: number,
  sourceHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  isMirrored: boolean
): CanvasPoint {
  const { sx, sy, sWidth, sHeight } = computeCoverCrop(
    sourceWidth,
    sourceHeight,
    canvasWidth,
    canvasHeight
  );

  const rawX = point.x * sourceWidth;
  const rawY = point.y * sourceHeight;

  const normX = (rawX - sx) / sWidth;
  const normY = (rawY - sy) / sHeight;

  const x = isMirrored ? (1 - normX) * canvasWidth : normX * canvasWidth;
  const y = normY * canvasHeight;

  return { x, y };
}

function midpoint(a: CanvasPoint, b: CanvasPoint): CanvasPoint {
  return { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
}

function distance(a: CanvasPoint, b: CanvasPoint): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/**
 * Computes consistent facial anchor points, scale, and roll angle in canvas space.
 * Note: left/right in output are ordered visually left-to-right on screen regardless of mirroring.
 */
export function computeFaceMetrics(
  landmarks: NormalizedPoint[],
  sourceWidth: number,
  sourceHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  isMirrored: boolean
): FaceMetrics | null {
  if (!landmarks || landmarks.length < 468) {
    return null;
  }

  const project = (idx: number): CanvasPoint =>
    mapLandmarkToCanvas(
      landmarks[idx],
      sourceWidth,
      sourceHeight,
      canvasWidth,
      canvasHeight,
      isMirrored
    );

  const eyeA = midpoint(
    project(FACE_LANDMARKS.LEFT_EYE_OUTER),
    project(FACE_LANDMARKS.LEFT_EYE_INNER)
  );
  const eyeB = midpoint(
    project(FACE_LANDMARKS.RIGHT_EYE_INNER),
    project(FACE_LANDMARKS.RIGHT_EYE_OUTER)
  );

  // Order eyes visually from screen-left to screen-right so rollAngle stays upright
  const leftEyeCenter = eyeA.x <= eyeB.x ? eyeA : eyeB;
  const rightEyeCenter = eyeA.x <= eyeB.x ? eyeB : eyeA;

  const eyesMidpoint = midpoint(leftEyeCenter, rightEyeCenter);
  const interOcularDist = Math.max(12, distance(leftEyeCenter, rightEyeCenter));
  const rollAngle = Math.atan2(
    rightEyeCenter.y - leftEyeCenter.y,
    rightEyeCenter.x - leftEyeCenter.x
  );

  const cheekEdgeA = project(FACE_LANDMARKS.LEFT_CHEEK_EDGE);
  const cheekEdgeB = project(FACE_LANDMARKS.RIGHT_CHEEK_EDGE);
  const faceWidth = Math.max(interOcularDist * 1.6, distance(cheekEdgeA, cheekEdgeB));

  const foreheadTop = project(FACE_LANDMARKS.FOREHEAD_TOP);
  const chin = project(FACE_LANDMARKS.CHIN);
  const faceHeight = Math.max(interOcularDist * 1.8, distance(foreheadTop, chin));

  // Extrapolate upward along face vertical axis for hairband / ears / halo anchor
  const upX = Math.sin(rollAngle);
  const upY = -Math.cos(rollAngle);
  const crownOffset = faceHeight * 0.14;
  const crownAnchor: CanvasPoint = {
    x: foreheadTop.x + upX * crownOffset,
    y: foreheadTop.y + upY * crownOffset,
  };

  const noseTip = project(FACE_LANDMARKS.NOSE_TIP);

  const cheekA = midpoint(
    project(FACE_LANDMARKS.LEFT_UNDER_EYE_CHEEK),
    project(FACE_LANDMARKS.LEFT_CHEEK_CENTER)
  );
  const cheekB = midpoint(
    project(FACE_LANDMARKS.RIGHT_UNDER_EYE_CHEEK),
    project(FACE_LANDMARKS.RIGHT_CHEEK_CENTER)
  );
  const leftCheek = cheekA.x <= cheekB.x ? cheekA : cheekB;
  const rightCheek = cheekA.x <= cheekB.x ? cheekB : cheekA;

  const outerLip = FACE_LANDMARKS.OUTER_LIP_RING.map(project);
  const innerLip = FACE_LANDMARKS.INNER_LIP_RING.map(project);

  return {
    leftEyeCenter,
    rightEyeCenter,
    eyesMidpoint,
    interOcularDist,
    faceWidth,
    faceHeight,
    rollAngle,
    foreheadTop,
    crownAnchor,
    noseTip,
    leftCheek,
    rightCheek,
    outerLip,
    innerLip,
  };
}

/**
 * Applies exponential moving average smoothing to landmark arrays to eliminate jitter.
 */
export function smoothLandmarks(
  previous: NormalizedPoint[] | null,
  current: NormalizedPoint[],
  alpha: number = 0.55
): NormalizedPoint[] {
  if (!previous || previous.length !== current.length) {
    return current.map((p) => ({ x: p.x, y: p.y, z: p.z }));
  }

  const clampedAlpha = Math.min(1, Math.max(0.05, alpha));
  const inv = 1 - clampedAlpha;

  return current.map((p, i) => ({
    x: previous[i].x * inv + p.x * clampedAlpha,
    y: previous[i].y * inv + p.y * clampedAlpha,
    z:
      p.z !== undefined && previous[i].z !== undefined
        ? previous[i].z * inv + p.z * clampedAlpha
        : p.z,
  }));
}

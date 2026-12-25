import {
  ArAccessoryId,
  BlushStyle,
  FaceEffectsConfig,
  LipTintStyle,
  MakeupSettings,
  hasAnyFaceEffect,
} from '../constants/arEffects';
import {
  CanvasPoint,
  FaceMetrics,
  NormalizedPoint,
  computeFaceMetrics,
} from './faceGeometry';

const BLUSH_RGB: Record<Exclude<BlushStyle, 'none'>, string> = {
  sakura: '255, 118, 160',
  peach: '255, 138, 101',
  berry: '225, 76, 132',
};

const LIP_RGB: Record<Exclude<LipTintStyle, 'none'>, string> = {
  rose: '228, 76, 108',
  coral: '240, 96, 78',
  cherry: '190, 32, 68',
};

function drawHeartPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(
    x,
    y,
    x - size / 2,
    y,
    x - size / 2,
    y + topCurveHeight
  );
  ctx.bezierCurveTo(
    x - size / 2,
    y + (size + topCurveHeight) / 2,
    x,
    y + (size + topCurveHeight) / 1.15,
    x,
    y + size
  );
  ctx.bezierCurveTo(
    x,
    y + (size + topCurveHeight) / 1.15,
    x + size / 2,
    y + (size + topCurveHeight) / 2,
    x + size / 2,
    y + topCurveHeight
  );
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  const inner = radius * 0.32;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner;
    const angle = (i * Math.PI) / 4;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawBlush(
  ctx: CanvasRenderingContext2D,
  metrics: FaceMetrics,
  blush: Exclude<BlushStyle, 'none'>,
  intensity: number
) {
  const rgb = BLUSH_RGB[blush];
  const radiusX = metrics.faceWidth * 0.19;
  const radiusY = metrics.faceWidth * 0.13;
  const maxAlpha = 0.42 * intensity;

  const drawCheekBlob = (center: CanvasPoint) => {
    ctx.save();
    ctx.translate(center.x, center.y);
    ctx.rotate(metrics.rollAngle);
    ctx.scale(1, radiusY / radiusX);

    const grad = ctx.createRadialGradient(0, 0, radiusX * 0.08, 0, 0, radiusX);
    grad.addColorStop(0, `rgba(${rgb}, ${maxAlpha})`);
    grad.addColorStop(0.55, `rgba(${rgb}, ${maxAlpha * 0.45})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, radiusX, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawCheekBlob(metrics.leftCheek);
  drawCheekBlob(metrics.rightCheek);
}

function drawLipTint(
  ctx: CanvasRenderingContext2D,
  metrics: FaceMetrics,
  lipTint: Exclude<LipTintStyle, 'none'>,
  intensity: number
) {
  const { outerLip, innerLip } = metrics;
  if (outerLip.length < 6 || innerLip.length < 6) return;

  const rgb = LIP_RGB[lipTint];
  const alpha = 0.48 * intensity;

  ctx.save();
  ctx.beginPath();
  outerLip.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();

  innerLip.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();

  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  ctx.fill('evenodd');

  // Subtle soft lip gloss highlight on lower lip center
  const lowerLipMid = outerLip[15];
  if (lowerLipMid) {
    const glossR = Math.max(2, metrics.interOcularDist * 0.09);
    const glossGrad = ctx.createRadialGradient(
      lowerLipMid.x,
      lowerLipMid.y - glossR * 0.4,
      0,
      lowerLipMid.x,
      lowerLipMid.y - glossR * 0.4,
      glossR * 1.4
    );
    glossGrad.addColorStop(0, `rgba(255, 255, 255, ${0.32 * intensity})`);
    glossGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glossGrad;
    ctx.beginPath();
    ctx.arc(lowerLipMid.x, lowerLipMid.y - glossR * 0.4, glossR * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCheekDetails(
  ctx: CanvasRenderingContext2D,
  metrics: FaceMetrics,
  detail: Exclude<MakeupSettings['cheekDetail'], 'none'>,
  intensity: number
) {
  const unit = metrics.interOcularDist;

  if (detail === 'freckles') {
    ctx.save();
    ctx.fillStyle = `rgba(146, 88, 56, ${0.52 * intensity})`;
    const dotOffsets = [
      [-0.22, -0.05, 0.017],
      [-0.1, 0.02, 0.014],
      [-0.02, -0.07, 0.013],
      [0.08, 0.04, 0.016],
      [0.18, -0.03, 0.015],
      [0.01, 0.09, 0.013],
    ];

    const drawCluster = (center: CanvasPoint, flipX: number) => {
      ctx.save();
      ctx.translate(center.x, center.y);
      ctx.rotate(metrics.rollAngle);
      for (const [ox, oy, r] of dotOffsets) {
        ctx.beginPath();
        ctx.arc(ox * unit * flipX, oy * unit, Math.max(1.2, r * unit), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    drawCluster(metrics.leftCheek, 1);
    drawCluster(metrics.rightCheek, -1);

    // Tiny bridge freckles across nose
    ctx.translate(metrics.noseTip.x, metrics.noseTip.y - unit * 0.14);
    ctx.rotate(metrics.rollAngle);
    for (const [ox, oy] of [
      [-0.11, 0],
      [0, -0.03],
      [0.11, 0.01],
    ]) {
      ctx.beginPath();
      ctx.arc(ox * unit, oy * unit, Math.max(1.1, 0.014 * unit), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (detail === 'hearts') {
    const drawCheekHeart = (center: CanvasPoint, tilt: number) => {
      ctx.save();
      ctx.translate(center.x, center.y - unit * 0.04);
      ctx.rotate(metrics.rollAngle + tilt);
      const size = unit * 0.2;
      drawHeartPath(ctx, 0, -size * 0.5, size);
      ctx.fillStyle = `rgba(244, 63, 94, ${0.88 * intensity})`;
      ctx.fill();
      ctx.lineWidth = Math.max(1.2, unit * 0.018);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.9 * intensity})`;
      ctx.stroke();

      // Tiny companion mini-heart
      drawHeartPath(ctx, size * 0.72, -size * 0.75, size * 0.45);
      ctx.fillStyle = `rgba(253, 164, 175, ${0.9 * intensity})`;
      ctx.fill();
      ctx.restore();
    };

    drawCheekHeart(metrics.leftCheek, -0.18);
    drawCheekHeart(metrics.rightCheek, 0.18);
    return;
  }

  if (detail === 'stars') {
    const drawCheekStars = (center: CanvasPoint, dir: number) => {
      ctx.save();
      ctx.translate(center.x, center.y - unit * 0.05);
      ctx.rotate(metrics.rollAngle);

      const bigR = unit * 0.13;
      drawFourPointStar(ctx, 0, 0, bigR);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * intensity})`;
      ctx.fill();
      ctx.lineWidth = Math.max(1, unit * 0.015);
      ctx.strokeStyle = `rgba(245, 158, 11, ${0.85 * intensity})`;
      ctx.stroke();

      drawFourPointStar(ctx, dir * bigR * 1.15, -bigR * 0.85, bigR * 0.55);
      ctx.fillStyle = `rgba(251, 191, 36, ${0.92 * intensity})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(-dir * bigR * 0.85, bigR * 0.65, Math.max(1.5, bigR * 0.2), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 164, 175, ${0.9 * intensity})`;
      ctx.fill();

      ctx.restore();
    };

    drawCheekStars(metrics.leftCheek, -1);
    drawCheekStars(metrics.rightCheek, 1);
  }
}

export function drawMakeupLayer(
  ctx: CanvasRenderingContext2D,
  metrics: FaceMetrics,
  makeup: MakeupSettings
) {
  const intensity = Math.min(1, Math.max(0.25, makeup.intensity));

  if (makeup.blush !== 'none') {
    drawBlush(ctx, metrics, makeup.blush, intensity);
  }
  if (makeup.lipTint !== 'none') {
    drawLipTint(ctx, metrics, makeup.lipTint, intensity);
  }
  if (makeup.cheekDetail !== 'none') {
    drawCheekDetails(ctx, metrics, makeup.cheekDetail, intensity);
  }
}

function drawCatEars(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const s = metrics.faceWidth;
  const lineW = Math.max(2, s * 0.014);

  // Ears anchored on crown
  ctx.save();
  ctx.translate(metrics.crownAnchor.x, metrics.crownAnchor.y);
  ctx.rotate(metrics.rollAngle);

  const drawEar = (side: -1 | 1) => {
    ctx.save();
    ctx.translate(side * s * 0.34, s * 0.04);
    ctx.rotate(side * 0.22);

    // Outer fluffy ear
    ctx.beginPath();
    ctx.moveTo(-s * 0.2, s * 0.14);
    ctx.quadraticCurveTo(-s * 0.08, -s * 0.3, 0, -s * 0.34);
    ctx.quadraticCurveTo(s * 0.16, -s * 0.26, s * 0.2, s * 0.14);
    ctx.quadraticCurveTo(0, s * 0.18, -s * 0.2, s * 0.14);
    ctx.closePath();

    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
    ctx.lineWidth = lineW;
    ctx.strokeStyle = '#3F3F46';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Inner pastel sakura pink triangle
    ctx.beginPath();
    ctx.moveTo(-s * 0.11, s * 0.09);
    ctx.quadraticCurveTo(-s * 0.04, -s * 0.16, 0, -s * 0.2);
    ctx.quadraticCurveTo(s * 0.08, -s * 0.14, s * 0.11, s * 0.09);
    ctx.closePath();
    ctx.fillStyle = '#FDA4AF';
    ctx.fill();

    ctx.restore();
  };

  drawEar(-1);
  drawEar(1);
  ctx.restore();

  // Cute pink nose & whiskers
  ctx.save();
  ctx.translate(metrics.noseTip.x, metrics.noseTip.y);
  ctx.rotate(metrics.rollAngle);

  const noseW = s * 0.065;
  const noseH = s * 0.045;
  ctx.beginPath();
  ctx.moveTo(0, noseH * 0.7);
  ctx.quadraticCurveTo(-noseW, -noseH * 0.5, 0, -noseH * 0.65);
  ctx.quadraticCurveTo(noseW, -noseH * 0.5, 0, noseH * 0.7);
  ctx.closePath();
  ctx.fillStyle = '#FB7185';
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, s * 0.008);
  ctx.strokeStyle = '#3F3F46';
  ctx.stroke();

  // Whiskers
  ctx.strokeStyle = 'rgba(39, 39, 42, 0.72)';
  ctx.lineWidth = Math.max(1.6, s * 0.009);
  ctx.lineCap = 'round';

  for (const side of [-1, 1] as const) {
    const startX = side * s * 0.14;
    const endX = side * s * 0.36;
    for (const [dyStart, dyEnd] of [
      [-0.02, -0.07],
      [0.015, 0.015],
      [0.05, 0.09],
    ]) {
      ctx.beginPath();
      ctx.moveTo(startX, dyStart * s);
      ctx.quadraticCurveTo(
        (startX + endX) * 0.5,
        (dyStart + dyEnd) * 0.45 * s,
        endX,
        dyEnd * s
      );
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawBunnyEars(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const s = metrics.faceWidth;
  const lineW = Math.max(2, s * 0.014);

  ctx.save();
  ctx.translate(metrics.crownAnchor.x, metrics.crownAnchor.y);
  ctx.rotate(metrics.rollAngle);

  // Left tall upright bunny ear
  ctx.save();
  ctx.translate(-s * 0.22, s * 0.02);
  ctx.rotate(-0.14);
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.36, s * 0.125, s * 0.4, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = lineW;
  ctx.strokeStyle = '#3F3F46';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, -s * 0.35, s * 0.068, s * 0.28, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FBCFE8';
  ctx.fill();
  ctx.restore();

  // Right playful bent/floppy bunny ear
  ctx.save();
  ctx.translate(s * 0.22, s * 0.02);
  ctx.rotate(0.18);
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.24, s * 0.12, s * 0.28, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = lineW;
  ctx.strokeStyle = '#3F3F46';
  ctx.stroke();

  // Floppy upper ear tip bent to the side
  ctx.save();
  ctx.translate(s * 0.06, -s * 0.44);
  ctx.rotate(0.85);
  ctx.beginPath();
  ctx.ellipse(s * 0.1, 0, s * 0.11, s * 0.22, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(s * 0.1, 0, s * 0.055, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FBCFE8';
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(0, -s * 0.22, s * 0.062, s * 0.18, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FBCFE8';
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawPinkBow(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const s = metrics.faceWidth;
  const lineW = Math.max(2, s * 0.013);

  ctx.save();
  ctx.translate(metrics.crownAnchor.x, metrics.crownAnchor.y);
  ctx.rotate(metrics.rollAngle);
  ctx.translate(s * 0.26, -s * 0.06);
  ctx.rotate(0.24);

  // Trailing ribbon tails
  ctx.fillStyle = '#FB7185';
  ctx.strokeStyle = '#9F1239';
  ctx.lineWidth = lineW;
  ctx.lineJoin = 'round';

  for (const side of [-1, 1] as const) {
    ctx.beginPath();
    ctx.moveTo(side * s * 0.02, s * 0.04);
    ctx.quadraticCurveTo(side * s * 0.14, s * 0.18, side * s * 0.2, s * 0.34);
    ctx.lineTo(side * s * 0.1, s * 0.29);
    ctx.lineTo(side * s * 0.06, s * 0.37);
    ctx.quadraticCurveTo(side * s * 0.04, s * 0.18, 0, s * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Left & Right Bow Loops
  for (const side of [-1, 1] as const) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      side * s * 0.18,
      -s * 0.22,
      side * s * 0.38,
      -s * 0.08,
      side * s * 0.34,
      s * 0.08
    );
    ctx.bezierCurveTo(
      side * s * 0.3,
      s * 0.2,
      side * s * 0.12,
      s * 0.12,
      0,
      s * 0.03
    );
    ctx.closePath();
    ctx.fillStyle = '#FDA4AF';
    ctx.fill();
    ctx.stroke();

    // Inner ribbon crease
    ctx.beginPath();
    ctx.moveTo(side * s * 0.06, s * 0.02);
    ctx.quadraticCurveTo(side * s * 0.17, 0, side * s * 0.22, s * 0.04);
    ctx.strokeStyle = 'rgba(159, 18, 57, 0.45)';
    ctx.stroke();
    ctx.strokeStyle = '#9F1239';
  }

  // Center knot
  ctx.beginPath();
  ctx.ellipse(0, s * 0.02, s * 0.068, s * 0.056, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#F43F5E';
  ctx.fill();
  ctx.stroke();

  // Sparkle accent
  drawFourPointStar(ctx, -s * 0.42, -s * 0.14, s * 0.06);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = Math.max(1.2, s * 0.008);
  ctx.stroke();

  ctx.restore();
}

function drawHeartGlasses(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const dist = metrics.interOcularDist;
  const heartSize = dist * 0.84;

  ctx.save();
  ctx.translate(metrics.eyesMidpoint.x, metrics.eyesMidpoint.y);
  ctx.rotate(metrics.rollAngle);

  // Gold nose bridge
  ctx.beginPath();
  ctx.moveTo(-dist * 0.14, -dist * 0.04);
  ctx.quadraticCurveTo(0, -dist * 0.14, dist * 0.14, -dist * 0.04);
  ctx.lineWidth = Math.max(2.5, dist * 0.045);
  ctx.strokeStyle = '#F43F5E';
  ctx.stroke();

  const drawLens = (offsetX: number) => {
    ctx.save();
    ctx.translate(offsetX, -heartSize * 0.48);
    drawHeartPath(ctx, 0, 0, heartSize);

    // Translucent pink sun tint
    ctx.fillStyle = 'rgba(244, 63, 94, 0.26)';
    ctx.fill();

    // Glossy diagonal reflection inside lens
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = Math.max(3, dist * 0.065);
    ctx.beginPath();
    ctx.moveTo(-heartSize * 0.35, heartSize * 0.2);
    ctx.lineTo(heartSize * 0.1, heartSize * 0.72);
    ctx.stroke();
    ctx.restore();

    // Bold playful coral-white frame
    ctx.lineWidth = Math.max(3.5, dist * 0.07);
    ctx.strokeStyle = '#F43F5E';
    ctx.stroke();

    ctx.lineWidth = Math.max(1.2, dist * 0.02);
    ctx.strokeStyle = '#FFE4E6';
    ctx.stroke();
    ctx.restore();
  };

  drawLens(-dist * 0.52);
  drawLens(dist * 0.52);

  ctx.restore();
}

function drawRetroGlasses(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const dist = metrics.interOcularDist;
  const r = dist * 0.38;

  ctx.save();
  ctx.translate(metrics.eyesMidpoint.x, metrics.eyesMidpoint.y);
  ctx.rotate(metrics.rollAngle);

  // Subtle tinted lens + crisp Japanese gold-espresso wire rim
  const drawRoundLens = (cx: number) => {
    ctx.beginPath();
    ctx.arc(cx, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 251, 235, 0.16)';
    ctx.fill();

    // Subtle reflection arc
    ctx.beginPath();
    ctx.arc(cx, 0, r * 0.76, -Math.PI * 0.82, -Math.PI * 0.52);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = Math.max(2, dist * 0.035);
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#27272A';
    ctx.lineWidth = Math.max(2.6, dist * 0.045);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, 0, r * 0.96, 0, Math.PI * 2);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = Math.max(1, dist * 0.015);
    ctx.stroke();
  };

  drawRoundLens(-dist * 0.51);
  drawRoundLens(dist * 0.51);

  // Nose bridge
  ctx.beginPath();
  ctx.moveTo(-dist * 0.51 + r, -r * 0.08);
  ctx.quadraticCurveTo(0, -r * 0.28, dist * 0.51 - r, -r * 0.08);
  ctx.strokeStyle = '#27272A';
  ctx.lineWidth = Math.max(2.2, dist * 0.036);
  ctx.stroke();

  // Temple arms hints
  ctx.beginPath();
  ctx.moveTo(-dist * 0.51 - r, -r * 0.1);
  ctx.lineTo(-dist * 0.51 - r * 1.38, -r * 0.18);
  ctx.moveTo(dist * 0.51 + r, -r * 0.1);
  ctx.lineTo(dist * 0.51 + r * 1.38, -r * 0.18);
  ctx.stroke();

  ctx.restore();
}

function drawFlowerCrown(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const s = metrics.faceWidth;

  ctx.save();
  ctx.translate(metrics.foreheadTop.x, metrics.foreheadTop.y - s * 0.03);
  ctx.rotate(metrics.rollAngle);

  // Soft green vine arch
  ctx.beginPath();
  ctx.moveTo(-s * 0.52, s * 0.14);
  ctx.quadraticCurveTo(0, -s * 0.16, s * 0.52, s * 0.14);
  ctx.strokeStyle = '#4ADE80';
  ctx.lineWidth = Math.max(3, s * 0.025);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Little leaves along the arch
  const leafSpots: [number, number, number][] = [
    [-0.44, 0.09, -0.5],
    [-0.24, -0.01, -0.25],
    [0.24, -0.01, 0.25],
    [0.44, 0.09, 0.5],
  ];
  for (const [lx, ly, rot] of leafSpots) {
    ctx.save();
    ctx.translate(lx * s, ly * s);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.04, s * 0.075, s * 0.032, 0.35, 0, Math.PI * 2);
    ctx.fillStyle = '#34D399';
    ctx.fill();
    ctx.restore();
  }

  // Cheerful flowers (sakura pink, white daisy, buttercup yellow)
  const flowers: { x: number; y: number; r: number; petal: string; center: string }[] = [
    { x: -0.44, y: 0.1, r: 0.085, petal: '#FDA4AF', center: '#FBBF24' },
    { x: -0.26, y: 0.01, r: 0.1, petal: '#FFFFFF', center: '#F59E0B' },
    { x: -0.09, y: -0.04, r: 0.09, petal: '#FDE68A', center: '#F97316' },
    { x: 0.09, y: -0.04, r: 0.095, petal: '#FBCFE8', center: '#F43F5E' },
    { x: 0.27, y: 0.01, r: 0.1, petal: '#FFFFFF', center: '#F59E0B' },
    { x: 0.44, y: 0.1, r: 0.085, petal: '#FDA4AF', center: '#FBBF24' },
  ];

  for (const f of flowers) {
    ctx.save();
    ctx.translate(f.x * s, f.y * s);
    const pr = f.r * s;
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(
        Math.cos(angle) * pr * 0.55,
        Math.sin(angle) * pr * 0.55,
        pr * 0.48,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = f.petal;
      ctx.fill();
      ctx.strokeStyle = 'rgba(24, 24, 27, 0.16)';
      ctx.lineWidth = Math.max(1, s * 0.006);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, pr * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = f.center;
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawBearEars(ctx: CanvasRenderingContext2D, metrics: FaceMetrics) {
  const s = metrics.faceWidth;
  const lineW = Math.max(2, s * 0.014);

  ctx.save();
  ctx.translate(metrics.crownAnchor.x, metrics.crownAnchor.y);
  ctx.rotate(metrics.rollAngle);

  for (const side of [-1, 1] as const) {
    ctx.save();
    ctx.translate(side * s * 0.36, -s * 0.02);

    ctx.beginPath();
    ctx.arc(0, 0, s * 0.175, 0, Math.PI * 2);
    ctx.fillStyle = '#B47B4C';
    ctx.fill();
    ctx.lineWidth = lineW;
    ctx.strokeStyle = '#5C3A21';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, s * 0.015, s * 0.095, 0, Math.PI * 2);
    ctx.fillStyle = '#F5DEC4';
    ctx.fill();

    ctx.restore();
  }

  ctx.restore();

  // Cute mini bear nose oval
  ctx.save();
  ctx.translate(metrics.noseTip.x, metrics.noseTip.y);
  ctx.rotate(metrics.rollAngle);

  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.08, s * 0.058, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#F5DEC4';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, -s * 0.015, s * 0.045, s * 0.03, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#5C3A21';
  ctx.fill();

  ctx.restore();
}

function drawAngelHalo(
  ctx: CanvasRenderingContext2D,
  metrics: FaceMetrics,
  timeMs: number
) {
  const s = metrics.faceWidth;
  const floatY = Math.sin(timeMs / 450) * s * 0.022;

  ctx.save();
  ctx.translate(metrics.crownAnchor.x, metrics.crownAnchor.y);
  ctx.rotate(metrics.rollAngle);
  ctx.translate(0, -s * 0.28 + floatY);

  // Warm soft golden aura
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.34, s * 0.095, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = Math.max(8, s * 0.06);
  ctx.stroke();

  // Crisp golden ring
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.34, s * 0.095, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = Math.max(4, s * 0.03);
  ctx.stroke();

  // Inner bright highlight
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.34, s * 0.095, 0, Math.PI * 0.1, Math.PI * 0.9);
  ctx.strokeStyle = '#FEF3C7';
  ctx.lineWidth = Math.max(1.5, s * 0.012);
  ctx.stroke();

  // Twinkling stars around halo
  const starPulse = 0.85 + 0.15 * Math.sin(timeMs / 300);
  drawFourPointStar(ctx, -s * 0.42, -s * 0.04, s * 0.055 * starPulse);
  ctx.fillStyle = '#FFFBEB';
  ctx.fill();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = Math.max(1, s * 0.006);
  ctx.stroke();

  drawFourPointStar(ctx, s * 0.41, s * 0.03, s * 0.045 * (1.85 - starPulse));
  ctx.fillStyle = '#FDE68A';
  ctx.fill();

  ctx.restore();
}

export function drawAccessoryLayer(
  ctx: CanvasRenderingContext2D,
  metrics: FaceMetrics,
  accessory: ArAccessoryId,
  timeMs: number = 0
) {
  switch (accessory) {
    case 'cat-ears':
      drawCatEars(ctx, metrics);
      break;
    case 'bunny-ears':
      drawBunnyEars(ctx, metrics);
      break;
    case 'pink-bow':
      drawPinkBow(ctx, metrics);
      break;
    case 'heart-glasses':
      drawHeartGlasses(ctx, metrics);
      break;
    case 'retro-glasses':
      drawRetroGlasses(ctx, metrics);
      break;
    case 'flower-crown':
      drawFlowerCrown(ctx, metrics);
      break;
    case 'bear-ears':
      drawBearEars(ctx, metrics);
      break;
    case 'angel-halo':
      drawAngelHalo(ctx, metrics, timeMs);
      break;
    default:
      break;
  }
}

/**
 * Renders both lightweight makeup and cute 2D AR accessories for up to 2 detected faces
 * onto the given 2D canvas context.
 */
export function renderFaceEffectsOnCanvas(
  ctx: CanvasRenderingContext2D,
  facesLandmarks: NormalizedPoint[][],
  sourceWidth: number,
  sourceHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  isMirrored: boolean,
  config: FaceEffectsConfig,
  timeMs: number = Date.now()
) {
  if (!hasAnyFaceEffect(config) || !facesLandmarks || facesLandmarks.length === 0) {
    return;
  }

  for (const landmarks of facesLandmarks) {
    const metrics = computeFaceMetrics(
      landmarks,
      sourceWidth,
      sourceHeight,
      canvasWidth,
      canvasHeight,
      isMirrored
    );
    if (!metrics) continue;

    drawMakeupLayer(ctx, metrics, config.makeup);
    drawAccessoryLayer(ctx, metrics, config.accessory, timeMs);
  }
}

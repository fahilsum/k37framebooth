import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCoverCrop,
  mapLandmarkToCanvas,
  computeFaceMetrics,
  smoothLandmarks,
  FACE_LANDMARKS,
  NormalizedPoint,
} from './faceGeometry';
import {
  DEFAULT_FACE_EFFECTS,
  applyMakeupPreset,
  getActiveFaceEffectSummary,
  getMatchingMakeupPreset,
  hasAnyFaceEffect,
} from '../constants/arEffects';
import { isBenignMediaPipeLog } from './mediaPipeLogFilter';

test('computeCoverCrop crops 16:9 widescreen horizontally to fit 4:3', () => {
  const crop = computeCoverCrop(1920, 1080, 1600, 1200);
  assert.equal(Math.round(crop.sWidth), 1440);
  assert.equal(crop.sHeight, 1080);
  assert.equal(Math.round(crop.sx), 240);
  assert.equal(crop.sy, 0);
});

test('computeCoverCrop crops 9:16 mobile portrait vertically to fit 4:3', () => {
  const crop = computeCoverCrop(720, 1280, 1600, 1200);
  assert.equal(crop.sWidth, 720);
  assert.equal(Math.round(crop.sHeight), 540);
  assert.equal(crop.sx, 0);
  assert.equal(Math.round(crop.sy), 370);
});

test('mapLandmarkToCanvas maps center point accurately and flips X when mirrored', () => {
  const centerUnmirrored = mapLandmarkToCanvas(
    { x: 0.5, y: 0.5 },
    1920,
    1080,
    1600,
    1200,
    false
  );
  assert.equal(Math.round(centerUnmirrored.x), 800);
  assert.equal(Math.round(centerUnmirrored.y), 600);

  // Left-of-center point in 4:3 frame (x = 0.25) becomes x = 1200 when mirrored
  const leftPointUnmirrored = mapLandmarkToCanvas(
    { x: 0.25, y: 0.5 },
    1600,
    1200,
    1600,
    1200,
    false
  );
  const leftPointMirrored = mapLandmarkToCanvas(
    { x: 0.25, y: 0.5 },
    1600,
    1200,
    1600,
    1200,
    true
  );
  assert.equal(Math.round(leftPointUnmirrored.x), 400);
  assert.equal(Math.round(leftPointMirrored.x), 1200);
});

test('computeFaceMetrics keeps eyes ordered left-to-right and computes upright roll angle', () => {
  const dummy: NormalizedPoint[] = Array.from({ length: 468 }, () => ({
    x: 0.5,
    y: 0.5,
  }));

  dummy[FACE_LANDMARKS.LEFT_EYE_OUTER] = { x: 0.35, y: 0.45 };
  dummy[FACE_LANDMARKS.LEFT_EYE_INNER] = { x: 0.45, y: 0.45 };
  dummy[FACE_LANDMARKS.RIGHT_EYE_INNER] = { x: 0.55, y: 0.45 };
  dummy[FACE_LANDMARKS.RIGHT_EYE_OUTER] = { x: 0.65, y: 0.45 };
  dummy[FACE_LANDMARKS.FOREHEAD_TOP] = { x: 0.5, y: 0.25 };
  dummy[FACE_LANDMARKS.CHIN] = { x: 0.5, y: 0.75 };
  dummy[FACE_LANDMARKS.LEFT_CHEEK_EDGE] = { x: 0.25, y: 0.5 };
  dummy[FACE_LANDMARKS.RIGHT_CHEEK_EDGE] = { x: 0.75, y: 0.5 };

  const metricsMirrored = computeFaceMetrics(dummy, 1600, 1200, 1600, 1200, true);
  assert.ok(metricsMirrored !== null);
  if (!metricsMirrored) return;
  assert.ok(metricsMirrored.leftEyeCenter.x < metricsMirrored.rightEyeCenter.x);
  assert.ok(Math.abs(metricsMirrored.rollAngle) < 0.001);
  assert.ok(metricsMirrored.crownAnchor.y < metricsMirrored.foreheadTop.y);
});

test('smoothLandmarks interpolates between previous and current frames', () => {
  const prev = [{ x: 0.2, y: 0.4 }];
  const next = [{ x: 0.4, y: 0.8 }];
  const smoothed = smoothLandmarks(prev, next, 0.5);
  assert.ok(Math.abs(smoothed[0].x - 0.3) < 0.0001);
  assert.ok(Math.abs(smoothed[0].y - 0.6) < 0.0001);
});

test('arEffects helpers accurately detect active state, presets, and summaries', () => {
  assert.equal(hasAnyFaceEffect(DEFAULT_FACE_EFFECTS), false);
  assert.equal(getActiveFaceEffectSummary(DEFAULT_FACE_EFFECTS), null);

  const sakuraMakeup = applyMakeupPreset('sakura-sweet');
  assert.equal(sakuraMakeup.blush, 'sakura');
  assert.equal(sakuraMakeup.lipTint, 'rose');
  assert.equal(getMatchingMakeupPreset(sakuraMakeup), 'sakura-sweet');

  const combined = { accessory: 'cat-ears' as const, makeup: sakuraMakeup };
  assert.equal(hasAnyFaceEffect(combined), true);
  assert.equal(getActiveFaceEffectSummary(combined), 'Telinga Kucing + Sakura Sweet');
});

test('isBenignMediaPipeLog filters TFLite XNNPACK INFO messages without hiding real errors', () => {
  assert.equal(
    isBenignMediaPipeLog(['INFO: Created TensorFlow Lite XNNPACK delegate for CPU.']),
    true
  );
  assert.equal(isBenignMediaPipeLog(['TypeError: Cannot read properties of null']), false);
  assert.equal(isBenignMediaPipeLog([new Error('Network failure')]), false);
});

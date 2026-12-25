import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampCornerRadius,
  computeStripLayout,
  DEFAULT_STRIP_OUTER_RADIUS,
  DEFAULT_STRIP_PHOTO_RADIUS,
  isDarkHexColor,
  resolveStripTextColors,
} from './stripLayout.ts';

test('clampCornerRadius clamps negative and oversized radii safely', () => {
  assert.equal(clampCornerRadius(-10, 1000, 500), 0);
  assert.equal(clampCornerRadius(0, 1000, 500), 0);
  assert.equal(clampCornerRadius(72, 1920, 4240), 72);
  assert.equal(clampCornerRadius(400, 1000, 500), 250);
  assert.equal(clampCornerRadius(Number.NaN, 1000, 500), 0);
});

test('computeStripLayout computes exact Ultra HD 1920x4240 dimensions and 3 rounded slots', () => {
  const layout = computeStripLayout(3);
  assert.equal(layout.canvasWidth, 1920);
  assert.equal(layout.canvasHeight, 4240);
  assert.equal(layout.outerCornerRadius, DEFAULT_STRIP_OUTER_RADIUS);
  assert.equal(layout.photoCornerRadius, DEFAULT_STRIP_PHOTO_RADIUS);
  assert.equal(layout.slots.length, 3);
  assert.deepEqual(layout.slots[0], {
    x: 160,
    y: 160,
    width: 1600,
    height: 1200,
    radius: 36,
  });
  assert.deepEqual(layout.slots[1], {
    x: 160,
    y: 1420,
    width: 1600,
    height: 1200,
    radius: 36,
  });
  assert.deepEqual(layout.slots[2], {
    x: 160,
    y: 2680,
    width: 1600,
    height: 1200,
    radius: 36,
  });
});

test('resolveStripTextColors keeps high-contrast dark text on Nailoong pastel frame even over dark paper', () => {
  assert.equal(isDarkHexColor('#181818'), true);
  assert.equal(isDarkHexColor('#ffffff'), false);
  assert.equal(isDarkHexColor('#FFFBC8'), false);

  // Transparent frame on dark paper -> white text
  assert.deepEqual(resolveStripTextColors('#181818'), {
    primary: '#ffffff',
    secondary: '#cccccc',
  });

  // Transparent frame on light paper -> dark text
  assert.deepEqual(resolveStripTextColors('#ffffff'), {
    primary: '#333333',
    secondary: '#666666',
  });

  // Nailoong built-in pastel-yellow frame overrides dark paper -> warm dark ink
  assert.deepEqual(resolveStripTextColors('#181818', 'warm-dark'), {
    primary: '#5C3A16',
    secondary: '#7C5329',
  });
});

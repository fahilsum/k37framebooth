export type FrameTextTheme = 'warm-dark' | 'dark' | 'light';

export const DEFAULT_STRIP_OUTER_RADIUS = 72;
export const DEFAULT_STRIP_PHOTO_RADIUS = 36;

export interface StripLayoutOptions {
  photoWidth?: number;
  photoHeight?: number;
  borderLeft?: number;
  borderRight?: number;
  borderTop?: number;
  borderBottom?: number;
  gapBetweenPhotos?: number;
  outerCornerRadius?: number;
  photoCornerRadius?: number;
}

export interface StripSlotRect {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
}

export interface StripLayout {
  canvasWidth: number;
  canvasHeight: number;
  outerCornerRadius: number;
  photoCornerRadius: number;
  slots: StripSlotRect[];
}

export function clampCornerRadius(
  radius: number,
  width: number,
  height: number
): number {
  if (!Number.isFinite(radius) || radius <= 0 || width <= 0 || height <= 0) {
    return 0;
  }
  return Math.min(radius, width / 2, height / 2);
}

export function computeStripLayout(
  photoCount: number,
  options: StripLayoutOptions = {}
): StripLayout {
  const photoWidth = options.photoWidth ?? 1600;
  const photoHeight = options.photoHeight ?? 1200;
  const borderLeft = options.borderLeft ?? 160;
  const borderRight = options.borderRight ?? 160;
  const borderTop = options.borderTop ?? 160;
  const borderBottom = options.borderBottom ?? 360;
  const gapBetweenPhotos = options.gapBetweenPhotos ?? 60;

  const safeCount = Math.max(0, Math.floor(photoCount));
  const totalPhotosHeight =
    safeCount > 0
      ? safeCount * photoHeight + gapBetweenPhotos * (safeCount - 1)
      : 0;
  const canvasWidth = photoWidth + borderLeft + borderRight;
  const canvasHeight = totalPhotosHeight + borderTop + borderBottom;

  const outerCornerRadius = clampCornerRadius(
    options.outerCornerRadius ?? DEFAULT_STRIP_OUTER_RADIUS,
    canvasWidth,
    canvasHeight
  );
  const photoCornerRadius = clampCornerRadius(
    options.photoCornerRadius ?? DEFAULT_STRIP_PHOTO_RADIUS,
    photoWidth,
    photoHeight
  );

  const slots: StripSlotRect[] = Array.from({ length: safeCount }, (_, i) => ({
    x: borderLeft,
    y: borderTop + i * (photoHeight + gapBetweenPhotos),
    width: photoWidth,
    height: photoHeight,
    radius: photoCornerRadius,
  }));

  return {
    canvasWidth,
    canvasHeight,
    outerCornerRadius,
    photoCornerRadius,
    slots,
  };
}

export function isDarkHexColor(hexColor: string): boolean {
  if (!hexColor || hexColor.toLowerCase() === '#ffffff') return false;
  if (!hexColor.startsWith('#')) return false;

  const hex = hexColor.slice(1);
  let r: number;
  let g: number;
  let b: number;

  if (hex.length === 3) {
    r = parseInt(hex[0] + hex[0], 16);
    g = parseInt(hex[1] + hex[1], 16);
    b = parseInt(hex[2] + hex[2], 16);
  } else if (hex.length === 6) {
    r = parseInt(hex.slice(0, 2), 16);
    g = parseInt(hex.slice(2, 4), 16);
    b = parseInt(hex.slice(4, 6), 16);
  } else {
    return false;
  }

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return false;
  }

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 128;
}

export function resolveStripTextColors(
  backgroundColor: string,
  frameTextTheme?: FrameTextTheme
): { primary: string; secondary: string } {
  if (frameTextTheme === 'warm-dark') {
    return { primary: '#5C3A16', secondary: '#7C5329' };
  }
  if (frameTextTheme === 'light') {
    return { primary: '#ffffff', secondary: '#cccccc' };
  }
  if (frameTextTheme === 'dark') {
    return { primary: '#333333', secondary: '#666666' };
  }

  const isDark = isDarkHexColor(backgroundColor);
  return isDark
    ? { primary: '#ffffff', secondary: '#cccccc' }
    : { primary: '#333333', secondary: '#666666' };
}

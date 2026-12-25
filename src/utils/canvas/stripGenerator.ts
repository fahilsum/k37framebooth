import { PhotoData } from '../../hooks/usePhotoCapture';
import { PNG_FRAMES } from '../constants/frames';
import {
  computeStripLayout,
  DEFAULT_STRIP_OUTER_RADIUS,
  DEFAULT_STRIP_PHOTO_RADIUS,
  resolveStripTextColors,
} from './stripLayout';

interface GenerateStripOptions {
  photoWidth?: number;
  photoHeight?: number;
  borderLeft?: number;
  borderRight?: number;
  borderTop?: number;
  borderBottom?: number;
  gapBetweenPhotos?: number;
  outerCornerRadius?: number;
  photoCornerRadius?: number;
  backgroundColor?: string;
  watermarkText?: string;
  showCopyright?: boolean;
  copyrightYear?: number;
  pngFrameId?: string;
}

function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  ctx.beginPath();
  if (r === 0) {
    ctx.rect(x, y, width, height);
  } else {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
  }
  ctx.closePath();
}

export const generatePhotoStrip = async (
  photos: PhotoData[],
  options: GenerateStripOptions = {}
): Promise<string | null> => {
  try {
    if (!photos || photos.length === 0) {
      console.error('generatePhotoStrip: Tidak ada foto');
      return null;
    }

    // Default values (Ultra HD 1920 x 4240 px, 300 DPI ready)
    const {
      photoWidth = 1600,
      photoHeight = 1200,
      borderLeft = 160,
      borderRight = 160,
      borderTop = 160,
      borderBottom = 360,
      gapBetweenPhotos = 60,
      outerCornerRadius = DEFAULT_STRIP_OUTER_RADIUS,
      photoCornerRadius = DEFAULT_STRIP_PHOTO_RADIUS,
      backgroundColor = '#ffffff',
      watermarkText = 'K37',
      showCopyright = true,
      copyrightYear = new Date().getFullYear(),
      pngFrameId = 'none',
    } = options;

    // Validasi angka
    if (photoWidth <= 0 || photoHeight <= 0) {
      console.error('generatePhotoStrip: Ukuran foto tidak valid');
      return null;
    }

    const layout = computeStripLayout(photos.length, {
      photoWidth,
      photoHeight,
      borderLeft,
      borderRight,
      borderTop,
      borderBottom,
      gapBetweenPhotos,
      outerCornerRadius,
      photoCornerRadius,
    });
    const { canvasWidth, canvasHeight } = layout;

    // Validasi ukuran canvas
    if (canvasWidth > 8000 || canvasHeight > 12000) {
      console.error('generatePhotoStrip: Ukuran canvas terlalu besar');
      return null;
    }

    // Buat canvas
    const canvas = document.createElement('canvas');
    if (!canvas) {
      console.error('generatePhotoStrip: Gagal membuat canvas');
      return null;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('generatePhotoStrip: Gagal mendapatkan context canvas');
      return null;
    }

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Clip entire photo strip to rounded outer card so downloaded PNG has smooth transparent corners
    ctx.save();
    traceRoundedRect(ctx, 0, 0, canvasWidth, canvasHeight, layout.outerCornerRadius);
    ctx.clip();

    // Background
    try {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    } catch (bgError) {
      ctx.restore();
      console.error('generatePhotoStrip: Gagal mengisi background', bgError);
      return null;
    }

    // Load semua gambar
    const loadImage = (dataUrl: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        try {
          const img = new Image();

          const timeout = setTimeout(() => {
            reject(new Error('Timeout loading image'));
          }, 10000);

          img.onload = () => {
            clearTimeout(timeout);
            resolve(img);
          };

          img.onerror = (err) => {
            clearTimeout(timeout);
            reject(new Error(`Gagal load gambar: ${err}`));
          };

          img.src = dataUrl;
        } catch (loadError) {
          reject(loadError);
        }
      });
    };

    // Gambar setiap foto dengan sudut membulat halus
    for (let i = 0; i < photos.length; i++) {
      const slot = layout.slots[i];
      try {
        if (!photos[i] || !photos[i].dataUrl) {
          console.error(`generatePhotoStrip: Foto ke-${i} tidak valid`);
          continue;
        }

        const img = await loadImage(photos[i].dataUrl);

        if (!img || !img.width || !img.height) {
          console.error(`generatePhotoStrip: Gambar ke-${i} tidak valid`);
          continue;
        }

        try {
          // Center-Crop / Object-Cover untuk menjaga proporsi 4:3 pada semua perangkat
          const imgWidth = img.naturalWidth || img.width;
          const imgHeight = img.naturalHeight || img.height;
          const targetRatio = slot.width / slot.height;
          const sourceRatio = imgWidth / imgHeight;

          let sx = 0;
          let sy = 0;
          let sWidth = imgWidth;
          let sHeight = imgHeight;

          if (sourceRatio > targetRatio + 0.001) {
            sWidth = imgHeight * targetRatio;
            sx = (imgWidth - sWidth) / 2;
          } else if (sourceRatio < targetRatio - 0.001) {
            sHeight = imgWidth / targetRatio;
            sy = (imgHeight - sHeight) / 2;
          }

          ctx.save();
          traceRoundedRect(ctx, slot.x, slot.y, slot.width, slot.height, slot.radius);
          ctx.clip();
          ctx.drawImage(
            img,
            sx,
            sy,
            sWidth,
            sHeight,
            slot.x,
            slot.y,
            slot.width,
            slot.height
          );
          ctx.restore();
        } catch (drawError) {
          console.error(`generatePhotoStrip: Gagal menggambar foto ke-${i}`, drawError);
          ctx.save();
          traceRoundedRect(ctx, slot.x, slot.y, slot.width, slot.height, slot.radius);
          ctx.clip();
          ctx.fillStyle = '#cccccc';
          ctx.fillRect(slot.x, slot.y, slot.width, slot.height);
          ctx.fillStyle = '#666666';
          ctx.font = '20px Arial';
          ctx.fillText('Error', slot.x + slot.width / 2 - 24, slot.y + slot.height / 2);
          ctx.restore();
        }
      } catch (imgError) {
        console.error(`generatePhotoStrip: Gagal memproses foto ke-${i}`, imgError);
        ctx.save();
        traceRoundedRect(ctx, slot.x, slot.y, slot.width, slot.height, slot.radius);
        ctx.clip();
        ctx.fillStyle = '#ffcccc';
        ctx.fillRect(slot.x, slot.y, slot.width, slot.height);
        ctx.fillStyle = '#ff0000';
        ctx.font = '20px Arial';
        ctx.fillText('Error', slot.x + slot.width / 2 - 30, slot.y + slot.height / 2);
        ctx.restore();
      }
    }

    // ===== OVERLAY PNG FRAME =====
    const activeFrame =
      pngFrameId && pngFrameId !== 'none'
        ? PNG_FRAMES.find((f) => f.id === pngFrameId)
        : undefined;

    if (activeFrame?.file) {
      try {
        const frameImg = new Image();
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(
            () => reject(new Error('Timeout memuat aset frame')),
            8000
          );
          frameImg.onload = () => {
            clearTimeout(timer);
            resolve();
          };
          frameImg.onerror = (err) => {
            clearTimeout(timer);
            reject(err);
          };
          frameImg.src = activeFrame.file as string;
        });
        ctx.drawImage(frameImg, 0, 0, canvasWidth, canvasHeight);
      } catch (err) {
        console.warn('Gagal load frame PNG atau timeout, melanjutkan tanpa frame:', err);
      }
    }

    // ===== AREA BAWAH =====
    try {
      const bottomAreaY = canvasHeight - borderBottom + 80;
      const date = new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });

      const textColors = resolveStripTextColors(
        backgroundColor,
        activeFrame?.textTheme
      );

      // Teks utama (K37 Frame | tanggal)
      ctx.fillStyle = textColors.primary;
      ctx.font = 'bold 74px Arial';
      ctx.fillText(` K37 Frame | ${date}`, borderLeft, bottomAreaY + 80);

      // Copyright
      if (showCopyright) {
        ctx.fillStyle = textColors.secondary;
        ctx.font = 'bold 48px Arial';

        const watermark = `© ${copyrightYear} ${watermarkText}`;
        const watermarkWidth = ctx.measureText(watermark).width;

        ctx.fillText(
          watermark,
          canvasWidth - borderRight - watermarkWidth,
          bottomAreaY + 80
        );
      }
    } catch (textError) {
      console.error('generatePhotoStrip: Gagal menambahkan teks', textError);
    }

    ctx.restore();

    // Konversi ke data URL
    try {
      return canvas.toDataURL('image/png');
    } catch (dataUrlError) {
      console.error('generatePhotoStrip: Gagal konversi ke data URL', dataUrlError);
      return null;
    }
  } catch (error) {
    console.error('generatePhotoStrip: Error tidak terduga', error);
    return null;
  }
};

/**
 * Generate photo strip sebagai Blob murni untuk memori yang jauh lebih hemat (mencegah OOM crash pada browser mobile)
 */
export const generatePhotoStripBlob = async (
  photos: PhotoData[],
  options: GenerateStripOptions = {}
): Promise<Blob | null> => {
  const dataUrl = await generatePhotoStrip(photos, options);
  if (!dataUrl) return null;

  try {
    const res = await fetch(dataUrl);
    return await res.blob();
  } catch (err) {
    console.error('Gagal konversi ke Blob:', err);
    return null;
  }
};


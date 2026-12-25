import { useCallback, useRef, useState } from 'react';
import {
  FaceEffectsConfig,
  hasAnyMakeup,
} from '../utils/constants/arEffects';
import {
  NormalizedPoint,
  computeFaceMetrics,
} from '../utils/ar/faceGeometry';
import {
  drawAccessoryLayer,
  drawMakeupLayer,
} from '../utils/ar/faceEffectsRenderer';

export interface PhotoData {
  id: string;
  dataUrl: string;
  timestamp: number;
  filter?: string;
  stripBgColor?: string; // <-- HANYA background strip
  pngFrame?: string;
}

interface UsePhotoCaptureReturn {
  photos: (PhotoData | null)[];
  capturePhoto: (
    videoElement: HTMLVideoElement,
    filter?: string,
    stripBgColor?: string,
    pngFrame?: string,
    targetIndex?: number,
    isMirrored?: boolean,
    faceEffects?: FaceEffectsConfig,
    facesLandmarks?: NormalizedPoint[][]
  ) => Promise<string | null>;
  capturePhotoFromFile: (
    file: File,
    filter?: string,
    stripBgColor?: string,
    pngFrame?: string,
    targetIndex?: number
  ) => Promise<string | null>;
  removePhoto: (idOrIndex: string | number) => void;
  clearPhotos: () => void;
  maxPhotos: number;
  setMaxPhotos: (max: number) => void;
  // State filter & background strip
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  selectedStripBgColor: string;
  setSelectedStripBgColor: (color: string) => void;
  selectedPngFrame: string;
  setSelectedPngFrame: (frame: string) => void;
  nextAvailableSlot: number;
}

export const usePhotoCapture = (initialMaxPhotos: number = 3): UsePhotoCaptureReturn => {
  const [maxPhotos, setMaxPhotos] = useState<number>(initialMaxPhotos);
  const [photos, setPhotos] = useState<(PhotoData | null)[]>(() => Array(initialMaxPhotos).fill(null));

  // State untuk filter & background strip
  const [selectedFilter, setSelectedFilter] = useState<string>('none');
  const [selectedStripBgColor, setSelectedStripBgColor] = useState<string>('white');
  const [selectedPngFrame, setSelectedPngFrame] = useState<string>('none');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  const initCanvas = useCallback(() => {
    if (!canvasRef.current) {
      const canvas = document.createElement('canvas');
      canvasRef.current = canvas;
      ctxRef.current = canvas.getContext('2d');
    }
    return { canvas: canvasRef.current, ctx: ctxRef.current };
  }, []);

  // Cari slot kosong pertama
  const nextAvailableSlot = photos.findIndex(p => p === null);

  // Fungsi apply filter ke canvas
  const applyFilterToCanvas = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    filter: string
  ) => {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    switch (filter) {
      case 'retro-film':
      case 'sepia':
        // 90s Film / Analog Retro: contrast 1.22, saturation 0.85, brightness 1.05, subtle sepia 0.18
        for (let i = 0; i < data.length; i += 4) {
          let r = data[i], g = data[i + 1], b = data[i + 2];
          
          // Sepia tint halus (0.18)
          const tr = (0.393 * r) + (0.769 * g) + (0.189 * b);
          const tg = (0.349 * r) + (0.686 * g) + (0.168 * b);
          const tb = (0.272 * r) + (0.534 * g) + (0.131 * b);
          r = r * 0.82 + tr * 0.18;
          g = g * 0.82 + tg * 0.18;
          b = b * 0.82 + tb * 0.18;

          // Saturation 0.85 (faded film)
          const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          r = gray + (r - gray) * 0.85;
          g = gray + (g - gray) * 0.85;
          b = gray + (b - gray) * 0.85;

          // Contrast 1.22
          r = (r - 128) * 1.22 + 128;
          g = (g - 128) * 1.22 + 128;
          b = (b - 128) * 1.22 + 128;

          // Brightness 1.05
          r *= 1.05;
          g *= 1.05;
          b *= 1.05;

          data[i]     = Math.min(255, Math.max(0, r));
          data[i + 1] = Math.min(255, Math.max(0, g));
          data[i + 2] = Math.min(255, Math.max(0, b));
        }
        break;

      case 'grayscale':
        for (let i = 0; i < data.length; i += 4) {
          const lum = (data[i] * 0.299) + (data[i + 1] * 0.587) + (data[i + 2] * 0.114);
          data[i] = lum;
          data[i + 1] = lum;
          data[i + 2] = lum;
        }
        break;

      case 'haru-film':
      case 'vintage':
        // Haru Film: Korean clean cool-undertone, brightness 1.12, contrast 1.06, saturation 1.08
        for (let i = 0; i < data.length; i += 4) {
          let r = data[i], g = data[i + 1], b = data[i + 2];
        
          // Cool undertone tint: subtle blue lift
          b = Math.min(255, b * 1.06 + 4);
          r = r * 0.98;

          // Saturation 1.08
          const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          r = gray + (r - gray) * 1.08;
          g = gray + (g - gray) * 1.08;
          b = gray + (b - gray) * 1.08;

          // Contrast 1.06
          r = (r - 128) * 1.06 + 128;
          g = (g - 128) * 1.06 + 128;
          b = (b - 128) * 1.06 + 128;

          // Brightness 1.12
          r *= 1.12;
          g *= 1.12;
          b *= 1.12;
        
          data[i]     = Math.min(255, Math.max(0, r));
          data[i + 1] = Math.min(255, Math.max(0, g));
          data[i + 2] = Math.min(255, Math.max(0, b));
        }
        break;

      case 'cool':
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.min(255, data[i] * 0.9);
          data[i + 1] = Math.min(255, data[i + 1]);
          data[i + 2] = Math.min(255, data[i + 2] * 1.3);
        }
        break;

      case 'warm':
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.min(255, data[i] * 1.3);
          data[i + 1] = Math.min(255, data[i + 1]);
          data[i + 2] = Math.min(255, data[i + 2] * 0.9);
        }
        break;

      case 'noir':
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2];
          let gray = (r + g + b) / 3;
          gray = gray * 0.8 + (r * 0.2);
          gray = ((gray - 128) * 1.5) + 128;
          gray = gray * 0.8;
          data[i] = Math.min(255, Math.max(0, gray));
          data[i + 1] = Math.min(255, Math.max(0, gray));
          data[i + 2] = Math.min(255, Math.max(0, gray));
        }
        break;

      case 'dreamy':
        // Korean Soft Glow: brightness 1.15, contrast 0.96, saturation 1.10 (kulit glowing, tajam tanpa blur)
        for (let i = 0; i < data.length; i += 4) {
          let r = data[i], g = data[i + 1], b = data[i + 2];
        
          // Saturation 1.10
          const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          r = gray + (r - gray) * 1.10;
          g = gray + (g - gray) * 1.10;
          b = gray + (b - gray) * 1.10;

          // Contrast 0.96 (lembut)
          r = (r - 128) * 0.96 + 128;
          g = (g - 128) * 0.96 + 128;
          b = (b - 128) * 0.96 + 128;

          // Brightness 1.15 (glowing)
          r *= 1.15;
          g *= 1.15;
          b *= 1.15;
        
          data[i]     = Math.min(255, Math.max(0, r));
          data[i + 1] = Math.min(255, Math.max(0, g));
          data[i + 2] = Math.min(255, Math.max(0, b));
        }
        break;

      default:
        return imageData;
    }

    ctx.putImageData(imageData, 0, 0);
    return imageData;
  }, []);

  // Fungsi utama capture foto
  const capturePhoto = useCallback(async (
    videoElement: HTMLVideoElement,
    filter?: string,
    stripBgColor?: string,
    pngFrame?: string,
    targetIndex?: number,
    isMirrored: boolean = true,
    faceEffects?: FaceEffectsConfig,
    facesLandmarks?: NormalizedPoint[][]
  ): Promise<string | null> => {
    if (!videoElement || !videoElement.videoWidth) {
      console.error('Video element tidak valid');
      return null;
    }

    try {
      const { canvas, ctx } = initCanvas();
      if (!canvas || !ctx) {
        console.error('Gagal inisialisasi canvas');
        return null;
      }

      const vWidth = videoElement.videoWidth;
      const vHeight = videoElement.videoHeight;

      // Target aspect ratio 4:3 (standar slot photobooth 800 x 600)
      const targetRatio = 4 / 3;
      const sourceRatio = vWidth / vHeight;

      let sx = 0;
      let sy = 0;
      let sWidth = vWidth;
      let sHeight = vHeight;

      if (sourceRatio > targetRatio + 0.001) {
        // Video lebih lebar (misal 16:9 widescreen) -> ambil area tengah secara horizontal
        sWidth = vHeight * targetRatio;
        sx = (vWidth - sWidth) / 2;
      } else if (sourceRatio < targetRatio - 0.001) {
        // Video lebih tinggi/portrait (kamera HP vertikal) -> ambil area tengah secara vertikal
        sHeight = vWidth / targetRatio;
        sy = (vHeight - sHeight) / 2;
      }

      // Ukuran canvas: pertahankan ketajaman asli sensor kamera HD (min 1600x1200 untuk slot Ultra HD)
      const outWidth = Math.max(1600, Math.round(sWidth));
      const outHeight = Math.round(outWidth / targetRatio);

      canvas.width = outWidth;
      canvas.height = outHeight;

      // Gambar video dengan center-crop proporsional dan sinkronisasi mirror
      ctx.save();
      if (isMirrored) {
        ctx.translate(outWidth, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(
        videoElement,
        sx, sy, sWidth, sHeight,
        0, 0, outWidth, outHeight
      );
      ctx.restore();

      // Gambar makeup ringan sebelum filter warna agar blush & lip tint menyatu alami
      const metricsList =
        faceEffects && facesLandmarks && facesLandmarks.length > 0
          ? facesLandmarks
              .map((lm) =>
                computeFaceMetrics(lm, vWidth, vHeight, outWidth, outHeight, isMirrored)
              )
              .filter((m): m is NonNullable<typeof m> => m !== null)
          : [];

      if (faceEffects && hasAnyMakeup(faceEffects.makeup) && metricsList.length > 0) {
        for (const metrics of metricsList) {
          drawMakeupLayer(ctx, metrics, faceEffects.makeup);
        }
      }

      // Apply filter warna
      const activeFilter = filter !== undefined ? filter : selectedFilter;
      if (activeFilter !== 'none') {
        applyFilterToCanvas(ctx, outWidth, outHeight, activeFilter);
      }

      // Gambar aksesori 2D lucu di atas filter agar tetap tajam dan cerah
      if (faceEffects && faceEffects.accessory !== 'none' && metricsList.length > 0) {
        const now = Date.now();
        for (const metrics of metricsList) {
          drawAccessoryLayer(ctx, metrics, faceEffects.accessory, now);
        }
      }

      const dataUrl = canvas.toDataURL('image/png');

      const activeStripBgColor = stripBgColor !== undefined ? stripBgColor : selectedStripBgColor;
      const activePngFrame = pngFrame !== undefined ? pngFrame : selectedPngFrame;

      const newPhoto: PhotoData = {
        id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        dataUrl,
        timestamp: Date.now(),
        filter: activeFilter,
        stripBgColor: activeStripBgColor,
        pngFrame: activePngFrame
      };

      setPhotos(prev => {
        const next = [...prev];
        // Tentukan slot mana yang diisi
        let slotToFill = -1;
        if (targetIndex !== undefined && targetIndex >= 0 && targetIndex < maxPhotos) {
          slotToFill = targetIndex;
        } else {
          // Cari slot kosong pertama
          slotToFill = next.findIndex(p => p === null);
        }

        if (slotToFill !== -1) {
          next[slotToFill] = newPhoto;
        } else {
          // Jika penuh dan tidak spesifik, ganti slot terakhir
          next[maxPhotos - 1] = newPhoto;
        }
        return next;
      });

      return dataUrl;
    } catch (error) {
      console.error('Gagal capture foto:', error);
      return null;
    }
  }, [initCanvas, applyFilterToCanvas, maxPhotos, selectedFilter, selectedStripBgColor, selectedPngFrame]);

  // Alternatif unggah foto dari file lokal saat kamera tidak tersedia atau izin ditolak
  const capturePhotoFromFile = useCallback(async (
    file: File,
    filter?: string,
    stripBgColor?: string,
    pngFrame?: string,
    targetIndex?: number
  ): Promise<string | null> => {
    if (!file || !file.type.startsWith('image/')) {
      return null;
    }

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Gagal memuat gambar'));
        image.src = objectUrl;
      });

      const { canvas, ctx } = initCanvas();
      if (!canvas || !ctx) return null;

      const imgWidth = img.naturalWidth || img.width;
      const imgHeight = img.naturalHeight || img.height;
      const targetRatio = 4 / 3;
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

      const outWidth = 1600;
      const outHeight = 1200;
      canvas.width = outWidth;
      canvas.height = outHeight;

      ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, outWidth, outHeight);

      const activeFilter = filter !== undefined ? filter : selectedFilter;
      if (activeFilter !== 'none') {
        applyFilterToCanvas(ctx, outWidth, outHeight, activeFilter);
      }

      const dataUrl = canvas.toDataURL('image/png');
      const activeStripBgColor = stripBgColor !== undefined ? stripBgColor : selectedStripBgColor;
      const activePngFrame = pngFrame !== undefined ? pngFrame : selectedPngFrame;

      const newPhoto: PhotoData = {
        id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        dataUrl,
        timestamp: Date.now(),
        filter: activeFilter,
        stripBgColor: activeStripBgColor,
        pngFrame: activePngFrame,
      };

      setPhotos(prev => {
        const next = [...prev];
        let slotToFill = -1;
        if (targetIndex !== undefined && targetIndex >= 0 && targetIndex < maxPhotos) {
          slotToFill = targetIndex;
        } else {
          slotToFill = next.findIndex(p => p === null);
        }

        if (slotToFill !== -1) {
          next[slotToFill] = newPhoto;
        } else {
          next[maxPhotos - 1] = newPhoto;
        }
        return next;
      });

      return dataUrl;
    } catch {
      return null;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }, [initCanvas, applyFilterToCanvas, maxPhotos, selectedFilter, selectedStripBgColor, selectedPngFrame]);

  // Hapus foto di slot tertentu tanpa menggeser slot lain
  const removePhoto = useCallback((idOrIndex: string | number) => {
    setPhotos(prev => {
      return prev.map((photo, index) => {
        if (typeof idOrIndex === 'number' && index === idOrIndex) {
          return null;
        }
        if (photo && photo.id === idOrIndex) {
          return null;
        }
        return photo;
      });
    });
  }, []);

  const clearPhotos = useCallback(() => {
    setPhotos(Array(maxPhotos).fill(null));
  }, [maxPhotos]);

  return {
    photos,
    capturePhoto,
    capturePhotoFromFile,
    removePhoto,
    clearPhotos,
    maxPhotos,
    setMaxPhotos,
    // State filter & background strip
    selectedFilter,
    setSelectedFilter,
    selectedStripBgColor,
    setSelectedStripBgColor,
    selectedPngFrame,
    setSelectedPngFrame,
    nextAvailableSlot
  };
};

export default usePhotoCapture;
import { useCallback, useRef, useState } from 'react';

export interface PhotoData {
  id: string;
  dataUrl: string;
  timestamp: number;
  filter?: string;
  stripBgColor?: string; // <-- HANYA background strip
  pngFrame?: string;
}

interface UsePhotoCaptureReturn {
  photos: PhotoData[];
  capturePhoto: (videoElement: HTMLVideoElement, filter?: string, stripBgColor?: string, pngFrame?: string) => Promise<string | null>;
  removePhoto: (id: string) => void;
  clearPhotos: () => void;
  maxPhotos: number;
  setMaxPhotos: (max: number) => void;
  // State filter & background strip
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  selectedStripBgColor: string;
  setSelectedStripBgColor: (color: string) => void;
  selectedPngFrame: string; // <-- TAMBAH
  setSelectedPngFrame: (frame: string) => void; // <-- TAMBAH
}

export const usePhotoCapture = (initialMaxPhotos: number = 3): UsePhotoCaptureReturn => {
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [maxPhotos, setMaxPhotos] = useState<number>(initialMaxPhotos);

  // State untuk filter & background strip
  const [selectedFilter, setSelectedFilter] = useState<string>('none');
  const [selectedStripBgColor, setSelectedStripBgColor] = useState<string>('white');
  const [selectedPngFrame, setSelectedPngFrame] = useState<string>('none'); // <-- TAMBAH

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
      case 'sepia':
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          data[i] = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189));
          data[i + 1] = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168));
          data[i + 2] = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131));
        }
        break;

      case 'grayscale':
        for (let i = 0; i < data.length; i += 4) {
          // Luminance formula (lebih natural dan kontras dari sekadar rata-rata)
          const lum = (data[i] * 0.299) + (data[i + 1] * 0.587) + (data[i + 2] * 0.114);
          data[i] = lum;
          data[i + 1] = lum;
          data[i + 2] = lum;
        }
        break;

      case 'vintage':
        for (let i = 0; i < data.length; i += 4) {
          let r = data[i], g = data[i + 1], b = data[i + 2];
        
          // 1. Efek Sepia (0.5)
          // Rumus standar Sepia dikombinasikan dengan warna asli (lerp 50%)
          let tr = (0.393 * r) + (0.769 * g) + (0.189 * b);
          let tg = (0.349 * r) + (0.686 * g) + (0.168 * b);
          let tb = (0.272 * r) + (0.534 * g) + (0.131 * b);
          
          r = r * 0.5 + tr * 0.5;
          g = g * 0.5 + tg * 0.5;
          b = b * 0.5 + tb * 0.5;
        
          // 2. Contrast (1.2)
          // Rumus kontras yang benar: factor = (259 * (contrast + 255)) / (255 * (259 - contrast))
          // Untuk CSS 1.2, nilai 'contrast' di rumus ini adalah (1.2 - 1) * 255 = 51
          let contrastVal = 51; 
          let factor = (259 * (contrastVal + 255)) / (255 * (259 - contrastVal));
          
          r = (r - 128) * factor + 128;
          g = (g - 128) * factor + 128;
          b = (b - 128) * factor + 128;
        
          // 3. Brightness (0.9)
          r *= 0.9; 
          g *= 0.9; 
          b *= 0.9;
        
          // Final Clamping (Memastikan angka di range 0-255)
          data[i]     = Math.min(255, Math.max(0, r));
          data[i + 1] = Math.min(255, Math.max(0, g));
          data[i + 2] = Math.min(255, Math.max(0, b));
        }
        break;

      case 'cool':
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.min(255, data[i] * 0.9);     // R dikurangi
          data[i + 1] = Math.min(255, data[i + 1]);  // G tetap
          data[i + 2] = Math.min(255, data[i + 2] * 1.3); // B ditambah
        }
        break;

      case 'warm':
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.min(255, data[i] * 1.3);     // R ditambah
          data[i + 1] = Math.min(255, data[i + 1]);  // G tetap
          data[i + 2] = Math.min(255, data[i + 2] * 0.9); // B dikurangi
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
        // Pre-calculate constants untuk Hue Rotate (5 derajat)
        const angle = 5 * Math.PI / 180;
        const sinA = Math.sin(angle);
        const cosA = Math.cos(angle);
            
        // Matriks Hue Rotation (formula standar)
        const m1 = 0.213 + cosA * 0.787 - sinA * 0.213;
        const m2 = 0.715 - cosA * 0.715 - sinA * 0.715;
        const m3 = 0.072 - cosA * 0.072 + sinA * 0.928;
        const m4 = 0.213 - cosA * 0.213 + sinA * 0.143;
        const m5 = 0.715 + cosA * 0.285 + sinA * 0.140;
        const m6 = 0.072 - cosA * 0.072 - sinA * 0.283;
        const m7 = 0.213 - cosA * 0.213 - sinA * 0.787;
        const m8 = 0.715 - cosA * 0.715 + sinA * 0.715;
        const m9 = 0.072 + cosA * 0.928 + sinA * 0.072;
            
        const saturation = 1.1;
        const brightness = 1.3;
            
        for (let i = 0; i < data.length; i += 4) {
          let r = data[i], g = data[i + 1], b = data[i + 2];
        
          // --- 1. HUE ROTATE (5deg) ---
          let hr = r * m1 + g * m2 + b * m3;
          let hg = r * m4 + g * m5 + b * m6;
          let hb = r * m7 + g * m8 + b * m9;
        
          // --- 2. SATURATE (1.1) ---
          // Gunakan bobot luminance standar agar tidak "pink" atau "lebay"
          const gray = 0.2126 * hr + 0.7152 * hg + 0.0722 * hb;
          r = gray + (hr - gray) * saturation;
          g = gray + (hg - gray) * saturation;
          b = gray + (hb - gray) * saturation;
        
          // --- 3. BRIGHTNESS (1.3) ---
          r *= brightness;
          g *= brightness;
          b *= brightness;
        
          // Final Clamping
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
    pngFrame?: string // <-- TAMBAH PARAMETER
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

      const width = videoElement.videoWidth;
      const height = videoElement.videoHeight;
      canvas.width = width;
      canvas.height = height;

      // Gambar video
      ctx.save();
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoElement, 0, 0, width, height);
      ctx.restore();

      // Apply filter
      const activeFilter = filter !== undefined ? filter : selectedFilter;
      if (activeFilter !== 'none') {
        applyFilterToCanvas(ctx, width, height, activeFilter);
      }

      const dataUrl = canvas.toDataURL('image/png');

      // Simpan warna background strip (bukan di canvas, tapi di data photo)
      const activeStripBgColor = stripBgColor !== undefined ? stripBgColor : selectedStripBgColor;

      const activePngFrame = pngFrame !== undefined ? pngFrame : selectedPngFrame;

      const newPhoto: PhotoData = {
        id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        dataUrl,
        timestamp: Date.now(),
        filter: activeFilter,
        stripBgColor: activeStripBgColor,
        pngFrame: activePngFrame // <-- TAMBAH
      };

      setPhotos(prev => {
        const updated = [newPhoto, ...prev];
        if (updated.length > maxPhotos) {
          return updated.slice(0, maxPhotos);
        }
        return updated;
      });

      return dataUrl;
    } catch (error) {
      console.error('Gagal capture foto:', error);
      return null;
    }
  }, [initCanvas, applyFilterToCanvas, maxPhotos, selectedFilter, selectedStripBgColor]);

  const removePhoto = useCallback((id: string) => {
    setPhotos(prev => prev.filter(photo => photo.id !== id));
  }, []);

  const clearPhotos = useCallback(() => {
    setPhotos([]);
  }, []);

  return {
    photos,
    capturePhoto,
    removePhoto,
    clearPhotos,
    maxPhotos,
    setMaxPhotos,
    // State filter & background strip
    selectedFilter,
    setSelectedFilter,
    selectedStripBgColor,
    setSelectedStripBgColor,
    selectedPngFrame, // <-- TAMBAH
    setSelectedPngFrame // <-- TAMBAH
  };
};

export default usePhotoCapture;
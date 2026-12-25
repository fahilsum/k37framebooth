import { useCallback } from 'react';
import { PhotoData } from './usePhotoCapture';
import { generatePhotoStrip } from '../utils/canvas/stripGenerator';
import {
  DEFAULT_STRIP_OUTER_RADIUS,
  DEFAULT_STRIP_PHOTO_RADIUS,
} from '../utils/canvas/stripLayout';
import { STRIP_BG_COLORS } from '../utils/constants/frames';

interface UseDownloadReturn {
  downloadStrip: (photos: PhotoData[], stripBgColor?: string, pngFrame?: string, filename?: string) => Promise<{ success: boolean; error?: string }>;
  downloadSinglePhoto: (photo: PhotoData, filename?: string) => void;
}

export const useDownload = (): UseDownloadReturn => {
  const downloadStrip = useCallback(async (
    photos: PhotoData[],
    stripBgColor: string = 'white',
    pngFrame: string = 'none',
    filename?: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (photos.length === 0) {
      return { success: false, error: 'Belum ada foto untuk di-download' };
    }

    try {
      // Konversi bg color ID ke HEX
      const selectedBg = STRIP_BG_COLORS.find(c => c.id === stripBgColor);
      const bgHexColor = selectedBg?.color || '#ffffff';

      // Generate strip dengan options Ultra HD (1920 x 4240 px, 300 DPI) dan sudut membulat halus
      const dataUrl = await generatePhotoStrip(photos, {
        photoWidth: 1600,
        photoHeight: 1200,
        borderLeft: 160,
        borderRight: 160,
        borderTop: 160,
        borderBottom: 360,
        gapBetweenPhotos: 60,
        outerCornerRadius: DEFAULT_STRIP_OUTER_RADIUS,
        photoCornerRadius: DEFAULT_STRIP_PHOTO_RADIUS,
        backgroundColor: bgHexColor,
        watermarkText: 'K37',
        showCopyright: true,
        copyrightYear: new Date().getFullYear(),
        pngFrameId: pngFrame,
      });

      if (!dataUrl) {
        return { success: false, error: 'Gagal generate strip' };
      }

      // Format nama file: K37 Frame-DDMMYYYY-HHMMSS.png
      const today = new Date();
      const day = today.getDate().toString().padStart(2, '0');
      const month = (today.getMonth() + 1).toString().padStart(2, '0');
      const year = today.getFullYear();
      const hours = today.getHours().toString().padStart(2, '0');
      const minutes = today.getMinutes().toString().padStart(2, '0');
      const seconds = today.getSeconds().toString().padStart(2, '0');

      const defaultFilename = `K37 Frame-${day}${month}${year}-${hours}${minutes}${seconds}.png`;
      
      // Gunakan Blob ObjectURL alih-alih dataUrl mentah 20MB untuk mencegah OOM crash di mobile browser
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.download = filename || defaultFilename;
      link.href = objectUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Bersihkan URL object dari memori browser setelah unduhan dimulai
      setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 2000);

      return { success: true };
      
    } catch (error) {
      console.error('Gagal download strip:', error);
      return { success: false, error: 'Gagal mendownload strip. Coba lagi.' };
    }
  }, []);

  const downloadSinglePhoto = useCallback((
    photo: PhotoData,
    filename: string = `photostrip-${Date.now()}.png`
  ): { success: boolean; error?: string } => {
    try {
      fetch(photo.dataUrl)
        .then(res => res.blob())
        .then(blob => {
          const objectUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = filename;
          link.href = objectUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
        })
        .catch(() => {
          const link = document.createElement('a');
          link.download = filename;
          link.href = photo.dataUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        });
      return { success: true };
    } catch (error) {
      console.error('Gagal download single photo:', error);
      return { success: false, error: 'Gagal mengunduh foto' };
    }
  }, []);

  return {
    downloadStrip,
    downloadSinglePhoto
  };
};
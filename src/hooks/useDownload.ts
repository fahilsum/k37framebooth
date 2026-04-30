import { useCallback } from 'react';
import { PhotoData } from './usePhotoCapture';
import { generatePhotoStrip } from '../utils/canvas/stripGenerator';
import { STRIP_BG_COLORS, PNG_FRAMES } from '../utils/constants/frames'; // <-- IMPORT PNG_FRAMES

interface UseDownloadReturn {
  downloadStrip: (photos: PhotoData[], stripBgColor?: string, pngFrame?: string, filename?: string) => Promise<{ success: boolean; error?: string }>;
  downloadSinglePhoto: (photo: PhotoData, filename?: string) => void;
}

export const useDownload = (): UseDownloadReturn => {
  const downloadStrip = useCallback(async (
    photos: PhotoData[],
    stripBgColor: string = 'white',
    pngFrame: string = 'none',    // <-- TAMBAH PARAMETER
    filename?: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (photos.length === 0) {
      return { success: false, error: 'Belum ada foto untuk di-download' };
    }

    try {
      // Konversi bg color ID ke HEX
      const selectedBg = STRIP_BG_COLORS.find(c => c.id === stripBgColor);
      const bgHexColor = selectedBg?.color || '#ffffff';

      // Generate strip dengan options
      const dataUrl = await generatePhotoStrip(photos, {
        photoWidth: 800,
        photoHeight: 600,
        borderLeft: 80,
        borderRight: 80,
        borderTop: 80,
        borderBottom: 180,
        gapBetweenPhotos: 30,
        backgroundColor: bgHexColor,
        watermarkText: 'K37',
        showCopyright: true,
        copyrightYear: 2026,
        pngFrameId: pngFrame        // <-- KIRIM PNG FRAME KE GENERATOR
      });

      if (!dataUrl) {
        return { success: false, error: 'Gagal generate strip' };
      }

      // Format nama file (tambah nama frame kalau bukan 'none')
      const today = new Date();
      const day = today.getDate().toString().padStart(2, '0');
      const month = (today.getMonth() + 1).toString().padStart(2, '0');
      const year = today.getFullYear();
      const hours = today.getHours().toString().padStart(2, '0');
      const minutes = today.getMinutes().toString().padStart(2, '0');
      const seconds = today.getSeconds().toString().padStart(2, '0');

      // Cari nama frame untuk filename
      const frameName = pngFrame !== 'none' 
        ? PNG_FRAMES.find(f => f.id === pngFrame)?.name || ''
        : '';
      
      const baseFilename = `K37 Frame${frameName ? ` - ${frameName}` : ''}`;
      const defaultFilename = `${baseFilename}-${day}${month}${year}-${hours}${minutes}${seconds}.png`;
      
      const link = document.createElement('a');
      link.download = filename || defaultFilename;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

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
      const link = document.createElement('a');
      link.download = filename;
      link.href = photo.dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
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
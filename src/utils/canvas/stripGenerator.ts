import { PhotoData } from '../../hooks/usePhotoCapture';
import { PNG_FRAMES } from '../constants/frames'; // <-- IMPORT

interface GenerateStripOptions {
  photoWidth?: number;
  photoHeight?: number;
  borderLeft?: number;
  borderRight?: number;
  borderTop?: number;
  borderBottom?: number;
  gapBetweenPhotos?: number;
  backgroundColor?: string;
  watermarkText?: string;
  showCopyright?: boolean;
  copyrightYear?: number;
  pngFrameId?: string; // <-- TAMBAH PARAMETER
}

export const generatePhotoStrip = async (
  photos: PhotoData[],
  options: GenerateStripOptions = {}
): Promise<string | null> => {
    console.log('📦 generatePhotoStrip dipanggil dengan options:', options);
  try {
    if (!photos || photos.length === 0) {
      console.error('generatePhotoStrip: Tidak ada foto');
      return null;
    }

    // Default values
    const {
      photoWidth = 800,
      photoHeight = 600,
      borderLeft = 80,
      borderRight = 80,
      borderTop = 80,
      borderBottom = 180,
      gapBetweenPhotos = 30,
      backgroundColor = '#ffffff',
      watermarkText = 'K37',
      showCopyright = true,
      copyrightYear = new Date().getFullYear(),
      pngFrameId = 'none' // <-- TAMBAH DEFAULT
    } = options;

    // Validasi angka
    if (photoWidth <= 0 || photoHeight <= 0) {
      console.error('generatePhotoStrip: Ukuran foto tidak valid');
      return null;
    }

    // Hitung total tinggi canvas
    const totalPhotosHeight = (photos.length * photoHeight) + (gapBetweenPhotos * (photos.length - 1));
    const canvasWidth = photoWidth + borderLeft + borderRight;
    const canvasHeight = totalPhotosHeight + borderTop + borderBottom;

    // Validasi ukuran canvas
    if (canvasWidth > 5000 || canvasHeight > 5000) {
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

    // Background
    try {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    } catch (bgError) {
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

    // Gambar setiap foto
    for (let i = 0; i < photos.length; i++) {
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

        const y = borderTop + (i * (photoHeight + gapBetweenPhotos));
        
        try {
          ctx.drawImage(img, borderLeft, y, photoWidth, photoHeight);
        } catch (drawError) {
          console.error(`generatePhotoStrip: Gagal menggambar foto ke-${i}`, drawError);
          ctx.fillStyle = '#cccccc';
          ctx.fillRect(borderLeft, y, photoWidth, photoHeight);
          ctx.fillStyle = '#666666';
          ctx.font = '20px Arial';
          ctx.fillText('❌', borderLeft + (photoWidth/2) - 10, y + (photoHeight/2));
        }

      } catch (imgError) {
        console.error(`generatePhotoStrip: Gagal memproses foto ke-${i}`, imgError);
        
        const y = borderTop + (i * (photoHeight + gapBetweenPhotos));
        ctx.fillStyle = '#ffcccc';
        ctx.fillRect(borderLeft, y, photoWidth, photoHeight);
        ctx.fillStyle = '#ff0000';
        ctx.font = '20px Arial';
        ctx.fillText('Error', borderLeft + (photoWidth/2) - 30, y + (photoHeight/2));
      }
    }

    // ===== OVERLAY PNG FRAME =====
    if (pngFrameId && pngFrameId !== 'none') {
      const frameData = PNG_FRAMES.find(f => f.id === pngFrameId);
      if (frameData?.file) {
        try {
          const frameImg = new Image();
          frameImg.src = frameData.file;
          await new Promise((resolve, reject) => {
            frameImg.onload = resolve;
            frameImg.onerror = reject;
          });
          // Gambar frame di atas foto
          ctx.drawImage(frameImg, 0, 0, canvasWidth, canvasHeight);
          console.log(`Frame PNG applied: ${pngFrameId}`);
        } catch (err) {
          console.error('Gagal load frame PNG:', err);
        }
      }
    }

    // ===== AREA BAWAH =====
    try {
      const bottomAreaY = canvasHeight - borderBottom + 40;
      const date = new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
      
      // Fungsi deteksi background gelap/terang
      const isDarkBackground = (hexColor: string): boolean => {
        if (!hexColor || hexColor === '#ffffff') return false;
        
        try {
          let r, g, b;
          if (hexColor.startsWith('#')) {
            const hex = hexColor.substring(1);
            if (hex.length === 3) {
              r = parseInt(hex[0] + hex[0], 16);
              g = parseInt(hex[1] + hex[1], 16);
              b = parseInt(hex[2] + hex[2], 16);
            } else {
              r = parseInt(hex.substring(0, 2), 16);
              g = parseInt(hex.substring(2, 4), 16);
              b = parseInt(hex.substring(4, 6), 16);
            }
          } else {
            return false;
          }
          
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          return brightness < 128;
        } catch (e) {
          return false;
        }
      };
    
      const isDark = isDarkBackground(backgroundColor);
      
      // Teks utama (K37 Frame | tanggal)
      ctx.fillStyle = isDark ? '#ffffff' : '#333333';
      ctx.font = 'bold 37px Arial';
      ctx.fillText(` K37 Frame | ${date}`, borderLeft, bottomAreaY + 40);
    
      // Copyright
      if (showCopyright) {
        ctx.fillStyle = isDark ? '#cccccc' : '#666666';
        ctx.font = 'bold 24px Arial';
        
        const watermark = `© ${copyrightYear} ${watermarkText}`;
        const watermarkWidth = ctx.measureText(watermark).width;
        
        ctx.fillText(
          watermark, 
          canvasWidth - borderRight - watermarkWidth, 
          bottomAreaY + 40
        );
      }
    } catch (textError) {
      console.error('generatePhotoStrip: Gagal menambahkan teks', textError);
    }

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


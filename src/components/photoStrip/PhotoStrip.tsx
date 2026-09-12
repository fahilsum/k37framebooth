import React, { useEffect, useRef, useState } from 'react';
import { PhotoData } from '../../hooks/usePhotoCapture';
import { generatePhotoStrip } from '../../utils/canvas/stripGenerator';
import { STRIP_BG_COLORS } from '../../utils/constants/frames';

interface PhotoStripCanvasProps {
  photos: (PhotoData | null)[];
  maxPhotos?: number;
  onRemovePhoto?: (idOrIndex: string | number) => void;
  onClearPhotos?: () => void;
  selectedBgColor?: string;
  selectedPngFrame?: string;
  className?: string;
  activeSlotIndex?: number;
  onSelectSlot?: (index: number) => void;
}

export const PhotoStrip: React.FC<PhotoStripCanvasProps> = ({
  photos,
  maxPhotos = 3,
  onRemovePhoto,
  onClearPhotos,
  selectedBgColor = 'white',
  selectedPngFrame = 'none',
  className = '',
  activeSlotIndex,
  onSelectSlot
}) => {
  const [renderedDataUrl, setRenderedDataUrl] = useState<string | null>(null);
  const renderRequestId = useRef(0);

  // Ambil data hex warna
  const getHexColor = () => {
    const found = STRIP_BG_COLORS.find(c => c.id === selectedBgColor);
    return found ? found.color : selectedBgColor.startsWith('#') ? selectedBgColor : '#ffffff';
  };

  const filledCount = photos.filter((p): p is PhotoData => p !== null).length;

  // Placeholder kosong untuk kanvas jika slot belum terisi
  const placeholderPhotos: PhotoData[] = React.useMemo(() => {
    return Array.from({ length: maxPhotos }, (_, i) => {
      const existing = photos[i];
      if (existing) return existing;

      // Buat placeholder dataUrl warna netral Ultra HD (1600 x 1200)
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#2d3748'; // gray-800
        ctx.fillRect(0, 0, 1600, 1200);
        
        ctx.strokeStyle = '#4a5568';
        ctx.lineWidth = 8;
        ctx.setLineDash([32, 32]);
        ctx.strokeRect(40, 40, 1520, 1120);
        
        ctx.fillStyle = '#a0aec0';
        ctx.font = 'bold 128px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`Slot #${i + 1}`, 800, 540);
        
        ctx.font = '64px sans-serif';
        ctx.fillStyle = '#718096';
        ctx.fillText('Belum ada foto', 800, 680);
      }
      return {
        id: `empty-slot-${i}`,
        dataUrl: canvas.toDataURL('image/png'),
        timestamp: Date.now(),
        filter: 'none'
      };
    });
  }, [photos, maxPhotos]);

  // Render menggunakan canvas engine yang SAMA PERSIS dengan download
  useEffect(() => {
    let isMounted = true;
    const currentId = ++renderRequestId.current;

    const hexBg = getHexColor();

    generatePhotoStrip(placeholderPhotos, {
      photoWidth: 1600,
      photoHeight: 1200,
      borderLeft: 160,
      borderRight: 160,
      borderTop: 160,
      borderBottom: 360,
      gapBetweenPhotos: 60,
      backgroundColor: hexBg,
      pngFrameId: selectedPngFrame,
      showCopyright: true,
      watermarkText: 'K37'
    })
      .then(url => {
        if (isMounted && currentId === renderRequestId.current) {
          setRenderedDataUrl(url);
        }
      })
      .catch(err => {
        console.error('Error generating preview strip canvas:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [placeholderPhotos, selectedBgColor, selectedPngFrame]);

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-2 md:mb-3 px-1">
        <h3 className="text-base md:text-lg font-semibold flex items-center gap-1 md:gap-2 text-white drop-shadow-md">
          <span>🎞️</span> 
          <span className="hidden xs:inline">Photo Strip</span>
          <span className="text-xs md:text-sm font-normal opacity-80">
            ({filledCount}/{maxPhotos})
          </span>
        </h3>
        
        {filledCount > 0 && onClearPhotos && (
          <button
            onClick={onClearPhotos}
            className="text-[10px] md:text-xs text-white bg-red-500/80 hover:bg-red-500 px-2 py-1 rounded-full flex items-center gap-1 transition-all shadow-sm cursor-pointer"
            title="Hapus semua foto"
          >
            <span>🗑️</span>
            <span className="hidden xs:inline">Reset</span>
          </button>
        )}
      </div>

      {/* TAMPILAN KANVAS PREVIEW 1:1 DENGAN HASIL DOWNLOAD */}
      <div className="relative rounded-xl overflow-hidden shadow-2xl bg-black/20 border border-white/20">
        {renderedDataUrl ? (
          <img 
            src={renderedDataUrl} 
            alt="Photo Strip Preview" 
            className="w-full h-auto block rounded-xl select-none"
          />
        ) : (
          <div className="aspect-[1920/4240] w-full flex items-center justify-center bg-gray-900/50 rounded-xl">
            <span className="text-white/60 text-xs animate-pulse">Memuat Preview Strip HD...</span>
          </div>
        )}

        {/* OVERLAY INTERAKTIF SLOT FOTO (Untuk Menghapus / Memilih Slot) */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {Array.from({ length: maxPhotos }).map((_, index) => {
            const photo = photos[index];
            const isTarget = activeSlotIndex === index && !photo;

            // Perhitungan koordinat matematis persis sesuai kanvas Ultra HD (1920 x 4240)
            const totalWidth = 1920;
            const totalHeight = (maxPhotos * 1200) + ((maxPhotos - 1) * 60) + 160 + 360;
            const topPx = 160 + index * (1200 + 60);
            const topPct = (topPx / totalHeight) * 100;
            const heightPct = (1200 / totalHeight) * 100;
            const leftPct = (160 / totalWidth) * 100;
            const widthPct = (1600 / totalWidth) * 100;

            return (
              <div 
                key={index} 
                className={`absolute rounded-md transition-all ${
                  isTarget ? 'border-2 border-purple-400 pointer-events-auto shadow-md' : ''
                }`}
                style={{
                  top: `${topPct}%`,
                  left: `${leftPct}%`,
                  width: `${widthPct}%`,
                  height: `${heightPct}%`
                }}
              >
                {photo ? (
                  // Tombol Aksi saat hover pada foto yang sudah ada
                  <div className="absolute inset-0 pointer-events-auto group bg-black/0 hover:bg-black/40 transition-all rounded-md flex items-center justify-center opacity-0 hover:opacity-100">
                    <div className="absolute top-1.5 left-1.5 bg-black/75 text-white text-[9px] md:text-xs px-1.5 py-0.5 rounded backdrop-blur-sm">
                      Foto #{index + 1}
                    </div>

                    {onRemovePhoto && (
                      <button
                        onClick={() => onRemovePhoto(index)}
                        className="bg-red-500/90 hover:bg-red-600 text-white px-2.5 py-1 rounded-full text-xs flex items-center gap-1 shadow-lg transform hover:scale-110 transition cursor-pointer"
                        title={`Hapus foto di slot #${index + 1}`}
                      >
                        <span>🗑️</span>
                        <span className="text-[10px] font-semibold">Ulangi #{index + 1}</span>
                      </button>
                    )}
                  </div>
                ) : (
                  // Slot Kosong yang bisa diklik untuk fokus capture (tanpa badge teks)
                  <button
                    type="button"
                    onClick={() => onSelectSlot && onSelectSlot(index)}
                    className="absolute inset-0 pointer-events-auto w-full h-full cursor-pointer hover:bg-white/10 transition-all rounded-md"
                    title={`Klik untuk memilih slot #${index + 1}`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PhotoStrip;

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { PhotoData } from '../../hooks/usePhotoCapture';
import { generatePhotoStrip } from '../../utils/canvas/stripGenerator';
import {
  DEFAULT_STRIP_OUTER_RADIUS,
  DEFAULT_STRIP_PHOTO_RADIUS,
} from '../../utils/canvas/stripLayout';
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
  lastCapturedSlot?: number | null;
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
  lastCapturedSlot = null,
  onSelectSlot,
}) => {
  const [renderedDataUrl, setRenderedDataUrl] = useState<string | null>(null);
  const [renderVersion, setRenderVersion] = useState(0);
  const renderRequestId = useRef(0);

  const getHexColor = () => {
    const found = STRIP_BG_COLORS.find((c) => c.id === selectedBgColor);
    return found
      ? found.color
      : selectedBgColor.startsWith('#')
        ? selectedBgColor
        : '#ffffff';
  };

  const filledCount = photos.filter((p): p is PhotoData => p !== null).length;

  // Placeholder slot bergaya kertas studio Jepang agar pratinjau kosong tetap rapi
  const placeholderPhotos: PhotoData[] = React.useMemo(() => {
    return Array.from({ length: maxPhotos }, (_, i) => {
      const existing = photos[i];
      if (existing) return existing;

      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#F3F3EE';
        ctx.fillRect(0, 0, 1600, 1200);

        ctx.strokeStyle = '#D6D6CE';
        ctx.lineWidth = 6;
        ctx.setLineDash([24, 24]);
        ctx.strokeRect(48, 48, 1504, 1104);

        ctx.setLineDash([]);
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`0${i + 1}`, 800, 545);

        ctx.font = '500 56px sans-serif';
        ctx.fillStyle = '#71717A';
        ctx.fillText('Ketuk untuk pilih slot', 800, 675);
      }
      return {
        id: `empty-slot-${i}`,
        dataUrl: canvas.toDataURL('image/png'),
        timestamp: Date.now(),
        filter: 'none',
      };
    });
  }, [photos, maxPhotos]);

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
      outerCornerRadius: DEFAULT_STRIP_OUTER_RADIUS,
      photoCornerRadius: DEFAULT_STRIP_PHOTO_RADIUS,
      backgroundColor: hexBg,
      pngFrameId: selectedPngFrame,
      showCopyright: true,
      watermarkText: 'K37',
    })
      .then((url) => {
        if (isMounted && currentId === renderRequestId.current && url) {
          setRenderedDataUrl(url);
          setRenderVersion((v) => v + 1);
        }
      })
      .catch((err) => {
        console.error('Error generating preview strip canvas:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [placeholderPhotos, selectedBgColor, selectedPngFrame]);

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Header Panel Strip */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold tracking-tight text-studio-ink">
            Pratinjau Strip
          </h3>
          <p className="text-xs text-studio-subtle font-mono tabular-nums mt-0.5">
            {filledCount}/{maxPhotos} terisi · 1920 × 4240 px
          </p>
        </div>

        {filledCount > 0 && onClearPhotos && (
          <button
            type="button"
            onClick={onClearPhotos}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl border border-studio-border bg-studio-surface hover:bg-shutter-soft hover:border-shutter-border hover:text-shutter-hover text-studio-subtle text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            title="Hapus semua foto di strip"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Kanvas Pratinjau 1:1 HD */}
      <div className="mx-auto w-full max-w-[300px] lg:max-w-[320px]">
        <div className="relative rounded-xl overflow-hidden border border-studio-border/80 bg-transparent shadow-studio-lg">
          {renderedDataUrl ? (
            <img
              key={lastCapturedSlot !== null ? `capture-${renderVersion}` : 'strip-live'}
              src={renderedDataUrl}
              alt="Pratinjau Photo Strip K37 Frame Booth"
              referrerPolicy="no-referrer"
              className={`w-full h-auto block select-none ${
                lastCapturedSlot !== null ? 'animate-strip-reveal' : ''
              }`}
            />
          ) : (
            <div className="aspect-[1920/4240] w-full flex flex-col items-center justify-center bg-studio-muted text-studio-subtle gap-2 p-4 text-center">
              <div className="w-7 h-7 rounded-full border-2 border-studio-border border-t-shutter animate-spin" />
              <span className="text-xs font-medium">Menyiapkan pratinjau strip...</span>
            </div>
          )}

          {/* Overlay Interaktif Slot Foto */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {Array.from({ length: maxPhotos }).map((_, index) => {
              const photo = photos[index];
              const isTarget = activeSlotIndex === index && !photo;
              const isJustCaptured = lastCapturedSlot === index;

              const totalWidth = 1920;
              const totalHeight =
                maxPhotos * 1200 + (maxPhotos - 1) * 60 + 160 + 360;
              const topPx = 160 + index * (1200 + 60);
              const topPct = (topPx / totalHeight) * 100;
              const heightPct = (1200 / totalHeight) * 100;
              const leftPct = (160 / totalWidth) * 100;
              const widthPct = (1600 / totalWidth) * 100;

              return (
                <div
                  key={index}
                  className={`absolute rounded-[6px] overflow-hidden transition-all duration-200 ${
                    isJustCaptured
                      ? 'ring-2 ring-emerald-500 ring-offset-1'
                      : isTarget
                        ? 'ring-2 ring-shutter ring-offset-1'
                        : ''
                  }`}
                  style={{
                    top: `${topPct}%`,
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                    height: `${heightPct}%`,
                  }}
                >
                  {photo ? (
                    <div className="absolute inset-0 pointer-events-auto group bg-black/0 hover:bg-black/45 transition-colors duration-150 flex items-center justify-center">
                      <span className="absolute top-1.5 left-1.5 font-mono tabular-nums text-[10px] font-semibold bg-black/65 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        0{index + 1}
                      </span>

                      {onRemovePhoto && (
                        <>
                          {/* Tombol sentuh ringkas untuk mobile & tablet */}
                          <button
                            type="button"
                            onClick={() => onRemovePhoto(index)}
                            className="sm:hidden absolute top-1.5 right-1.5 w-8 h-8 rounded-lg bg-studio-ink/80 text-white flex items-center justify-center shadow cursor-pointer"
                            aria-label={`Ulangi foto slot ${index + 1}`}
                            title={`Ulangi slot #${index + 1}`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>

                          {/* Tombol hover desktop */}
                          <button
                            type="button"
                            onClick={() => onRemovePhoto(index)}
                            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-studio-surface hover:bg-shutter hover:text-white text-studio-ink text-xs font-semibold shadow-studio opacity-0 group-hover:opacity-100 transition-all duration-150 cursor-pointer whitespace-nowrap"
                            title={`Ulangi foto di slot #${index + 1}`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Ulangi #{index + 1}</span>
                          </button>
                        </>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectSlot?.(index)}
                      className="absolute inset-0 pointer-events-auto w-full h-full cursor-pointer hover:bg-shutter/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter"
                      aria-label={`Pilih slot ${index + 1} untuk jepretan berikutnya`}
                      title={`Klik untuk memilih slot #${index + 1}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoStrip;

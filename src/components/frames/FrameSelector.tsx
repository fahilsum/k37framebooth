import React, { useState } from 'react';
import { Ban, Check } from 'lucide-react';
import { STRIP_BG_COLORS, PNG_FRAMES } from '../../utils/constants/frames';

interface FrameSelectorProps {
  selectedBgColor: string;
  onSelectBgColor: (colorId: string) => void;
  selectedPngFrame: string;
  onSelectPngFrame: (frameId: string) => void;
  activeMode?: 'paper' | 'frame';
}

const DARK_BG_IDS = new Set([
  'dark-navy',
  'classic-maroon',
  'deep-black',
  'mocha-brown',
]);

export const FrameSelector: React.FC<FrameSelectorProps> = ({
  selectedBgColor,
  onSelectBgColor,
  selectedPngFrame,
  onSelectPngFrame,
  activeMode,
}) => {
  const [internalMode, setInternalMode] = useState<'paper' | 'frame'>('paper');
  const mode = activeMode ?? internalMode;

  return (
    <div>
      {!activeMode && (
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-studio-muted mb-4">
          <button
            type="button"
            onClick={() => setInternalMode('paper')}
            className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'paper'
                ? 'bg-studio-surface text-studio-ink shadow-sm'
                : 'text-studio-subtle hover:text-studio-ink'
            }`}
          >
            Warna Kertas
          </button>
          <button
            type="button"
            onClick={() => setInternalMode('frame')}
            className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'frame'
                ? 'bg-studio-surface text-studio-ink shadow-sm'
                : 'text-studio-subtle hover:text-studio-ink'
            }`}
          >
            Stiker Frame
          </button>
        </div>
      )}

      {mode === 'paper' ? (
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {STRIP_BG_COLORS.map((color) => {
              const isSelected = selectedBgColor === color.id;
              const isDark = DARK_BG_IDS.has(color.id);

              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => onSelectBgColor(color.id)}
                  aria-pressed={isSelected}
                  className={`group flex items-center gap-2.5 p-2.5 min-h-[52px] rounded-2xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
                    isSelected
                      ? 'border-shutter bg-shutter-soft/75 shadow-sm'
                      : 'border-studio-border bg-studio-surface hover:border-studio-ink/25 hover:bg-studio-canvas'
                  }`}
                  title={color.name}
                >
                  <span
                    className="w-7 h-7 rounded-xl border border-black/15 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: color.color }}
                  >
                    {isSelected && (
                      <Check
                        className={`w-3.5 h-3.5 stroke-[2.75] ${
                          isDark ? 'text-white' : 'text-studio-ink'
                        }`}
                      />
                    )}
                  </span>
                  <span className="text-xs font-semibold text-studio-ink truncate">
                    {color.name}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 pt-3.5 border-t border-studio-border text-xs text-studio-subtle">
            Warna teks tanggal dan watermark di bawah strip akan otomatis menyesuaikan agar tetap terbaca jelas.
          </p>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {PNG_FRAMES.map((frame) => {
              const isSelected = selectedPngFrame === frame.id;

              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => onSelectPngFrame(frame.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col items-center p-2.5 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
                    isSelected
                      ? 'border-shutter bg-shutter-soft/75 shadow-sm'
                      : 'border-studio-border bg-studio-surface hover:border-studio-ink/25 hover:bg-studio-canvas'
                  }`}
                  title={frame.name}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 z-10 w-5 h-5 rounded-full bg-shutter text-white flex items-center justify-center shadow-sm">
                      <Check className="w-3 h-3 stroke-[2.75]" />
                    </span>
                  )}

                  {frame.file ? (
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-studio-muted border border-studio-border/80 mb-2 p-1.5 flex items-center justify-center">
                      <img
                        src={frame.file}
                        alt={frame.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain transition-transform duration-150 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="w-full aspect-[3/4] rounded-xl bg-studio-muted border border-dashed border-studio-border mb-2 flex flex-col items-center justify-center gap-1.5 text-studio-subtle">
                      <Ban className="w-6 h-6" />
                      <span className="text-[11px] font-medium">Polos</span>
                    </div>
                  )}

                  <span className="text-xs font-semibold text-studio-ink text-center leading-snug line-clamp-1 w-full">
                    {frame.name}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 pt-3.5 border-t border-studio-border text-xs text-studio-subtle">
            Stiker frame diterapkan langsung ke pratinjau strip dan dapat diganti kapan saja sebelum mengunduh.
          </p>
        </div>
      )}
    </div>
  );
};

export default FrameSelector;
import React, { useState } from 'react';
import { STRIP_BG_COLORS, PNG_FRAMES } from '../../utils/constants/frames';

interface FrameSelectorProps {
  selectedBgColor: string;
  onSelectBgColor: (colorId: string) => void;
  selectedPngFrame: string;
  onSelectPngFrame: (frameId: string) => void;
}

export const FrameSelector: React.FC<FrameSelectorProps> = ({
  selectedBgColor,
  onSelectBgColor,
  selectedPngFrame,
  onSelectPngFrame
}) => {
  const [mode, setMode] = useState<'bg' | 'sticker'>('bg'); // <-- SWITCH STATE

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
      
      {/* Switch Button - 2 Mode Bersebelahan */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode('bg')}
          className={`
            flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all
            ${mode === 'bg' 
              ? 'bg-purple-500 text-white ring-2 ring-white/50' 
              : 'bg-white/20 text-white/80 hover:bg-white/30'}
          `}
        >
          <span className="flex items-center justify-center gap-2">
            <span>🎨</span> Warna Background
          </span>
        </button>
        
        <button
          onClick={() => setMode('sticker')}
          className={`
            flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all
            ${mode === 'sticker' 
              ? 'bg-purple-500 text-white ring-2 ring-white/50' 
              : 'bg-white/20 text-white/80 hover:bg-white/30'}
          `}
        >
          <span className="flex items-center justify-center gap-2">
            <span>🖼️</span> Stiker Frame
          </span>
        </button>
      </div>

      {/* Konten Berdasarkan Mode yang Dipilih */}
      {mode === 'bg' ? (
        /* Section Warna Background */
        <div>
          <p className="text-white/70 text-xs mb-2">Pilih warna kertas:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {STRIP_BG_COLORS.map((color) => (
              <button
                key={color.id}
                onClick={() => onSelectBgColor(color.id)}
                className={`
                  p-2 md:p-3 h-12 md:h-16 rounded-lg transition-all flex flex-col items-center justify-center
                  border border-black/10
                  ${selectedBgColor === color.id 
                    ? 'ring-2 ring-white scale-105 shadow-lg' 
                    : 'hover:scale-105 hover:ring-2 hover:ring-white/50'}
                `}
                style={{ backgroundColor: color.color }}
                title={color.name}
              >
                <span 
                  className="text-[8px] md:text-[10px] font-medium mt-1 text-center leading-tight"
                  style={{ 
                    color: ['dark-navy', 'classic-maroon', 'deep-black', 'mocha-brown'].includes(color.id) 
                      ? 'white' 
                      : '#1f2937' 
                  }}
                >
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Section Stiker Frame */
        <div>
          <p className="text-white/70 text-xs mb-2">Pilih hiasan stiker:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PNG_FRAMES.map((frame) => (
              <button
                key={frame.id}
                onClick={() => onSelectPngFrame(frame.id)}
                className={`
                  p-2 rounded-lg transition-all flex flex-col items-center
                  ${selectedPngFrame === frame.id 
                    ? 'ring-2 ring-purple-400 scale-105 shadow-lg bg-white/20' 
                    : 'hover:scale-105 hover:ring-2 hover:ring-white/30 bg-white/5'}
                `}
                title={frame.name}
              >
                {frame.file ? (
                  <div className="w-full aspect-[2/3] md:aspect-[3/4] rounded-md overflow-hidden bg-white/10 mb-1 p-1 flex items-center justify-center">
                    <img 
                      src={frame.file} 
                      alt={frame.name}
                      className="w-full h-full object-contain opacity-90 drop-shadow-md"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[2/3] md:aspect-[3/4] rounded-md bg-white/10 mb-1 flex items-center justify-center">
                    <span className="text-2xl">🚫</span>
                  </div>
                )}
                <span className="text-[10px] md:text-xs text-white/80">
                  {frame.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FrameSelector;
import React from 'react';
import { PhotoData } from '../../hooks/usePhotoCapture';
import { STRIP_BG_COLORS } from '../../utils/constants/frames';
import { PNG_FRAMES } from '../../utils/constants/frames';

interface PhotoStripProps {
  photos: PhotoData[];
  maxPhotos?: number;
  onRemovePhoto?: (id: string) => void;
  onClearPhotos?: () => void;
  selectedBgColor?: string;
  selectedPngFrame?: string;
  className?: string;
}

export const PhotoStrip: React.FC<PhotoStripProps> = ({
  photos,
  maxPhotos = 3,
  onRemovePhoto,
  onClearPhotos,
  selectedBgColor = 'white',
  selectedPngFrame = 'none',
  className = ''
}) => {
  const displayPhotos = [...photos];
  while (displayPhotos.length < maxPhotos) {
    displayPhotos.push(null as any);
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getStripBackgroundColor = () => {
    const selectedColor = STRIP_BG_COLORS.find(c => c.id === selectedBgColor);
    return selectedColor?.color || '#ffffff';
  };

  const stripBgColor = getStripBackgroundColor();
  const isDarkBg = ['dark-navy', 'classic-maroon'].includes(selectedBgColor);

  const getFrameUrl = () => {
    if (selectedPngFrame === 'none') return null;
    const frame = PNG_FRAMES.find(f => f.id === selectedPngFrame);
    return frame?.file || null;
  };

  const frameUrl = getFrameUrl();
  console.log('🖼️ selectedPngFrame:', selectedPngFrame);
  console.log('🖼️ frameUrl:', frameUrl);

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Header (Dikeluarkan dari area frame agar frame tidak ikut melar ke atas) */}
      <div className="flex justify-between items-center mb-2 md:mb-3 px-1">
        <h3 className="text-base md:text-lg font-semibold flex items-center gap-1 md:gap-2 text-white drop-shadow-md">
          <span>🎞️</span> 
          <span className="hidden xs:inline">Photo Strip</span>
          <span className="text-xs md:text-sm font-normal opacity-80">
            ({photos.length}/{maxPhotos})
          </span>
        </h3>
        
        {photos.length > 0 && onClearPhotos && (
          <button
            onClick={onClearPhotos}
            className="text-[10px] md:text-xs text-white bg-red-500/80 hover:bg-red-500 px-2 py-1 rounded-full flex items-center gap-1 transition-all shadow-sm"
            title="Hapus semua foto"
          >
            <span>🗑️</span>
            <span className="hidden xs:inline">Reset</span>
          </button>
        )}
      </div>

      {/* KOTAK KANVAS UTAMA (Background, Frame, Foto, Footer) */}
      <div 
        className="relative rounded-xl shadow-lg p-3 md:p-4 pb-4 md:pb-6"
        style={{ backgroundColor: stripBgColor }}
      >
        {/* PREVIEW FRAME PNG */}
        {frameUrl && (
          <div 
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              backgroundImage: `url(${frameUrl})`,
              backgroundSize: '100% 100%',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              borderRadius: '0.75rem',
            }}
          />
        )}

        {/* Strip Container */}
        <div className="relative space-y-2 md:space-y-3 mb-3 md:mb-4">
        {displayPhotos.map((photo, index) => (
          <div
            key={photo?.id || `placeholder-${index}`}
            className="relative group"
          >
            {photo ? (
              <>
                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 shadow-sm md:shadow-md">
                  <img
                    src={photo.dataUrl}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Overlay info - lebih kecil di mobile */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="absolute top-1 left-1 bg-black/50 text-white text-[8px] md:text-xs px-1 md:px-2 py-0.5 md:py-1 rounded-full backdrop-blur-sm">
                    #{index + 1}
                    {photo.filter !== 'none' && ` • ${photo.filter}`}
                  </div>
                  
                  {onRemovePhoto && (
                    <button
                      onClick={() => onRemovePhoto(photo.id)}
                      className="bg-red-500 text-white p-1 md:p-2 rounded-full hover:bg-red-600 transition transform hover:scale-110"
                      title="Hapus foto"
                    >
                      <span className="text-sm md:text-base">🗑️</span>
                    </button>
                  )}
                  
                  <div className="absolute bottom-1 right-1 bg-black/50 text-white text-[8px] md:text-xs px-1 md:px-2 py-0.5 md:py-1 rounded-full backdrop-blur-sm">
                    {formatTime(photo.timestamp)}
                  </div>
                </div>
              </>
            ) : (
              // Placeholder
                  <div 
                    className="aspect-[4/3] rounded-lg border-2 border-dashed flex items-center justify-center"
                style={{ 
                  borderColor: isDarkBg ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)',
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }}
              >
                <span 
                  className="text-xl md:text-2xl"
                  style={{ 
                    color: isDarkBg ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.3)' 
                  }}
                >
                  {index === 0 ? '①' : index === 1 ? '②' : '③'}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer strip */}
      {photos.length > 0 && (
        <div 
              className="relative border-t pt-2 md:pt-3 text-center z-20"
          style={{ 
            borderColor: isDarkBg ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'
          }}
        >
          <p 
            className="text-[10px] md:text-xs font-mono"
            style={{ 
              color: isDarkBg ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.5)'
            }}
          >
            {new Date().toLocaleDateString('id-ID', { 
              day: '2-digit', 
              month: '2-digit', 
              year: 'numeric' 
            })} • #K37Frame
          </p>
        </div>
      )}
      </div>
    </div>
  );
};

export default PhotoStrip;
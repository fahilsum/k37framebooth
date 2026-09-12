import React from 'react';
import { useDownload } from '../../hooks/useDownload';
import { PhotoData } from '../../hooks/usePhotoCapture';

interface DownloadButtonProps {
  photos: (PhotoData | null)[];
  maxPhotos?: number;
  stripBgColor?: string;
  pngFrame?: string;
  className?: string;
  onError?: (error: string) => void;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({ 
  photos, 
  maxPhotos = 3,
  stripBgColor = 'white',
  pngFrame = 'none',
  className = '',
  onError
}) => {
  const { downloadStrip } = useDownload();
  const validPhotos = photos.filter((p): p is PhotoData => p !== null);
  const isComplete = validPhotos.length >= maxPhotos;

  const handleDownload = async () => {
    if (!isComplete) return;
    const result = await downloadStrip(validPhotos, stripBgColor, pngFrame);
    
    if (!result.success && onError) {
      onError(result.error || 'Gagal download');
    } else if (!result.success) {
      alert(result.error || 'Gagal download');
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={!isComplete}
      className={`
        w-full py-3 rounded-xl font-semibold 
        transition-all duration-200 flex items-center justify-center gap-2
        ${isComplete 
          ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer' 
          : 'bg-gray-600/60 text-white/60 border border-white/10 cursor-not-allowed opacity-75'
        }
        ${className}
      `}
    >
      <span>💾</span>
      {isComplete 
        ? 'Download Photostrip (3/3)' 
        : `Lengkapi 3 Foto (${validPhotos.length}/${maxPhotos})`
      }
    </button>
  );
};

export default DownloadButton;
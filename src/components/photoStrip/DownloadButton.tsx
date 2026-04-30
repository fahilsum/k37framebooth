import React from 'react';
import { useDownload } from '../../hooks/useDownload';
import { PhotoData } from '../../hooks/usePhotoCapture';

interface DownloadButtonProps {
  photos: PhotoData[];
  stripBgColor?: string;
  pngFrame?: string;
  className?: string;
  onError?: (error: string) => void;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({ 
  photos, 
  stripBgColor = 'white',
  pngFrame = 'none',
  className = '',
  onError
}) => {
  const { downloadStrip } = useDownload();

  const handleDownload = async () => {
    // Kirim pngFrame juga
    const result = await downloadStrip(photos, stripBgColor, pngFrame);
    
    if (!result.success && onError) {
      onError(result.error || 'Gagal download');
    } else if (!result.success) {
      alert(result.error || 'Gagal download');
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={photos.length === 0}
      className={`
        w-full bg-gradient-to-r from-green-400 to-emerald-500 
        text-white py-3 rounded-xl font-semibold 
        shadow-lg hover:shadow-xl transform hover:scale-105 
        transition-all duration-200 flex items-center justify-center gap-2
        ${photos.length === 0 ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''}
        ${className}
      `}
    >
      <span>💾</span>
      Download Strip
    </button>
  );
};

export default DownloadButton;
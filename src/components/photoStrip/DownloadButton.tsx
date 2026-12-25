import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useDownload } from '../../hooks/useDownload';
import { PhotoData } from '../../hooks/usePhotoCapture';

interface DownloadButtonProps {
  photos: (PhotoData | null)[];
  maxPhotos?: number;
  stripBgColor?: string;
  pngFrame?: string;
  className?: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  photos,
  maxPhotos = 3,
  stripBgColor = 'white',
  pngFrame = 'none',
  className = '',
  onSuccess,
  onError,
}) => {
  const { downloadStrip } = useDownload();
  const [isDownloading, setIsDownloading] = useState(false);

  const validPhotos = photos.filter((p): p is PhotoData => p !== null);
  const isComplete = validPhotos.length >= maxPhotos;

  const handleDownload = async () => {
    if (!isComplete || isDownloading) return;
    setIsDownloading(true);
    try {
      const result = await downloadStrip(validPhotos, stripBgColor, pngFrame);
      if (result.success) {
        onSuccess?.();
      } else {
        onError?.(result.error || 'Gagal mengunduh photostrip. Silakan coba lagi.');
      }
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={!isComplete || isDownloading}
      className={`w-full px-5 py-3 min-h-[48px] rounded-xl font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter focus-visible:ring-offset-2 ${
        isComplete
          ? 'bg-studio-ink hover:bg-zinc-800 text-white shadow-studio cursor-pointer active:scale-[0.99]'
          : 'bg-studio-muted text-studio-subtle border border-studio-border cursor-not-allowed'
      } ${className}`}
    >
      {isDownloading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>Menyiapkan PNG HD...</span>
        </>
      ) : (
        <>
          <Download className="w-4 h-4 shrink-0" />
          <span className="tabular-nums">
            {isComplete
              ? 'Unduh Photostrip HD'
              : `Lengkapi Foto (${validPhotos.length}/${maxPhotos})`}
          </span>
        </>
      )}
    </button>
  );
};

export default DownloadButton;
import React, { useEffect } from 'react';
import { useCamera } from '../../hooks/useCamera';
import { FILTERS } from '../../utils/constants/filters';

interface CameraViewProps {
  selectedFilter?: string;
  children?: React.ReactNode;
}

export const CameraView: React.FC<CameraViewProps> = ({ 
  selectedFilter = 'none',
  children
}) => {
  const { 
    videoRef, 
    status, 
    error, 
    startCamera, 
    stopCamera,
    devices,
    selectedDeviceId
  } = useCamera();

  // Cari filter yang aktif
  const activeFilter = FILTERS.find(f => f.id === selectedFilter);

  // Auto start camera
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  // Tampilkan loading
  if (status === 'requesting') {
    return (
      <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-b-2 border-white mx-auto mb-3 md:mb-4"></div>
          <p className="text-sm md:text-base">Mengakses kamera...</p>
        </div>
      </div>
    );
  }

  // Tampilkan error
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 md:p-6 text-center">
        <span className="text-3xl md:text-4xl mb-2 block">📷</span>
        <h3 className="text-red-800 font-semibold mb-2 text-sm md:text-base">Kamera Tidak Tersedia</h3>
        <p className="text-red-600 text-xs md:text-sm mb-4 max-w-md mx-auto">{error}</p>
        
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button 
            onClick={() => startCamera(selectedDeviceId || undefined)}
            className="bg-red-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm hover:bg-red-700 transition"
          >
            Coba Lagi
          </button>
          
          {devices.length > 1 && (
            <button 
              onClick={() => {
                const currentIndex = devices.findIndex(d => d.deviceId === selectedDeviceId);
                const nextIndex = (currentIndex + 1) % devices.length;
                startCamera(devices[nextIndex].deviceId);
              }}
              className="bg-gray-800 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm hover:bg-gray-700 transition flex items-center gap-1.5"
            >
              <span>🔄</span> Pindah Kamera Lain
            </button>
          )}
        </div>
      </div>
    );
  }

  // Tampilkan placeholder
  if (status === 'idle' || status === 'stopped') {
    return (
      <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
        <div className="text-white text-center">
          <span className="text-5xl md:text-6xl mb-3 md:mb-4 block">📸</span>
          <p className="text-gray-400 mb-3 md:mb-4 text-sm md:text-base">Kamera belum aktif</p>
          <button 
            onClick={() => startCamera()}
            className="bg-purple-600 text-white px-5 md:px-6 py-1.5 md:py-2 rounded-full text-xs md:text-sm hover:bg-purple-700"
          >
            Mulai Kamera
          </button>
        </div>
      </div>
    );
  }

  // Tampilan kamera aktif
  return (
    <div className="relative">
      {/* Video */}
      <div className="bg-black rounded-lg overflow-hidden aspect-video relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{ 
            transform: 'scaleX(-1)',
            filter: activeFilter?.cssFilter || 'none'
          }}
        />
        
        {/* Device info - lebih kecil di mobile */}
        {devices.length > 0 && (
          <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black/50 text-white text-[10px] md:text-xs px-2 py-0.5 md:py-1 rounded-full backdrop-blur-sm max-w-[180px] md:max-w-none truncate">
            {devices.find(d => d.deviceId === selectedDeviceId)?.label || 'Kamera'}
          </div>
        )}

        {/* Filter indicator - lebih kecil di mobile */}
        {selectedFilter !== 'none' && (
          <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-purple-600/80 text-white text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded-full backdrop-blur-sm z-10">
            🎨 {activeFilter?.name}
          </div>
        )}

        {/* Overlay anak (seperti CountdownTimer) persis di dalam kotak video */}
        {children}
      </div>

      {/* Tombol Switch Kamera (muncul jika ada lebih dari 1 kamera) */}
      {devices.length > 1 && (
        <div className="mt-4 flex justify-center">
          <button 
            onClick={() => {
              const currentIndex = devices.findIndex(d => d.deviceId === selectedDeviceId);
              const nextIndex = (currentIndex + 1) % devices.length;
              startCamera(devices[nextIndex].deviceId);
            }}
            className="bg-white/20 hover:bg-white/30 transition backdrop-blur-sm text-white border border-white/30 rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 cursor-pointer relative z-10"
            title="Ganti Kamera"
          >
            <span className="text-lg">🔄</span>
            {devices.find(d => d.deviceId === selectedDeviceId)?.label || 'Ganti Kamera'}
          </button>
        </div>
      )}

      {/* Debug info - lebih kecil di mobile */}
      <div className="mt-2 text-[10px] md:text-xs text-white/60 text-center">
        Status: {status} | Device: {devices.length} tersedia
      </div>
    </div>
  );
};

export default CameraView;
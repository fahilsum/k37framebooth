import React, { useEffect, useRef } from 'react';
import { Camera, CameraOff, RefreshCw, SwitchCamera, Upload } from 'lucide-react';
import { useCamera } from '../../hooks/useCamera';
import {
  FaceTrackerStatus,
  useFaceTracker,
} from '../../hooks/useFaceTracker';
import { FILTERS } from '../../utils/constants/filters';
import {
  DEFAULT_FACE_EFFECTS,
  FaceEffectsConfig,
  hasAnyFaceEffect,
} from '../../utils/constants/arEffects';
import { NormalizedPoint } from '../../utils/ar/faceGeometry';

interface CameraViewProps {
  selectedFilter?: string;
  isMirrored?: boolean;
  isFlashing?: boolean;
  activeSlot?: number;
  isFull?: boolean;
  faceEffects?: FaceEffectsConfig;
  onCameraStatusChange?: (isActive: boolean) => void;
  onUploadPhoto?: (file: File) => void;
  onFaceLandmarksRefReady?: (ref: React.MutableRefObject<NormalizedPoint[][]>) => void;
  onFaceTrackerStateChange?: (status: FaceTrackerStatus, faceCount: number) => void;
  children?: React.ReactNode;
}

export const CameraView: React.FC<CameraViewProps> = ({
  selectedFilter = 'none',
  isMirrored = true,
  isFlashing = false,
  activeSlot = 0,
  isFull = false,
  faceEffects = DEFAULT_FACE_EFFECTS,
  onCameraStatusChange,
  onUploadPhoto,
  onFaceLandmarksRefReady,
  onFaceTrackerStateChange,
  children,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);

  const {
    videoRef,
    status,
    error,
    startCamera,
    stopCamera,
    devices,
    selectedDeviceId,
  } = useCamera();

  const isCameraActive = status === 'active';
  const isArActive = hasAnyFaceEffect(faceEffects);

  const {
    status: trackerStatus,
    faceCount,
    latestLandmarksRef,
  } = useFaceTracker({
    videoRef,
    overlayCanvasRef,
    isCameraActive,
    isMirrored,
    faceEffects,
  });

  const activeFilter = FILTERS.find((f) => f.id === selectedFilter);
  const currentDevice = devices.find((d) => d.deviceId === selectedDeviceId);

  useEffect(() => {
    startCamera(undefined, true);
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  useEffect(() => {
    onCameraStatusChange?.(isCameraActive);
  }, [isCameraActive, onCameraStatusChange]);

  useEffect(() => {
    onFaceLandmarksRefReady?.(latestLandmarksRef);
  }, [latestLandmarksRef, onFaceLandmarksRefReady]);

  useEffect(() => {
    onFaceTrackerStateChange?.(trackerStatus, faceCount);
  }, [trackerStatus, faceCount, onFaceTrackerStateChange]);

  const handleSwitchCamera = () => {
    if (devices.length <= 1) return;
    const currentIndex = devices.findIndex((d) => d.deviceId === selectedDeviceId);
    const nextIndex = (currentIndex + 1) % devices.length;
    startCamera(devices[nextIndex].deviceId);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onUploadPhoto) {
      onUploadPhoto(file);
    }
    event.target.value = '';
  };

  const hiddenFileInput = (
    <input
      ref={fileInputRef}
      type="file"
      accept="image/*"
      onChange={handleFileChange}
      className="hidden"
    />
  );

  if (status === 'requesting') {
    return (
      <div className="aspect-[4/3] w-full rounded-2xl bg-studio-muted border border-studio-border flex flex-col items-center justify-center p-6 text-center">
        {hiddenFileInput}
        <div className="w-10 h-10 rounded-full border-2 border-studio-border border-t-shutter animate-spin mb-4" />
        <p className="text-sm font-semibold text-studio-ink">
          Menyiapkan kamera studio...
        </p>
        <p className="text-xs text-studio-subtle mt-1">
          Izinkan akses kamera pada peramban jika diminta.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="aspect-[4/3] w-full rounded-2xl bg-shutter-soft/60 border border-shutter-border flex flex-col items-center justify-center p-6 text-center">
        {hiddenFileInput}
        <div className="w-12 h-12 rounded-2xl bg-studio-surface border border-shutter-border text-shutter flex items-center justify-center mb-4">
          <CameraOff className="w-6 h-6" />
        </div>
        <h3 className="font-display text-lg font-bold text-studio-ink mb-1.5">
          Kamera Tidak Tersedia
        </h3>
        <p className="text-xs sm:text-sm text-studio-subtle max-w-md mx-auto leading-relaxed mb-5">
          {error}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => startCamera(selectedDeviceId || undefined, false)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-sm font-semibold shadow-shutter transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Coba Lagi</span>
          </button>

          {onUploadPhoto && !isFull && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-studio-surface hover:bg-studio-muted text-studio-ink border border-studio-border text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              <span>Unggah Foto Slot #{activeSlot + 1}</span>
            </button>
          )}

          {devices.length > 1 && (
            <button
              type="button"
              onClick={handleSwitchCamera}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-studio-surface hover:bg-studio-muted text-studio-ink border border-studio-border text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <SwitchCamera className="w-4 h-4" />
              <span>Pindah Kamera</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (status === 'idle' || status === 'stopped') {
    return (
      <div className="aspect-[4/3] w-full rounded-2xl bg-studio-muted border border-studio-border flex flex-col items-center justify-center p-6 text-center">
        {hiddenFileInput}
        <div className="w-12 h-12 rounded-2xl bg-studio-surface border border-studio-border text-studio-ink flex items-center justify-center mb-4">
          <Camera className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-studio-ink mb-1">
          Kamera belum aktif
        </p>
        <p className="text-xs text-studio-subtle mb-5">
          Nyalakan kamera untuk mulai mengambil 3 foto strip Anda.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => startCamera(undefined, false)}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-sm font-semibold shadow-shutter transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            <span>Mulai Kamera</span>
          </button>

          {onUploadPhoto && !isFull && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-studio-surface hover:bg-studio-muted text-studio-ink border border-studio-border text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              <span>Unggah Foto</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-studio-ink border border-studio-border">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover transition-transform duration-150"
          style={{
            transform: isMirrored ? 'scaleX(-1)' : 'scaleX(1)',
            filter: activeFilter?.cssFilter || 'none',
          }}
        />

        {/* 2D AR & Lightweight Makeup Live Overlay Canvas */}
        <canvas
          ref={overlayCanvasRef}
          data-testid="ar-overlay-canvas"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-[5]"
        />

        {/* Delicate Japanese Studio Viewfinder Corner Reticles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 z-10">
          <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/65 rounded-tl-sm" />
          <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/65 rounded-tr-sm" />
          <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/65 rounded-bl-sm" />
          <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/65 rounded-br-sm" />
        </div>

        {/* Measured Bottom Scrim with Clean Unboxed Viewfinder Info */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-10 flex items-end justify-between px-4 pb-3 text-xs text-white/95">
          <div className="flex items-center gap-2 min-w-0 font-mono tabular-nums">
            <span className="font-semibold">
              {isFull ? '3/3 Lengkap' : `Slot 0${activeSlot + 1}`}
            </span>
            {selectedFilter !== 'none' && activeFilter && (
              <>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span className="font-sans font-medium truncate">
                  {activeFilter.name}
                </span>
              </>
            )}
            {isArActive && trackerStatus === 'loading' && (
              <>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span className="font-sans text-white/90 truncate">
                  Memuat sensor wajah...
                </span>
              </>
            )}
            {isArActive && trackerStatus === 'ready' && faceCount === 0 && (
              <>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span className="font-sans text-amber-200 truncate">
                  Arahkan wajah ke kamera
                </span>
              </>
            )}
            {isArActive && trackerStatus === 'error' && (
              <>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span className="font-sans text-rose-200 truncate">
                  Sensor wajah gagal dimuat
                </span>
              </>
            )}
            {!isArActive && (
              <>
                <span aria-hidden="true" className="text-white/50 hidden sm:inline">·</span>
                <span className="font-sans text-white/80 hidden sm:inline">
                  {isMirrored ? 'Cermin Aktif' : 'Orientasi Asli'}
                </span>
              </>
            )}
          </div>

          {devices.length > 1 && (
            <button
              type="button"
              onClick={handleSwitchCamera}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl bg-black/55 hover:bg-black/75 text-white text-xs font-medium backdrop-blur-sm border border-white/20 transition-colors duration-150 cursor-pointer shrink-0 max-w-[180px]"
              title="Ganti kamera perangkat"
            >
              <SwitchCamera className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {currentDevice?.label || 'Ganti Kamera'}
              </span>
            </button>
          )}
        </div>

        {/* Camera Shutter Flash Overlay */}
        {isFlashing && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 bg-white animate-studio-flash"
          />
        )}

        {/* Countdown Overlay */}
        {children}
      </div>
    </div>
  );
};

export default CameraView;
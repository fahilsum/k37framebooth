import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { CameraView } from '../components/camera/CameraView';
import { PhotoStrip } from '../components/photoStrip/PhotoStrip';
import { DownloadButton } from '../components/photoStrip/DownloadButton';
import { CountdownTimer } from '../components/camera/CountdownTimer';
import { FilterBar } from '../components/filters/FilterBar';
import { usePhotoCapture } from '../hooks/usePhotoCapture';
import { FrameSelector } from '../components/frames/FrameSelector';
import { TutorialPopup } from '../components/ui/TutorialPopup';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export const Home: React.FC = () => {
  const maxPhotosLimit = 3;
  const { 
    photos, 
    capturePhoto, 
    removePhoto, 
    clearPhotos,
    selectedFilter,
    setSelectedFilter,
    selectedStripBgColor,
    setSelectedStripBgColor,
    selectedPngFrame,
    setSelectedPngFrame,
    nextAvailableSlot
  } = usePhotoCapture(maxPhotosLimit);
  
  const [showCountdown, setShowCountdown] = useState(false);
  const [targetSlot, setTargetSlot] = useState<number | null>(null);
  const [showTutorial, setShowTutorial] = useState<boolean>(() => {
    try {
      return localStorage.getItem('k37_tutorial_seen') !== 'true';
    } catch {
      return true;
    }
  });

  const handleCloseTutorial = () => {
    setShowTutorial(false);
    try {
      localStorage.setItem('k37_tutorial_seen', 'true');
    } catch (e) {
      console.error('Failed to save tutorial status to localStorage:', e);
    }
  };

  const filledCount = photos.filter(Boolean).length;
  const isFull = filledCount >= maxPhotosLimit;

  // Slot aktif yang akan diisi
  const activeSlot = targetSlot !== null && photos[targetSlot] === null
    ? targetSlot
    : nextAvailableSlot !== -1
      ? nextAvailableSlot
      : 0;

  const handleCaptureClick = React.useCallback(() => {
    if (isFull) return;
    setShowCountdown(true);
  }, [isFull]);

  const handleCountdownComplete = React.useCallback(async () => {
    setShowCountdown(false);
    
    const video = document.querySelector('video');
    if (video) {
      const result = await capturePhoto(
        video, 
        selectedFilter, 
        selectedStripBgColor,
        selectedPngFrame,
        activeSlot
      );
      
      if (!result) {
        console.error('Gagal mengambil foto');
      } else {
        // Reset targetSlot jika sudah terisi
        setTargetSlot(null);
      }
    }
  }, [capturePhoto, selectedFilter, selectedStripBgColor, selectedPngFrame, activeSlot]);

  const handleCountdownCancel = React.useCallback(() => {
    setShowCountdown(false);
  }, []);

  const handleSelectSlot = (slotIndex: number) => {
    if (photos[slotIndex] === null) {
      setTargetSlot(slotIndex);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800 text-white selection:bg-pink-500 selection:text-white">
      {showTutorial && (
        <TutorialPopup onClose={handleCloseTutorial} />
      )}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 md:py-8">
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Kolom Kiri: Kamera & Filter */}
          <div className="lg:col-span-2 space-y-4 md:space-y-4">
            {/* Card Camera */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/20 shadow-2xl">
              {/* Header Card Kamera: Status Live & Tombol Panduan */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-white/90">Kamera Booth</span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTutorial(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-pink-200 hover:text-white font-medium transition cursor-pointer"
                  title="Buka panduan cara pakai"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Panduan</span>
                </button>
              </div>

              {/* CameraView dengan Countdown Overlay persis di dalam kotak video */}
              <CameraView selectedFilter={selectedFilter}>
                {showCountdown && (
                  <CountdownTimer 
                    duration={3}
                    onComplete={handleCountdownComplete}
                    onCancel={handleCountdownCancel}
                  />
                )}
              </CameraView>
              
              {/* Tombol Capture */}
              <div className="mt-4 md:mt-6 flex flex-col items-center justify-center gap-2">
                <button
                  onClick={handleCaptureClick}
                  disabled={showCountdown || isFull}
                  className={`
                    px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl 
                    font-bold text-lg md:text-xl shadow-lg
                    flex items-center gap-2 md:gap-3 border-2 transition-all duration-200
                    ${isFull 
                      ? 'bg-gray-500/60 text-white/70 border-gray-400/40 cursor-not-allowed' 
                      : showCountdown 
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-white/30 opacity-50 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-white/30 hover:scale-105 hover:shadow-xl cursor-pointer'
                    }
                  `}
                >
                  <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 5h3l2-3h6l2 3h3a2 2 0 012 2v11a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2z" />
                    <circle cx="12" cy="13" r="4" />
                    <circle cx="12" cy="13" r="2" />
                    <circle cx="12" cy="13" r="0.5" fill="currentColor" />
                  </svg>
                  {isFull 
                    ? 'Strip Sudah Penuh (3/3)' 
                    : `Ambil Foto Slot #${activeSlot + 1}`
                  }
                </button>

                {isFull && (
                  <p className="text-xs md:text-sm text-yellow-200/90 font-medium">
                    ✨ Foto sudah lengkap! Silakan download photostrip Anda.
                  </p>
                )}
              </div>
            </div>

            {/* Filter Bar */}
            <FilterBar 
              selectedFilter={selectedFilter}
              onSelectFilter={setSelectedFilter}
            />

            {/* Background Strip Selector */}
            <FrameSelector
              selectedBgColor={selectedStripBgColor}
              onSelectBgColor={setSelectedStripBgColor}
              selectedPngFrame={selectedPngFrame}
              onSelectPngFrame={setSelectedPngFrame}
            />
          </div>

          {/* Kolom Kanan: Photo Strip */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/20 shadow-2xl sticky top-20 md:top-28">
              <PhotoStrip
                photos={photos}
                maxPhotos={maxPhotosLimit}
                onRemovePhoto={removePhoto}
                onClearPhotos={clearPhotos}
                selectedBgColor={selectedStripBgColor}
                selectedPngFrame={selectedPngFrame}
                activeSlotIndex={!isFull ? activeSlot : undefined}
                onSelectSlot={handleSelectSlot}
              />
              
              <div className="mt-4">
                <DownloadButton 
                  photos={photos}
                  maxPhotos={maxPhotosLimit}
                  stripBgColor={selectedStripBgColor}
                  pngFrame={selectedPngFrame}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
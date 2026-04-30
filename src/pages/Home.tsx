import React, { useState } from 'react';
import { CameraView } from '../components/camera/CameraView';
import { PhotoStrip } from '../components/photoStrip/PhotoStrip';
import { DownloadButton } from '../components/photoStrip/DownloadButton';
import { CountdownTimer } from '../components/camera/CountdownTimer';
import { FilterBar } from '../components/filters/FilterBar';
import { usePhotoCapture } from '../hooks/usePhotoCapture';
import { FrameSelector } from '../components/frames/FrameSelector';
import { TutorialPopup } from '../components/ui/TutorialPopup';

export const Home: React.FC = () => {
  const { 
    photos, 
    capturePhoto, 
    removePhoto, 
    clearPhotos,
    selectedFilter,
    setSelectedFilter,
    selectedStripBgColor,
    setSelectedStripBgColor,
    selectedPngFrame,        // <-- TAMBAH
    setSelectedPngFrame      // <-- TAMBAH
  } = usePhotoCapture(3);
  
  const [showCountdown, setShowCountdown] = useState(false);
  const [showMenu, setShowMenu] = useState(false); // <-- untuk hamburger menu
  const [showTutorial, setShowTutorial] = useState(true); // <-- TAMBAH INI

  const handleCaptureClick = () => {
    setShowCountdown(true);
  };

  const handleCountdownComplete = async () => {
    setShowCountdown(false);
    
    const video = document.querySelector('video');
    if (video) {
      const result = await capturePhoto(
        video, 
        selectedFilter, 
        selectedStripBgColor,
        selectedPngFrame
      );
      
      if (!result) {
        console.error('Gagal mengambil foto');
      }
    }
  };

  const handleCountdownCancel = () => {
    setShowCountdown(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800">
      {showTutorial && (
        <TutorialPopup onClose={() => setShowTutorial(false)} />
      )}
      {/* Header dengan Hamburger Menu untuk Mobile */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-3xl md:text-4xl">📸</span>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white drop-shadow-lg">
                  K37 Frame Booth
                </h1>
                <p className="text-xs md:text-sm text-white/70 hidden sm:block">
                  Capture your joyful moments
                </p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <a href="/" className="text-white/80 hover:text-white transition text-sm">Home</a>
              <a href="/about" className="text-white/80 hover:text-white transition text-sm">About</a>
              <a href="/privacy-policy" className="text-white/80 hover:text-white transition text-sm">Privacy</a>
              <a href="/faq" className="text-white/80 hover:text-white transition text-sm">FAQ</a>
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              className="md:hidden text-white/80 hover:text-white p-2"
              onClick={() => setShowMenu(!showMenu)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {showMenu ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {showMenu && (
            <div className="md:hidden mt-3 py-2 border-t border-white/20">
              <a href="/" className="block py-2 text-white/80 hover:text-white transition">Home</a>
              <a href="/about" className="block py-2 text-white/80 hover:text-white transition">About</a>
              <a href="/privacy-policy" className="block py-2 text-white/80 hover:text-white transition">Privacy Policy</a>
              <a href="/faq" className="block py-2 text-white/80 hover:text-white transition">FAQ</a>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 md:py-8">
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Kolom Kiri: Kamera & Filter */}
          <div className="lg:col-span-2 space-y-4 md:space-y-4">
            {/* Card Camera */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/20 shadow-2xl">
              {/* CameraView dengan Countdown Overlay */}
              <div className="relative">
                <CameraView selectedFilter={selectedFilter} />
                
                {/* Countdown Timer */}
                {showCountdown && (
                  <div className="absolute inset-0 z-20">
                    <CountdownTimer 
                      duration={3}
                      onComplete={handleCountdownComplete}
                      onCancel={handleCountdownCancel}
                    />
                  </div>
                )}
              </div>
              
              {/* Tombol Capture - Lebih kecil di mobile */}
              <div className="mt-4 md:mt-6 flex justify-center">
                <button
                  onClick={handleCaptureClick}
                  disabled={showCountdown}
                  className={`
                    bg-gradient-to-r from-pink-500 to-purple-500 
                    text-white px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl 
                    font-bold text-lg md:text-xl shadow-lg hover:shadow-xl 
                    transform hover:scale-105 transition-all duration-200 
                    flex items-center gap-2 md:gap-3 border-2 border-white/30
                    ${showCountdown ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M4 5h3l2-3h6l2 3h3a2 2 0 012 2v11a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2z" />
                    <circle cx="12" cy="13" r="4" />
                    <circle cx="12" cy="13" r="2" />
                    <circle cx="12" cy="13" r="0.5" fill="white" />
                  </svg>
                  Start Capture
                </button>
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
              selectedPngFrame={selectedPngFrame}    // <-- TAMBAH
              onSelectPngFrame={setSelectedPngFrame}  // <-- TAMBAH
            />
          </div>

          {/* Kolom Kanan: Photo Strip */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/20 shadow-2xl sticky top-20 md:top-28">
              <PhotoStrip
                photos={photos}
                maxPhotos={3}
                onRemovePhoto={removePhoto}
                onClearPhotos={clearPhotos}
                selectedBgColor={selectedStripBgColor}
                selectedPngFrame={selectedPngFrame}
              />
              
              {photos.length > 0 && (
                <div className="mt-4">
                  <DownloadButton 
                    photos={photos}
                    stripBgColor={selectedStripBgColor}
                    pngFrame={selectedPngFrame}   // <-- PASTIKAN ADA
                   />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-6 md:mt-8 py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-white/40 text-xs md:text-sm">
          © 2026 | K37 Frame Booth • All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};
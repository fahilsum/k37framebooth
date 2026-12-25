import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  FlipHorizontal2,
  Frame,
  Palette,
  SlidersHorizontal,
  Smile,
  Timer,
} from 'lucide-react';
import { CameraView } from '../components/camera/CameraView';
import { CountdownTimer } from '../components/camera/CountdownTimer';
import { FilterBar } from '../components/filters/FilterBar';
import { FaceEffectsPanel } from '../components/ar/FaceEffectsPanel';
import { FrameSelector } from '../components/frames/FrameSelector';
import { PhotoStrip } from '../components/photoStrip/PhotoStrip';
import { DownloadButton } from '../components/photoStrip/DownloadButton';
import { TutorialPopup } from '../components/ui/TutorialPopup';
import { Toast, ToastMessage } from '../components/ui/Toast';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { usePhotoCapture } from '../hooks/usePhotoCapture';
import { FaceTrackerStatus } from '../hooks/useFaceTracker';
import { FILTERS } from '../utils/constants/filters';
import { PNG_FRAMES, STRIP_BG_COLORS } from '../utils/constants/frames';
import {
  DEFAULT_FACE_EFFECTS,
  FaceEffectsConfig,
  getActiveFaceEffectSummary,
} from '../utils/constants/arEffects';
import { NormalizedPoint } from '../utils/ar/faceGeometry';

type TimerOption = 3 | 5 | 10;
type CustomizeTab = 'filter' | 'face' | 'paper' | 'frame';

const TIMER_OPTIONS: TimerOption[] = [3, 5, 10];

export const Home: React.FC = () => {
  const maxPhotosLimit = 3;
  const {
    photos,
    capturePhoto,
    capturePhotoFromFile,
    removePhoto,
    clearPhotos,
    selectedFilter,
    setSelectedFilter,
    selectedStripBgColor,
    setSelectedStripBgColor,
    selectedPngFrame,
    setSelectedPngFrame,
    nextAvailableSlot,
  } = usePhotoCapture(maxPhotosLimit);

  const [showCountdown, setShowCountdown] = useState(false);
  const [targetSlot, setTargetSlot] = useState<number | null>(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [lastCapturedSlot, setLastCapturedSlot] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<CustomizeTab>('filter');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [faceEffects, setFaceEffects] = useState<FaceEffectsConfig>(() => ({
    accessory: DEFAULT_FACE_EFFECTS.accessory,
    makeup: { ...DEFAULT_FACE_EFFECTS.makeup },
  }));
  const [trackerStatus, setTrackerStatus] = useState<FaceTrackerStatus>('idle');
  const [detectedFaces, setDetectedFaces] = useState(0);
  const latestLandmarksRef = useRef<React.MutableRefObject<NormalizedPoint[][]> | null>(
    null
  );

  const [timerDuration, setTimerDuration] = useState<TimerOption>(() => {
    try {
      const saved = Number(localStorage.getItem('k37_timer_duration'));
      if (saved === 3 || saved === 5 || saved === 10) return saved;
    } catch {
      // ignore storage errors
    }
    return 3;
  });

  const [isMirrored, setIsMirrored] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('k37_camera_mirror');
      if (saved === 'false') return false;
    } catch {
      // ignore storage errors
    }
    return true;
  });

  useEffect(() => {
    try {
      localStorage.setItem('k37_timer_duration', String(timerDuration));
    } catch {
      // ignore storage errors
    }
  }, [timerDuration]);

  useEffect(() => {
    try {
      localStorage.setItem('k37_camera_mirror', String(isMirrored));
    } catch {
      // ignore storage errors
    }
  }, [isMirrored]);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'info') => {
      setToast({ id: Date.now(), message, type });
    },
    []
  );

  const filledCount = photos.filter(Boolean).length;
  const isFull = filledCount >= maxPhotosLimit;

  const activeSlot =
    targetSlot !== null && photos[targetSlot] === null
      ? targetSlot
      : nextAvailableSlot !== -1
        ? nextAvailableSlot
        : 0;

  const handleCaptureClick = useCallback(() => {
    if (isFull || showCountdown || !isCameraActive) return;
    setShowCountdown(true);
  }, [isFull, showCountdown, isCameraActive]);

  const handleCountdownComplete = useCallback(async () => {
    setShowCountdown(false);

    const video = document.querySelector('video');
    if (!video) {
      showToast('Kamera belum siap untuk mengambil foto.', 'error');
      return;
    }

    // Picu kilatan flash studio sesaat sebelum frame ditangkap
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 280);

    const capturedSlotIndex = activeSlot;
    const currentLandmarks = latestLandmarksRef.current?.current || [];
    const result = await capturePhoto(
      video,
      selectedFilter,
      selectedStripBgColor,
      selectedPngFrame,
      capturedSlotIndex,
      isMirrored,
      faceEffects,
      currentLandmarks
    );

    if (!result) {
      showToast('Gagal mengambil foto. Silakan coba lagi.', 'error');
      return;
    }

    setTargetSlot(null);
    setLastCapturedSlot(capturedSlotIndex);
    setTimeout(() => {
      setLastCapturedSlot((prev) => (prev === capturedSlotIndex ? null : prev));
    }, 850);

    const nextFilledCount = filledCount + (photos[capturedSlotIndex] ? 0 : 1);
    if (nextFilledCount >= maxPhotosLimit) {
      showToast('Semua 3 foto lengkap! Photostrip siap diunduh.', 'success');
    } else {
      showToast(`Foto slot #${capturedSlotIndex + 1} berhasil disimpan.`, 'success');
    }
  }, [
    activeSlot,
    capturePhoto,
    selectedFilter,
    selectedStripBgColor,
    selectedPngFrame,
    isMirrored,
    faceEffects,
    filledCount,
    photos,
    maxPhotosLimit,
    showToast,
  ]);

  const handleCountdownCancel = useCallback(() => {
    setShowCountdown(false);
  }, []);

  const handleUploadPhoto = useCallback(
    async (file: File) => {
      if (isFull) return;
      const capturedSlotIndex = activeSlot;
      const result = await capturePhotoFromFile(
        file,
        selectedFilter,
        selectedStripBgColor,
        selectedPngFrame,
        capturedSlotIndex
      );

      if (!result) {
        showToast('Gagal memuat foto yang dipilih. Gunakan file gambar yang valid.', 'error');
        return;
      }

      setTargetSlot(null);
      setLastCapturedSlot(capturedSlotIndex);
      setTimeout(() => {
        setLastCapturedSlot((prev) => (prev === capturedSlotIndex ? null : prev));
      }, 850);

      const nextFilledCount = filledCount + (photos[capturedSlotIndex] ? 0 : 1);
      if (nextFilledCount >= maxPhotosLimit) {
        showToast('Semua 3 foto lengkap! Photostrip siap diunduh.', 'success');
      } else {
        showToast(`Foto slot #${capturedSlotIndex + 1} berhasil diunggah.`, 'success');
      }
    },
    [
      isFull,
      activeSlot,
      capturePhotoFromFile,
      selectedFilter,
      selectedStripBgColor,
      selectedPngFrame,
      filledCount,
      photos,
      maxPhotosLimit,
      showToast,
    ]
  );

  const handleSelectSlot = useCallback(
    (slotIndex: number) => {
      if (photos[slotIndex] === null) {
        setTargetSlot(slotIndex);
      }
    },
    [photos]
  );

  const handleRemovePhoto = useCallback(
    (idOrIndex: string | number) => {
      removePhoto(idOrIndex);
      if (typeof idOrIndex === 'number') {
        setTargetSlot(idOrIndex);
        showToast(`Slot #${idOrIndex + 1} siap dijepret ulang.`, 'info');
      }
    },
    [removePhoto, showToast]
  );

  const handleClearPhotos = useCallback(() => {
    clearPhotos();
    setTargetSlot(0);
    showToast('Semua slot foto telah dibersihkan.', 'info');
  }, [clearPhotos, showToast]);

  const handleFaceLandmarksRefReady = useCallback(
    (ref: React.MutableRefObject<NormalizedPoint[][]>) => {
      latestLandmarksRef.current = ref;
    },
    []
  );

  const handleFaceTrackerStateChange = useCallback(
    (status: FaceTrackerStatus, count: number) => {
      setTrackerStatus(status);
      setDetectedFaces(count);
    },
    []
  );

  const activeFilterName =
    FILTERS.find((f) => f.id === selectedFilter)?.name || 'Normal';
  const activeBgName =
    STRIP_BG_COLORS.find((c) => c.id === selectedStripBgColor)?.name || 'White';
  const activeFrameName =
    PNG_FRAMES.find((f) => f.id === selectedPngFrame)?.name || 'Tanpa Frame';
  const activeFaceSummary = getActiveFaceEffectSummary(faceEffects);

  return (
    <div className="min-h-screen bg-studio-canvas text-studio-ink flex flex-col">
      {showTutorial && (
        <TutorialPopup onClose={() => setShowTutorial(false)} />
      )}

      <Header onOpenGuide={() => setShowTutorial(true)} />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Ringkasan Studio Ringkas di Atas */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-studio-ink">
              Studio Foto Strip
            </h1>
            <p className="text-xs sm:text-sm text-studio-subtle mt-1">
              Ambil 3 pose seru, hias sesuka hati, dan simpan instan.
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-studio-subtle">
            {isFull ? 'Sesi selesai (3/3)' : `Target berikutnya: Slot 0${activeSlot + 1}`}
          </p>
        </div>

        {/* Tata Letak Studio Split 2 Kolom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Kolom Kiri: Kamera Besar + Panel Kustomisasi */}
          <div className="lg:col-span-8 space-y-6">
            {/* Kartu Viewfinder & Kontrol Kamera */}
            <section
              aria-label="Ruang Kamera"
              className="bg-studio-surface rounded-3xl p-4 sm:p-6 border border-studio-border shadow-studio"
            >
              <div className="max-w-[700px] mx-auto">
                <CameraView
                  selectedFilter={selectedFilter}
                  isMirrored={isMirrored}
                  isFlashing={isFlashing}
                  activeSlot={activeSlot}
                  isFull={isFull}
                  faceEffects={faceEffects}
                  onCameraStatusChange={setIsCameraActive}
                  onUploadPhoto={handleUploadPhoto}
                  onFaceLandmarksRefReady={handleFaceLandmarksRefReady}
                  onFaceTrackerStateChange={handleFaceTrackerStateChange}
                >
                  {showCountdown && (
                    <CountdownTimer
                      duration={timerDuration}
                      onComplete={handleCountdownComplete}
                      onCancel={handleCountdownCancel}
                    />
                  )}
                </CameraView>
              </div>

              {/* Toolbar Kontrol Kamera & Tombol Shutter */}
              <div className="mt-5 pt-5 border-t border-studio-border flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                {/* Kontrol Timer & Cermin */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {/* Pilihan Durasi Timer */}
                  <div
                    role="group"
                    aria-label="Durasi timer hitung mundur"
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-studio-muted border border-studio-border/80"
                  >
                    <span className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 text-xs font-medium text-studio-subtle whitespace-nowrap">
                      <Timer className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Timer</span>
                    </span>
                    {TIMER_OPTIONS.map((sec) => {
                      const active = timerDuration === sec;
                      return (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => setTimerDuration(sec)}
                          disabled={showCountdown}
                          aria-pressed={active}
                          className={`px-3 py-1.5 min-h-[34px] rounded-lg font-mono tabular-nums text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
                            active
                              ? 'bg-studio-surface text-studio-ink shadow-sm'
                              : 'text-studio-subtle hover:text-studio-ink'
                          } ${showCountdown ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          {sec}d
                        </button>
                      );
                    })}
                  </div>

                  {/* Tombol Toggle Cermin Kamera */}
                  <button
                    type="button"
                    onClick={() => setIsMirrored((prev) => !prev)}
                    disabled={showCountdown}
                    aria-pressed={isMirrored}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] rounded-xl border text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
                      isMirrored
                        ? 'border-studio-ink bg-studio-ink text-white'
                        : 'border-studio-border bg-studio-surface text-studio-ink hover:bg-studio-muted'
                    } ${showCountdown ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title="Balik arah cermin kamera pada pratinjau dan hasil foto"
                  >
                    <FlipHorizontal2 className="w-4 h-4 shrink-0" />
                    <span>{isMirrored ? 'Cermin Aktif' : 'Cermin Mati'}</span>
                  </button>
                </div>

                {/* Tombol Shutter Utama */}
                <button
                  type="button"
                  onClick={handleCaptureClick}
                  disabled={showCountdown || isFull || !isCameraActive}
                  className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[48px] rounded-2xl text-sm sm:text-base font-bold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter focus-visible:ring-offset-2 ${
                    isFull || !isCameraActive
                      ? 'bg-studio-muted text-studio-subtle border border-studio-border cursor-not-allowed'
                      : showCountdown
                        ? 'bg-shutter/75 text-white cursor-not-allowed'
                        : 'bg-shutter hover:bg-shutter-hover text-white shadow-shutter active:scale-[0.98] cursor-pointer'
                  }`}
                >
                  <Camera className="w-5 h-5 shrink-0" />
                  <span className="tabular-nums">
                    {isFull
                      ? 'Strip Penuh (3/3)'
                      : showCountdown
                        ? 'Menghitung...'
                        : `Jepret Slot #${activeSlot + 1}`}
                  </span>
                </button>
              </div>
            </section>

            {/* Panel Kustomisasi Studio Bertab */}
            <section
              aria-label="Kustomisasi Gaya Foto"
              className="bg-studio-surface rounded-3xl p-4 sm:p-6 border border-studio-border shadow-studio"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-studio-border">
                <div
                  role="tablist"
                  aria-label="Kategori kustomisasi"
                  className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-studio-muted border border-studio-border/80 w-full sm:w-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'filter'}
                    onClick={() => setActiveTab('filter')}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'filter'
                        ? 'bg-studio-surface text-studio-ink shadow-sm'
                        : 'text-studio-subtle hover:text-studio-ink'
                    }`}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Filter</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'face'}
                    onClick={() => setActiveTab('face')}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'face'
                        ? 'bg-studio-surface text-studio-ink shadow-sm'
                        : 'text-studio-subtle hover:text-studio-ink'
                    }`}
                  >
                    <Smile className="w-4 h-4" />
                    <span>Efek Wajah</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'paper'}
                    onClick={() => setActiveTab('paper')}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'paper'
                        ? 'bg-studio-surface text-studio-ink shadow-sm'
                        : 'text-studio-subtle hover:text-studio-ink'
                    }`}
                  >
                    <Palette className="w-4 h-4" />
                    <span>Warna Kertas</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'frame'}
                    onClick={() => setActiveTab('frame')}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'frame'
                        ? 'bg-studio-surface text-studio-ink shadow-sm'
                        : 'text-studio-subtle hover:text-studio-ink'
                    }`}
                  >
                    <Frame className="w-4 h-4" />
                    <span>Stiker Frame</span>
                  </button>
                </div>

                {/* Metadata Gaya Aktif (Zero-Pill Text) */}
                <p
                  data-testid="active-style-summary"
                  className="text-xs text-studio-subtle truncate"
                >
                  {[activeFilterName, activeFaceSummary, activeBgName, activeFrameName]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>

              {activeTab === 'filter' ? (
                <FilterBar
                  selectedFilter={selectedFilter}
                  onSelectFilter={setSelectedFilter}
                />
              ) : activeTab === 'face' ? (
                <FaceEffectsPanel
                  value={faceEffects}
                  onChange={setFaceEffects}
                  trackerStatus={trackerStatus}
                  faceCount={detectedFaces}
                />
              ) : (
                <FrameSelector
                  selectedBgColor={selectedStripBgColor}
                  onSelectBgColor={setSelectedStripBgColor}
                  selectedPngFrame={selectedPngFrame}
                  onSelectPngFrame={setSelectedPngFrame}
                  activeMode={activeTab}
                />
              )}
            </section>
          </div>

          {/* Kolom Kanan (Sticky): Pratinjau Strip HD & Unduh */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-studio-surface rounded-3xl p-5 sm:p-6 border border-studio-border shadow-studio">
              <PhotoStrip
                photos={photos}
                maxPhotos={maxPhotosLimit}
                onRemovePhoto={handleRemovePhoto}
                onClearPhotos={handleClearPhotos}
                selectedBgColor={selectedStripBgColor}
                selectedPngFrame={selectedPngFrame}
                activeSlotIndex={!isFull ? activeSlot : undefined}
                lastCapturedSlot={lastCapturedSlot}
                onSelectSlot={handleSelectSlot}
              />

              <div className="mt-5 pt-5 border-t border-studio-border space-y-2.5">
                <DownloadButton
                  photos={photos}
                  maxPhotos={maxPhotosLimit}
                  stripBgColor={selectedStripBgColor}
                  pngFrame={selectedPngFrame}
                  onSuccess={() =>
                    showToast('Photostrip HD berhasil diunduh!', 'success')
                  }
                  onError={(err) => showToast(err, 'error')}
                />

                <p className="text-xs text-center text-studio-subtle leading-relaxed">
                  {isFull
                    ? 'Arahkan kursor atau ketuk slot foto untuk mengulang pose tertentu.'
                    : 'Klik slot kosong pada strip untuk menentukan urutan pose.'}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};

export default Home;
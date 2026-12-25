import React from 'react';
import { Ban, Check, RotateCcw } from 'lucide-react';
import {
  AR_ACCESSORIES,
  ArAccessoryId,
  BLUSH_OPTIONS,
  CHEEK_DETAIL_OPTIONS,
  DEFAULT_FACE_EFFECTS,
  FaceEffectsConfig,
  LIP_TINT_OPTIONS,
  MAKEUP_PRESETS,
  applyMakeupPreset,
  getMatchingMakeupPreset,
  hasAnyFaceEffect,
  hasAnyMakeup,
} from '../../utils/constants/arEffects';
import { FaceTrackerStatus } from '../../hooks/useFaceTracker';

interface FaceEffectsPanelProps {
  value: FaceEffectsConfig;
  onChange: (next: FaceEffectsConfig) => void;
  trackerStatus?: FaceTrackerStatus;
  faceCount?: number;
}

const AccessoryIllustration: React.FC<{ id: ArAccessoryId }> = ({ id }) => {
  switch (id) {
    case 'none':
      return <Ban className="w-5 h-5 text-studio-subtle" />;
    case 'cat-ears':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <path d="M6 26 L12 6 L22 22 Z" fill="#FFFDF9" stroke="#3F3F46" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M10 23 L13 11 L19 21 Z" fill="#FDA4AF" />
          <path d="M42 26 L36 6 L26 22 Z" fill="#FFFDF9" stroke="#3F3F46" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M38 23 L35 11 L29 21 Z" fill="#FDA4AF" />
          <path d="M21 28 Q24 25 27 28 L24 31 Z" fill="#FB7185" />
        </svg>
      );
    case 'bunny-ears':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <ellipse cx="17" cy="18" rx="5.5" ry="14" transform="rotate(-8 17 18)" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2" />
          <ellipse cx="17" cy="18" rx="2.8" ry="9.5" transform="rotate(-8 17 18)" fill="#FBCFE8" />
          <ellipse cx="30" cy="21" rx="5" ry="11" transform="rotate(10 30 21)" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2" />
          <ellipse cx="35" cy="11" rx="7" ry="4" transform="rotate(28 35 11)" fill="#FFFFFF" stroke="#3F3F46" strokeWidth="2" />
          <ellipse cx="35" cy="11" rx="4" ry="2" transform="rotate(28 35 11)" fill="#FBCFE8" />
        </svg>
      );
    case 'pink-bow':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <path d="M24 18 C14 7 6 12 8 20 C10 27 18 24 24 18 Z" fill="#FDA4AF" stroke="#9F1239" strokeWidth="2" />
          <path d="M24 18 C34 7 42 12 40 20 C38 27 30 24 24 18 Z" fill="#FDA4AF" stroke="#9F1239" strokeWidth="2" />
          <path d="M22 20 L15 32 L20 29 L23 33 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M26 20 L33 32 L28 29 L25 33 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="24" cy="18" r="3.6" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.8" />
        </svg>
      );
    case 'heart-glasses':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <path d="M13 26 C5 20 5 11 10 11 C12.5 11 13 13 13 13 C13 13 13.5 11 16 11 C21 11 21 20 13 26 Z" fill="#FFE4E6" stroke="#F43F5E" strokeWidth="2.3" />
          <path d="M35 26 C27 20 27 11 32 11 C34.5 11 35 13 35 13 C35 13 35.5 11 38 11 C43 11 43 20 35 26 Z" fill="#FFE4E6" stroke="#F43F5E" strokeWidth="2.3" />
          <path d="M20 16 Q24 13 28 16" fill="none" stroke="#F43F5E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'retro-glasses':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <circle cx="14" cy="18" r="8" fill="#FFFBEB" fillOpacity="0.6" stroke="#27272A" strokeWidth="2.2" />
          <circle cx="34" cy="18" r="8" fill="#FFFBEB" fillOpacity="0.6" stroke="#27272A" strokeWidth="2.2" />
          <path d="M22 17 Q24 14 26 17" fill="none" stroke="#27272A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 14 A5 5 0 0 1 14 12" fill="none" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'flower-crown':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <path d="M6 25 Q24 10 42 25" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
          <circle cx="12" cy="21" r="4.5" fill="#FDA4AF" />
          <circle cx="12" cy="21" r="1.8" fill="#FBBF24" />
          <circle cx="24" cy="16" r="5" fill="#FFFFFF" stroke="#E4E4DF" strokeWidth="1.2" />
          <circle cx="24" cy="16" r="2" fill="#F59E0B" />
          <circle cx="36" cy="21" r="4.5" fill="#FBCFE8" />
          <circle cx="36" cy="21" r="1.8" fill="#F43F5E" />
        </svg>
      );
    case 'bear-ears':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <circle cx="14" cy="18" r="8.5" fill="#B47B4C" stroke="#5C3A21" strokeWidth="2" />
          <circle cx="14" cy="18.5" r="4.5" fill="#F5DEC4" />
          <circle cx="34" cy="18" r="8.5" fill="#B47B4C" stroke="#5C3A21" strokeWidth="2" />
          <circle cx="34" cy="18.5" r="4.5" fill="#F5DEC4" />
        </svg>
      );
    case 'angel-halo':
      return (
        <svg viewBox="0 0 48 36" className="w-9 h-7" aria-hidden="true">
          <ellipse cx="24" cy="18" rx="14" ry="5" fill="none" stroke="#FBBF24" strokeWidth="3.5" />
          <ellipse cx="24" cy="18" rx="14" ry="5" fill="none" stroke="#FEF3C7" strokeWidth="1.2" />
          <path d="M7 11 L8.2 13.8 L11 15 L8.2 16.2 L7 19 L5.8 16.2 L3 15 L5.8 13.8 Z" fill="#F59E0B" />
          <path d="M41 20 L41.9 22.1 L44 23 L41.9 23.9 L41 26 L40.1 23.9 L38 23 L40.1 22.1 Z" fill="#FBBF24" />
        </svg>
      );
  }
};

export const FaceEffectsPanel: React.FC<FaceEffectsPanelProps> = ({
  value,
  onChange,
  trackerStatus = 'idle',
  faceCount = 0,
}) => {
  const activePreset = getMatchingMakeupPreset(value.makeup);
  const makeupEnabled = hasAnyMakeup(value.makeup);
  const anyEffectActive = hasAnyFaceEffect(value);

  const updateMakeup = (patch: Partial<FaceEffectsConfig['makeup']>) => {
    onChange({
      ...value,
      makeup: { ...value.makeup, ...patch },
    });
  };

  return (
    <div className="space-y-6">
      {/* Bagian 1: Aksesori 2D Lucu */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-bold text-studio-ink">
              Aksesori 2D Lucu
            </h3>
            <p className="text-xs text-studio-subtle mt-0.5">
              Mengikuti gerak dan kemiringan wajah secara langsung
            </p>
          </div>

          {anyEffectActive && (
            <button
              type="button"
              onClick={() =>
                onChange({
                  accessory: DEFAULT_FACE_EFFECTS.accessory,
                  makeup: { ...DEFAULT_FACE_EFFECTS.makeup },
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-xl border border-studio-border bg-studio-surface hover:bg-shutter-soft hover:border-shutter-border hover:text-shutter-hover text-xs font-semibold text-studio-subtle transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Efek</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {AR_ACCESSORIES.map((item) => {
            const isSelected = value.accessory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange({ ...value, accessory: item.id })}
                aria-pressed={isSelected}
                className={`relative flex flex-col items-center justify-center p-2.5 min-h-[82px] rounded-2xl border text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
                  isSelected
                    ? 'border-shutter bg-shutter-soft/75 shadow-sm'
                    : 'border-studio-border bg-studio-surface hover:border-studio-ink/25 hover:bg-studio-canvas'
                }`}
                title={item.description}
              >
                {isSelected && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-shutter text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
                <div className="w-10 h-8 flex items-center justify-center mb-1">
                  <AccessoryIllustration id={item.id} />
                </div>
                <span className="text-[11px] font-semibold text-studio-ink leading-snug w-full">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bagian 2: Efek Makeup Ringan */}
      <div className="pt-5 border-t border-studio-border space-y-4">
        <div>
          <h3 className="text-sm font-bold text-studio-ink">
            Makeup Ringan
          </h3>
          <p className="text-xs text-studio-subtle mt-0.5">
            Pilih paket cepat atau atur blush, lip tint, dan detail pipi sendiri
          </p>
        </div>

        {/* Preset Makeup Cepat */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {MAKEUP_PRESETS.map((preset) => {
            const isSelected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  onChange({
                    ...value,
                    makeup: applyMakeupPreset(preset.id),
                  })
                }
                aria-pressed={isSelected}
                className={`flex items-center gap-2 px-3 py-2.5 min-h-[44px] rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter ${
                  isSelected
                    ? 'border-shutter bg-shutter-soft/75 shadow-sm'
                    : 'border-studio-border bg-studio-surface hover:border-studio-ink/25 hover:bg-studio-canvas'
                }`}
                title={preset.description}
              >
                <span
                  aria-hidden="true"
                  className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: preset.swatch }}
                />
                <span className="text-xs font-semibold text-studio-ink truncate">
                  {preset.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Pengaturan Detail Blush, Lip Tint, Detail Pipi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          {/* Blush Pipi */}
          <div>
            <p className="text-xs font-semibold text-studio-ink mb-2">
              Blush Pipi
            </p>
            <div className="flex flex-wrap gap-1.5">
              {BLUSH_OPTIONS.map((opt) => {
                const active = value.makeup.blush === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateMakeup({ blush: opt.id })}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-xl border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-studio-ink bg-studio-ink text-white'
                        : 'border-studio-border bg-studio-surface text-studio-ink hover:bg-studio-muted'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: opt.color }}
                    />
                    <span>{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lip Tint */}
          <div>
            <p className="text-xs font-semibold text-studio-ink mb-2">
              Lip Tint
            </p>
            <div className="flex flex-wrap gap-1.5">
              {LIP_TINT_OPTIONS.map((opt) => {
                const active = value.makeup.lipTint === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateMakeup({ lipTint: opt.id })}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-xl border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-studio-ink bg-studio-ink text-white'
                        : 'border-studio-border bg-studio-surface text-studio-ink hover:bg-studio-muted'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: opt.color }}
                    />
                    <span>{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Pipi */}
          <div>
            <p className="text-xs font-semibold text-studio-ink mb-2">
              Detail Pipi
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CHEEK_DETAIL_OPTIONS.map((opt) => {
                const active = value.makeup.cheekDetail === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateMakeup({ cheekDetail: opt.id })}
                    aria-pressed={active}
                    className={`px-2.5 py-1.5 min-h-[36px] rounded-xl border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-studio-ink bg-studio-ink text-white'
                        : 'border-studio-border bg-studio-surface text-studio-ink hover:bg-studio-muted'
                    }`}
                  >
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Intensitas Makeup */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label
              htmlFor="makeup-intensity-slider"
              className="font-semibold text-studio-ink"
            >
              Intensitas Makeup
            </label>
            <span className="font-mono tabular-nums text-studio-subtle">
              {Math.round(value.makeup.intensity * 100)}%
            </span>
          </div>
          <input
            id="makeup-intensity-slider"
            type="range"
            min={30}
            max={100}
            step={5}
            disabled={!makeupEnabled}
            value={Math.round(value.makeup.intensity * 100)}
            onChange={(e) =>
              updateMakeup({ intensity: Number(e.target.value) / 100 })
            }
            className={`w-full h-2 rounded-lg appearance-none bg-studio-muted accent-shutter ${
              makeupEnabled ? 'cursor-pointer' : 'opacity-45 cursor-not-allowed'
            }`}
          />
        </div>
      </div>

      {/* Informasi Sensor Wajah (Unboxed Text) */}
      <p className="pt-3.5 border-t border-studio-border text-xs text-studio-subtle leading-relaxed">
        {!anyEffectActive
          ? 'Pilih aksesori 2D atau makeup di atas untuk mengaktifkan deteksi wajah lokal (mendukung hingga 2 wajah).'
          : trackerStatus === 'loading'
            ? 'Sedang memuat sensor wajah ringan di browser Anda...'
            : trackerStatus === 'error'
              ? 'Sensor wajah tidak dapat dimuat saat ini. Periksa koneksi internet untuk memuat model awal.'
              : trackerStatus === 'ready'
                ? faceCount > 0
                  ? `Sensor wajah aktif · ${faceCount} wajah terdeteksi · Efek ikut tersimpan ke strip HD.`
                  : 'Sensor wajah aktif · Arahkan wajah ke kamera agar efek terpasang otomatis.'
                : 'Nyalakan kamera untuk melihat pratinjau langsung aksesori 2D dan makeup.'}
      </p>
    </div>
  );
};

export default FaceEffectsPanel;

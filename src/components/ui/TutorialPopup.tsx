import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface TutorialPopupProps {
  onClose: () => void;
}

const GUIDE_STEPS = [
  {
    num: '01',
    title: 'Atur Timer & Cermin',
    desc: 'Pilih jeda hitung mundur 3, 5, atau 10 detik, lalu aktifkan atau matikan mode cermin sesuai kebutuhan pose atau tulisan.',
  },
  {
    num: '02',
    title: 'Pilih Filter, Efek Wajah & Frame',
    desc: 'Coba 8 filter warna, aksesori 2D lucu & makeup ringan di tab Efek Wajah, serta warna kertas dan pilihan bingkai stiker favorit Anda.',
  },
  {
    num: '03',
    title: 'Jepret 3 Pose Terbaik',
    desc: 'Tekan tombol Jepret Slot untuk memulai hitung mundur. Kilatan flash menandakan foto telah masuk ke pratinjau strip.',
  },
  {
    num: '04',
    title: 'Ulangi Slot Tertentu',
    desc: 'Ingin mengganti satu pose saja? Klik atau arahkan kursor pada slot foto di pratinjau kanan, lalu pilih Ulangi.',
  },
  {
    num: '05',
    title: 'Unduh Strip Ultra HD',
    desc: 'Setelah 3/3 foto terisi, tekan Unduh Photostrip HD untuk menyimpan hasil PNG 1920 × 4240 px secara instan.',
  },
];

export const TutorialPopup: React.FC<TutorialPopupProps> = ({ onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-studio-ink/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div
        className="w-full max-w-lg bg-studio-surface border border-studio-border rounded-3xl p-6 md:p-8 shadow-studio-lg animate-modal-enter relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-studio-border">
          <div>
            <p className="text-xs font-medium text-shutter mb-1">
              Cara Pakai Studio
            </p>
            <h2
              id="guide-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-studio-ink"
            >
              Panduan K37 Frame Booth
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-studio-border text-studio-subtle hover:text-studio-ink hover:bg-studio-muted transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter"
            aria-label="Tutup panduan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ol className="mt-5 space-y-4">
          {GUIDE_STEPS.map((item) => (
            <li key={item.num} className="flex items-start gap-3.5">
              <span className="font-mono text-xs font-semibold tabular-nums text-shutter bg-shutter-soft border border-shutter-border rounded-lg w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
                {item.num}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-studio-ink">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-studio-subtle leading-relaxed mt-0.5">
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-7 pt-5 border-t border-studio-border flex items-center justify-between gap-4">
          <p className="text-xs text-studio-subtle">
            100% lokal di browser · Foto tidak disimpan di server
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 min-h-[42px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-sm font-semibold shadow-shutter transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter focus-visible:ring-offset-2"
          >
            Mulai Memotret
          </button>
        </div>
      </div>
    </div>
  );
};

export default TutorialPopup;
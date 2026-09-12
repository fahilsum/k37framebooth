import React from 'react';
import { X } from 'lucide-react';

interface TutorialPopupProps {
  onClose: () => void;
}

export const TutorialPopup: React.FC<TutorialPopupProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl max-w-md w-full p-6 border border-white/20 shadow-2xl animate-fade-in relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            <span>📸</span> Panduan Photobooth
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
            aria-label="Tutup panduan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-3 text-white/85 text-xs md:text-sm">
          <p>✨ <strong>Ambil Foto</strong> → Tekan tombol jepret, tunggu hitungan 3 detik sampai foto masuk ke slot strip.</p>
          <p>🎨 <strong>Filter Warna</strong> → Pilih efek kamera favorit Anda (preview langsung terlihat di layar).</p>
          <p>🖼️ <strong>Frame Anime & Warna</strong> → Pilih latar strip atau pasang bingkai anime favorit Anda.</p>
          <p>🔄 <strong>Ganti Pose Tertentu</strong> → Ingin retake satu foto? Klik kartu foto slot tersebut dan jepret ulang.</p>
          <p>💾 <strong>Download Strip</strong> → Setelah 3 foto terisi, klik tombol unduh untuk menyimpan file PNG resolusi tinggi.</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white py-2.5 rounded-xl font-semibold shadow-lg transition transform active:scale-95"
        >
          Mengerti, Ayo Mulai!
        </button>
      </div>
    </div>
  );
};

export default TutorialPopup;
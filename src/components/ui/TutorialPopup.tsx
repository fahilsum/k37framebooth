import React from 'react';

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
        className="bg-white/10 backdrop-blur-md rounded-2xl max-w-md w-full p-6 border border-white/20 shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span>📸</span> Selamat Datang!
        </h2>
        
        <div className="space-y-3 text-white/80 text-sm">
          <p>✨ <strong>Start Capture</strong> → tunggu countdown 3 detik, lalu foto otomatis diambil</p>
          <p>🎨 <strong>Filter Warna</strong> → pilih efek sebelum jepret (preview langsung di kamera)</p>
          <p>🖼️ <strong>Frame Stiker</strong> → pilih frame yang disuka</p>
          <p>💾 <strong>Download Strip</strong> → setelah 3 foto, klik tombol hijau untuk unduh PNG</p>
          <p>🗑️ <strong>Reset</strong> → hapus semua foto dan mulai lagi</p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Mulai!
        </button>
      </div>
    </div>
  );
};

export default TutorialPopup;
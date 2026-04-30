import React from 'react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800">
      {/* Header dengan responsive menu */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-3xl md:text-4xl">📸</span>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white drop-shadow-lg">
                  K37 Frame Booth
                </h1>
                <p className="text-xs md:text-sm text-white/70">Tentang Pembuat</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/" className="text-white/80 hover:text-white transition text-sm">Home</Link>
              <Link to="/about" className="text-white/80 hover:text-white transition text-sm">About</Link>
              <Link to="/privacy-policy" className="text-white/80 hover:text-white transition text-sm">Privacy</Link>
              <Link to="/faq" className="text-white/80 hover:text-white transition text-sm">FAQ</Link>
            </div>

            {/* Mobile Menu Button (bisa ditambah jika perlu) */}
            <Link 
              to="/" 
              className="md:hidden bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-full text-sm transition"
            >
              ← Back
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-16">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl p-5 md:p-8 border border-white/20">
          
          {/* Profil */}
          <div className="text-center mb-6 md:mb-8">
            <div className="text-5xl md:text-7xl mb-3 md:mb-4">👨‍💻</div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">K37</h2>
            <p className="text-white/70 text-sm md:text-base">Creator & Developer</p>
          </div>

          {/* Info */}
          <div className="space-y-3 md:space-y-4 text-white/80 text-sm md:text-base">
            <p className="text-base md:text-lg">
              K37 Frame Booth adalah aplikasi photobooth sederhana yang dibuat untuk 
              mengabadikan momen-momen ceria dengan mudah dan cepat.
            </p>
            
            <div className="bg-white/5 rounded-xl p-3 md:p-4">
              <h3 className="font-semibold text-white mb-2 text-sm md:text-base">Teknologi yang digunakan:</h3>
              <ul className="list-disc list-inside space-y-1 text-white/70 text-xs md:text-sm">
                <li>React + TypeScript</li>
                <li>Tailwind CSS</li>
                <li>Vite</li>
                <li>WebRTC (kamera)</li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-3 md:p-4">
              <h3 className="font-semibold text-white mb-2 text-sm md:text-base">Kontak:</h3>
              <p className="text-xs md:text-sm mb-1">
                📧 Email: <a href="mailto:k37@example.com" className="text-pink-400 hover:underline">k37@example.com</a>
              </p>
              <p className="text-xs md:text-sm mb-1">
                🐦 Twitter: <a href="https://twitter.com/k37frame" target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">@k37frame</a>
              </p>
              <p className="text-xs md:text-sm">
                📷 Instagram: <a href="https://instagram.com/k37.booth" target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">@k37.booth</a>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/10">
            <p className="text-center text-white/40 text-xs md:text-sm mt-2">
              © {new Date().getFullYear()} | K37 Frame Booth • All Rights Reserved.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
import React from 'react';
import { Link } from 'react-router-dom';

export const FAQ: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-3xl md:text-4xl">📸</span>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white drop-shadow-lg">
                  K37 Frame Booth
                </h1>
                <p className="text-xs md:text-sm text-white/70">Pertanyaan Umum (FAQ)</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/" className="text-white/80 hover:text-white transition text-sm">Home</Link>
              <Link to="/about" className="text-white/80 hover:text-white transition text-sm">About</Link>
              <Link to="/privacy-policy" className="text-white/80 hover:text-white transition text-sm">Privacy</Link>
              <Link to="/faq" className="text-white/80 hover:text-white transition text-sm">FAQ</Link>
            </div>

            {/* Mobile Back Button */}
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
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl p-5 md:p-8 border border-white/20">
          
          {/* Judul */}
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">Frequently Asked Questions</h2>
          <p className="text-white/60 text-xs md:text-sm mb-6 md:mb-8">Pertanyaan yang sering diajukan</p>

          {/* Daftar FAQ */}
          <div className="space-y-4 md:space-y-6">
            
            {/* FAQ 1 */}
            <div className="bg-white/5 rounded-xl p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 flex items-start gap-2">
                <span className="text-pink-400">Q:</span> 
                <span>Apakah foto saya disimpan di server?</span>
              </h3>
              <p className="text-white/80 text-sm md:text-base ml-4 md:ml-6">
                <span className="text-green-400 font-medium">A:</span> Tidak. Semua foto hanya diproses 
                dan disimpan sementara di browser Anda. Foto tidak pernah dikirim ke server kami. 
                Begitu halaman ditutup, foto akan hilang.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-white/5 rounded-xl p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 flex items-start gap-2">
                <span className="text-pink-400">Q:</span> 
                <span>Bagaimana cara mengunduh photo strip?</span>
              </h3>
              <p className="text-white/80 text-sm md:text-base ml-4 md:ml-6">
                <span className="text-green-400 font-medium">A:</span> Setelah mengambil 3 foto, 
                tombol "Download Strip" akan muncul di bagian kanan. Klik tombol tersebut untuk 
                mengunduh photo strip dalam format PNG.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-white/5 rounded-xl p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 flex items-start gap-2">
                <span className="text-pink-400">Q:</span> 
                <span>Mengapa kamera tidak mau menyala?</span>
              </h3>
              <p className="text-white/80 text-sm md:text-base ml-4 md:ml-6">
                <span className="text-green-400 font-medium">A:</span> Pastikan Anda telah memberikan 
                izin akses kamera di browser. Jika sudah memberi izin tapi tetap tidak bisa, coba 
                refresh halaman atau periksa apakah kamera sedang dipakai aplikasi lain.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-white/5 rounded-xl p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 flex items-start gap-2">
                <span className="text-pink-400">Q:</span> 
                <span>Apakah bisa mengganti kamera?</span>
              </h3>
              <p className="text-white/80 text-sm md:text-base ml-4 md:ml-6">
                <span className="text-green-400 font-medium">A:</span> Ya. Jika perangkat Anda memiliki 
                lebih dari satu kamera, akan muncul tombol di bawah tampilan video. 
                Klik tombol tersebut untuk menukar kamera.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-white/5 rounded-xl p-4 md:p-6">
              <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 flex items-start gap-2">
                <span className="text-pink-400">Q:</span> 
                <span>Apakah saya bisa request stiker frame baru?</span>
              </h3>
              <p className="text-white/80 text-sm md:text-base ml-4 md:ml-6">
                <span className="text-green-400 font-medium">A:</span> Tentu saja! Jika Anda memiliki ide 
                atau desain stiker frame yang ingin ditambahkan, silakan hubungi kami melalui kontak email 
                atau sosial media yang tertera di bawah halaman ini.
              </p>
            </div>
          </div>

          {/* Masih ada pertanyaan? */}
          <div className="mt-6 md:mt-8 p-4 md:p-6 bg-white/5 rounded-xl text-center">
            <p className="text-white/80 text-sm md:text-base mb-2 md:mb-3">Masih ada pertanyaan?</p>
            <p className="text-white/60 text-xs md:text-sm">
              Hubungi kami di{' '}
              <a href="mailto:k37@example.com" className="text-pink-400 hover:underline">
                k37@example.com
              </a>
            </p>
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

export default FAQ;
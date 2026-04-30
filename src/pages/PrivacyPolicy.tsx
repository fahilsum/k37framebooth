import React from 'react';
import { Link } from 'react-router-dom';

export const PrivacyPolicy: React.FC = () => {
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
                <p className="text-xs md:text-sm text-white/70">Kebijakan Privasi</p>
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
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl p-5 md:p-8 border border-white/20">
          
          {/* Judul */}
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">Kebijakan Privasi</h2>
          <p className="text-white/60 text-xs md:text-sm mb-6 md:mb-8">Terakhir diperbarui: 21 Februari 2026</p>

          {/* Isi Privacy Policy */}
          <div className="space-y-4 md:space-y-6 text-white/80 text-sm md:text-base">
            
            {/* 1. Pendahuluan */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">1. Pendahuluan</h3>
              <p>
                K37 Frame Booth ("kami" atau "aplikasi") menghargai privasi Anda. 
                Kebijakan privasi ini menjelaskan bagaimana kami menangani informasi Anda saat 
                menggunakan aplikasi photobooth kami.
              </p>
            </section>

            {/* 2. Informasi yang Kami Kumpulkan */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">2. Informasi yang Kami Kumpulkan</h3>
              <div className="space-y-2">
                <p><span className="font-medium">a. Akses Kamera:</span> Aplikasi memerlukan akses kamera untuk mengambil foto. Foto hanya diproses di browser Anda dan tidak dikirim ke server kami.</p>
                <p><span className="font-medium">b. Foto:</span> Foto yang Anda ambil hanya disimpan sementara di memori browser dan akan hilang saat halaman ditutup.</p>
                <p><span className="font-medium">c. Data Penggunaan:</span> Kami tidak mengumpulkan data pribadi seperti nama, email, atau lokasi.</p>
              </div>
            </section>

            {/* 3. Penggunaan Informasi */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">3. Penggunaan Informasi</h3>
              <p>
                Informasi yang dikumpulkan hanya digunakan untuk:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Mengoperasikan fitur kamera dan pengambilan foto</li>
                <li>Membuat photo strip sesuai keinginan Anda</li>
                <li>Meningkatkan pengalaman pengguna</li>
              </ul>
            </section>

            {/* 4. Penyimpanan Data */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">4. Penyimpanan Data</h3>
              <p>
                Semua foto diproses dan disimpan secara lokal di perangkat Anda. 
                Kami tidak memiliki server penyimpanan, sehingga foto Anda tidak 
                pernah dikirim ke internet.
              </p>
            </section>

            {/* 5. Keamanan */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">5. Keamanan</h3>
              <p>
                Kami menggunakan teknologi keamanan standar industri untuk melindungi 
                informasi Anda. Namun, tidak ada metode transmisi melalui internet 
                yang 100% aman.
              </p>
            </section>

            {/* 6. Hak Pengguna */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">6. Hak Pengguna</h3>
              <p>
                Anda dapat:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Menghentikan akses kamera kapan saja</li>
                <li>Menghapus foto dengan tombol reset</li>
                <li>Menutup halaman untuk menghapus semua data</li>
              </ul>
            </section>

            {/* 7. Perubahan Kebijakan */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">7. Perubahan Kebijakan Privasi</h3>
              <p>
                Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. 
                Perubahan akan diumumkan melalui halaman ini.
              </p>
            </section>

            {/* 8. Kontak */}
            <section>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">8. Kontak</h3>
              <p>
                Jika ada pertanyaan tentang kebijakan privasi ini, hubungi kami di:
              </p>
              <div className="mt-2 bg-white/5 rounded-xl p-3 md:p-4">
                <p className="mb-1">
                  📧 Email: <a href="mailto:k37@example.com" className="text-pink-400 hover:underline">k37@example.com</a>
                </p>
                <p>
                  🌐 Website: <a href="https://k37frame.com" target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">https://k37frame.com</a>
                </p>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/10">
            <p className="text-center text-white/40 text-xs md:text-sm mt-2">
              Dengan menggunakan aplikasi ini, Anda menyetujui kebijakan privasi ini. <br className="hidden md:block" /> 
              © {new Date().getFullYear()} | K37 Frame Booth • All Rights Reserved.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
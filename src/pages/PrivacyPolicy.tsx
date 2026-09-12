import React from 'react';
import { 
  ShieldCheck, 
  Camera, 
  HardDrive, 
  Lock, 
  MessageCircle, 
  ExternalLink 
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800 text-white selection:bg-pink-500 selection:text-white">
      <Header />

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-14">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/20 shadow-2xl">
          
          {/* Header Policy */}
          <div className="border-b border-white/15 pb-6 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-200 text-xs font-medium mb-3 backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-pink-300" />
              <span>Komitmen Keamanan & Privasi Pengguna</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mb-2">
              Kebijakan Privasi
            </h2>
            <p className="text-pink-200/80 text-xs md:text-sm font-medium">
              Terakhir diperbarui: 6 September 2026
            </p>
            <p className="mt-3 text-white/80 text-sm md:text-base leading-relaxed">
              Selamat datang di <strong>K37 Frame Booth</strong>. Kami sangat menghormati privasi Anda. Kebijakan ini menjelaskan bagaimana data dan akses perangkat dikelola saat Anda menggunakan aplikasi photobooth kami.
            </p>
          </div>

          {/* Kartu Ringkasan Privasi */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-start">
              <div className="w-9 h-9 rounded-xl bg-pink-500/20 flex items-center justify-center mb-3 text-pink-300">
                <Camera className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Akses Kamera Lokal</h4>
              <p className="text-xs text-white/70 leading-relaxed">
                Feed video kamera hanya digunakan secara live di browser tanpa pernah direkam diam-diam.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-start">
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center mb-3 text-purple-300">
                <HardDrive className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1">100% Client-Side</h4>
              <p className="text-xs text-white/70 leading-relaxed">
                Semua foto dan strip kanvas diolah langsung di perangkat Anda tanpa disimpan di server kami.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-start">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-3 text-emerald-300">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Tanpa Akun & Pelacakan</h4>
              <p className="text-xs text-white/70 leading-relaxed">
                Tidak memerlukan login, registrasi akun, maupun pengumpulan data identitas pribadi.
              </p>
            </div>
          </div>

          {/* Rincian Poin Kebijakan */}
          <div className="space-y-6 text-white/85 text-sm md:text-base leading-relaxed">
            
            {/* 1. Pendahuluan */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span>1. Pendahuluan</span>
              </h3>
              <p className="text-white/80 text-sm">
                K37 Frame Booth ("kami" atau "aplikasi") dibuat untuk memberikan pengalaman photobooth yang seru, instan, dan aman. Kami menjamin privasi Anda tetap terlindungi sepenuhnya karena arsitektur aplikasi ini tidak mengirimkan data media apa pun ke pihak luar.
              </p>
            </section>

            {/* 2. Informasi yang Kami Proses */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2">
                2. Informasi yang Kami Proses
              </h3>
              <div className="space-y-2.5 text-white/80 text-sm">
                <p>
                  <strong className="text-white">a. Akses Kamera:</strong> Aplikasi meminta izin akses kamera perangkat untuk menampilkan pratinjau langsung dan mengambil foto untuk slot photo strip.
                </p>
                <p>
                  <strong className="text-white">b. Foto:</strong> Foto yang Anda ambil hanya disimpan sementara dalam memori peramban (RAM browser) Anda selama sesi berlangsung dan akan terhapus otomatis saat tab ditutup atau di-refresh.
                </p>
                <p>
                  <strong className="text-white">c. Data Pribadi:</strong> Kami tidak meminta, mencatat, atau mengumpulkan data pribadi seperti nama lengkap, nomor telepon, email, maupun lokasi geografis.
                </p>
              </div>
            </section>

            {/* 3. Penggunaan Informasi */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2">
                3. Penggunaan Informasi
              </h3>
              <p className="text-white/80 text-sm mb-2">
                Data akses kamera dan foto yang Anda ambil hanya digunakan semata-mata untuk:
              </p>
              <ul className="list-disc list-inside space-y-1 text-white/80 text-sm pl-2">
                <li>Menampilkan pratinjau kamera secara real-time dengan filter pilihan Anda.</li>
                <li>Menyusun gambar foto ke dalam template bingkai strip (3-slot) di atas kanvas grafis lokal.</li>
                <li>Menghasilkan file unduhan PNG beresolusi tinggi yang langsung tersimpan di folder unduhan perangkat Anda.</li>
              </ul>
            </section>

            {/* 4. Penyimpanan Data */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2">
                4. Penyimpanan Data (Client-Side Only)
              </h3>
              <p className="text-white/80 text-sm">
                Seluruh proses render foto strip terjadi secara internal di peramban web Anda menggunakan teknologi HTML5 Canvas. Kami tidak memiliki maupun menggunakan basis data server untuk menyimpan foto-foto Anda, sehingga hasil foto Anda tidak pernah dikirim ke internet.
              </p>
            </section>

            {/* 5. Keamanan */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2">
                5. Keamanan
              </h3>
              <p className="text-white/80 text-sm">
                Karena tidak ada transmisi data foto melalui jaringan internet atau server eksternal, risiko kebocoran data di sisi server dapat dihindari sepenuhnya. Keamanan foto Anda berada dalam kendali penuh pada perangkat yang Anda gunakan.
              </p>
            </section>

            {/* 6. Hak & Kontrol Pengguna */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span>6. Hak & Kontrol Pengguna</span>
              </h3>
              <p className="text-white/80 text-sm mb-2">
                Sebagai pengguna, Anda memegang kendali penuh kapan saja untuk:
              </p>
              <ul className="list-disc list-inside space-y-1 text-white/80 text-sm pl-2">
                <li>Menonaktifkan atau mencabut izin kamera melalui pengaturan peramban Anda.</li>
                <li>Menghapus atau mengambil ulang foto pada slot tertentu menggunakan tombol yang tersedia.</li>
                <li>Membersihkan seluruh sesi dengan me-refresh atau menutup halaman.</li>
              </ul>
            </section>

            {/* 7. Perubahan Kebijakan */}
            <section className="bg-white/[0.03] p-4 md:p-5 rounded-2xl border border-white/5">
              <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span>7. Perubahan Kebijakan Privasi</span>
              </h3>
              <p className="text-white/80 text-sm">
                Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu jika terdapat penambahan fitur baru. Setiap perubahan akan selalu dicantumkan langsung melalui pembaruan tanggal di halaman ini.
              </p>
            </section>

            {/* 8. Hubungi Kami */}
            <section className="bg-white/10 p-5 md:p-6 rounded-2xl border border-pink-400/30">
              <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span>8. Hubungi Kami</span>
              </h3>
              <p className="text-white/80 text-sm mb-4">
                Jika Anda memiliki pertanyaan, saran, atau masukan mengenai privasi maupun penggunaan K37 Frame Booth, silakan hubungi kami melalui Instagram resmi:
              </p>
              
              <div className="flex flex-wrap items-center gap-3">
                <a 
                  href="https://instagram.com/fahilsum" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white text-sm font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>@fahilsum di Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </section>
          </div>

          {/* Catatan Bawah */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-white/50 text-xs md:text-sm">
              Dengan terus menggunakan K37 Frame Booth, Anda menyetujui prinsip keamanan dan kebijakan privasi yang berlaku.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

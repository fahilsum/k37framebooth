import React from 'react';
import {
  Camera,
  ExternalLink,
  HardDrive,
  Lock,
  MessageCircle,
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

const PRIVACY_PILLARS = [
  {
    icon: <Camera className="w-5 h-5 text-shutter" />,
    title: 'Akses Kamera Lokal',
    desc: 'Feed video kamera hanya berjalan secara langsung di peramban tanpa pernah direkam diam-diam.',
  },
  {
    icon: <HardDrive className="w-5 h-5 text-shutter" />,
    title: '100% Client-Side',
    desc: 'Seluruh foto dan penyusunan strip kanvas diolah di perangkat Anda tanpa pernah dikirim ke server.',
  },
  {
    icon: <Lock className="w-5 h-5 text-shutter" />,
    title: 'Tanpa Akun & Pelacakan',
    desc: 'Tidak memerlukan login, registrasi akun, ataupun pengumpulan data identitas pribadi.',
  },
];

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-studio-canvas text-studio-ink flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header Kebijakan */}
        <header className="pb-8 border-b border-studio-border">
          <p className="text-xs font-semibold text-shutter mb-2">
            Keamanan & Privasi · Diperbarui 6 September 2026
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-studio-ink">
            Kebijakan Privasi
          </h1>
          <p className="mt-3 text-sm sm:text-base text-studio-subtle leading-relaxed max-w-2xl">
            Selamat datang di <strong className="font-semibold text-studio-ink">K37 Frame Booth</strong>. Kami menghormati privasi Anda sepenuhnya. Dokumen ini menjelaskan bagaimana akses kamera dan data sesi dikelola saat Anda menggunakan studio photobooth kami.
          </p>
        </header>

        {/* 3 Pilar Privasi */}
        <section
          aria-label="Ringkasan komitmen privasi"
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {PRIVACY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-studio-surface rounded-2xl p-5 border border-studio-border shadow-studio"
            >
              <div className="w-10 h-10 rounded-xl bg-shutter-soft border border-shutter-border flex items-center justify-center mb-3.5">
                {pillar.icon}
              </div>
              <h2 className="font-display text-base font-bold text-studio-ink mb-1">
                {pillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-studio-subtle leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Rincian Pasal Kebijakan */}
        <article className="mt-10 bg-studio-surface rounded-3xl p-6 sm:p-10 border border-studio-border shadow-studio divide-y divide-studio-border">
          <section className="pb-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2">
              1. Pendahuluan
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed">
              K37 Frame Booth dibuat untuk memberikan pengalaman photobooth yang seru, instan, dan aman. Privasi Anda terlindungi sepenuhnya karena arsitektur aplikasi ini tidak mengirimkan data media apa pun ke pihak luar.
            </p>
          </section>

          <section className="py-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2.5">
              2. Informasi yang Kami Proses
            </h2>
            <div className="space-y-2.5 text-sm text-studio-subtle leading-relaxed">
              <p>
                <strong className="font-semibold text-studio-ink">a. Akses Kamera:</strong> Aplikasi meminta izin akses kamera perangkat semata-mata untuk menampilkan pratinjau langsung dan menangkap gambar untuk slot photo strip.
              </p>
              <p>
                <strong className="font-semibold text-studio-ink">b. Foto Sesi:</strong> Foto yang Anda ambil hanya berada sementara di memori peramban (RAM) selama sesi berlangsung dan terhapus otomatis ketika tab ditutup atau dimuat ulang.
              </p>
              <p>
                <strong className="font-semibold text-studio-ink">c. Preferensi Lokal:</strong> Pengaturan ringan seperti durasi timer dan mode cermin disimpan secara lokal di peramban Anda (<code className="font-mono text-xs text-studio-ink">localStorage</code>) agar tidak perlu diatur ulang setiap kali membuka studio.
              </p>
              <p>
                <strong className="font-semibold text-studio-ink">d. Data Pribadi:</strong> Kami tidak meminta, mencatat, maupun mengumpulkan nama lengkap, nomor telepon, alamat email, atau lokasi geografis Anda.
              </p>
            </div>
          </section>

          <section className="py-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2.5">
              3. Penggunaan Informasi
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed mb-2.5">
              Akses kamera dan foto yang Anda ambil digunakan khusus untuk:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-studio-subtle pl-1">
              <li>Menampilkan pratinjau kamera secara langsung dengan filter dan mode cermin pilihan Anda.</li>
              <li>Menyusun tiga gambar foto ke dalam format strip 3-slot pada kanvas grafis lokal.</li>
              <li>Menghasilkan file unduhan PNG resolusi tinggi langsung ke folder unduhan perangkat Anda.</li>
            </ul>
          </section>

          <section className="py-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2">
              4. Penyimpanan Data (Client-Side Only)
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed">
              Seluruh proses render photo strip berlangsung secara internal di peramban web menggunakan HTML5 Canvas. Kami tidak mengoperasikan basis data server untuk menyimpan foto pengguna sehingga karya foto Anda tidak pernah meninggalkan perangkat.
            </p>
          </section>

          <section className="py-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2">
              5. Keamanan
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed">
              Karena tidak ada transmisi gambar melalui jaringan internet ke server eksternal, risiko kebocoran data foto di sisi server dapat dihindari sepenuhnya. Kendali penuh atas setiap jepretan berada di tangan Anda.
            </p>
          </section>

          <section className="py-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2.5">
              6. Hak & Kontrol Pengguna
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed mb-2.5">
              Sebagai pengguna, Anda dapat setiap saat:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-studio-subtle pl-1">
              <li>Menonaktifkan atau mencabut izin kamera lewat pengaturan peramban.</li>
              <li>Menghapus atau mengambil ulang foto pada slot tertentu melalui tombol Ulangi atau Reset.</li>
              <li>Membersihkan seluruh sesi secara instan dengan menutup atau memuat ulang halaman.</li>
            </ul>
          </section>

          <section className="py-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2">
              7. Perubahan Kebijakan Privasi
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed">
              Kami dapat memperbarui kebijakan privasi ini sewaktu-waktu apabila ada pengembangan fitur baru. Tanggal pembaruan terbaru akan selalu ditampilkan di bagian atas halaman ini.
            </p>
          </section>

          <section className="pt-6">
            <h2 className="font-display text-lg font-bold text-studio-ink mb-2">
              8. Hubungi Kami
            </h2>
            <p className="text-sm text-studio-subtle leading-relaxed mb-4">
              Jika Anda memiliki pertanyaan atau masukan seputar privasi dan penggunaan K37 Frame Booth, silakan hubungi kami melalui Instagram resmi:
            </p>
            <a
              href="https://instagram.com/fahilsum"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-sm font-semibold shadow-shutter transition-colors duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>@fahilsum di Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-85" />
            </a>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

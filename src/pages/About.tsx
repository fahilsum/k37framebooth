import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Film,
  FlipHorizontal2,
  Frame,
  Palette,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

const HIGHLIGHTS = [
  {
    icon: <Film className="w-5 h-5 text-shutter" />,
    title: 'Klasik 3-Cut Photo Strip',
    desc: 'Format strip vertikal 3 slot khas studio self-photo modern yang proporsional, rapi, dan siap dicetak maupun dibagikan.',
  },
  {
    icon: <Frame className="w-5 h-5 text-shutter" />,
    title: 'Bingkai Stiker Variatif',
    desc: 'Pilihan bingkai tematik penuh gaya—mulai dari karakter menggemaskan hingga bingkai artistik—yang presisi dan siap mempercantik strip foto Anda.',
  },
  {
    icon: <FlipHorizontal2 className="w-5 h-5 text-shutter" />,
    title: 'Kontrol Kamera Fleksibel',
    desc: 'Atur jeda timer 3, 5, atau 10 detik, balik arah cermin kamera kapan saja, serta nikmati kilatan flash saat jepretan berlangsung.',
  },
  {
    icon: <RefreshCw className="w-5 h-5 text-shutter" />,
    title: 'Smart Slot Retake',
    desc: 'Kurang puas dengan satu pose? Pilih dan ulangi slot tertentu langsung dari pratinjau tanpa mengulang seluruh rangkaian foto.',
  },
  {
    icon: <Palette className="w-5 h-5 text-shutter" />,
    title: 'Filter & Kertas Kustom',
    desc: 'Padukan 8 filter kamera langsung dengan 12 warna kertas strip dari gaya minimalis terang hingga klasik gelap.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-shutter" />,
    title: 'Privat & Bebas Instalasi',
    desc: 'Seluruh proses pemotretan dan penyusunan kanvas berjalan langsung di peramban Anda—tanpa akun, tanpa server penyimpanan foto.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Atur Kamera & Gaya',
    desc: 'Pilih durasi timer (3, 5, atau 10 detik), sesuaikan mode cermin, lalu pilih filter warna, kertas strip, dan stiker frame favorit.',
  },
  {
    step: '02',
    title: 'Jepret 3 Pose Terbaik',
    desc: 'Tekan tombol jepret untuk memulai hitung mundur. Anda bebas mengulang satu slot tertentu jika ingin mengganti ekspresi.',
  },
  {
    step: '03',
    title: 'Unduh Hasil Ultra HD',
    desc: 'Setelah 3/3 slot lengkap, simpan file PNG beresolusi 1920 × 4240 piksel yang sama persis dengan pratinjau studio.',
  },
];

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-studio-canvas text-studio-ink flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Editorial Hero */}
        <section className="max-w-3xl">
          <p className="text-xs font-semibold text-shutter mb-3">
            Tentang K37 Frame Booth
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-studio-ink leading-[1.12]">
            Pengalaman Self-Photo Studio Bergaya Galeri, Langsung di Peramban
          </h1>
          <p className="mt-5 text-base sm:text-lg text-studio-subtle leading-relaxed max-w-2xl">
            <strong className="font-semibold text-studio-ink">K37 Frame Booth</strong> menghadirkan keseruan photobox modern langsung ke layar perangkat Anda. Abadikan momen bersama sahabat atau bergaya solo dengan beragam pilihan bingkai kreatif, filter warna, dan efek wajah lucu secara gratis, instan, dan sepenuhnya privat.
          </p>
        </section>

        {/* Highlights Grid */}
        <section className="mt-12 pt-12 border-t border-studio-border">
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-studio-ink">
              Dirancang untuk Hasil yang Jernih dan Seru
            </h2>
            <p className="text-sm text-studio-subtle mt-1.5">
              Setiap detail dibuat agar sesi foto terasa cepat, nyaman, dan siap dibagikan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="bg-studio-surface rounded-3xl p-6 border border-studio-border shadow-studio flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-shutter-soft border border-shutter-border flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-studio-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-studio-subtle leading-relaxed">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 3 Langkah Mudah */}
        <section className="mt-16 pt-12 border-t border-studio-border">
          <div className="max-w-xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-studio-ink">
              Tiga Langkah Singkat di Studio
            </h2>
            <p className="text-sm text-studio-subtle mt-1.5">
              Dari membuka kamera hingga menyimpan strip cetak beresolusi tinggi dalam hitungan detik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.step} className="space-y-2.5">
                <p className="font-mono tabular-nums text-sm font-bold text-shutter">
                  {s.step}
                </p>
                <h3 className="font-display text-lg font-bold text-studio-ink">
                  {s.title}
                </h3>
                <p className="text-sm text-studio-subtle leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Block */}
        <section className="mt-16 bg-studio-surface rounded-3xl p-8 md:p-10 border border-studio-border shadow-studio flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-studio-ink">
              Siap Mengabadikan Momen Hari Ini?
            </h2>
            <p className="text-sm sm:text-base text-studio-subtle mt-2 leading-relaxed">
              Buka studio kamera, pilih bingkai favorit Anda, dan unduh strip foto HD secara gratis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-sm font-semibold shadow-shutter transition-colors duration-150 whitespace-nowrap"
            >
              <span>Mulai Ambil Foto</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl border border-studio-border bg-studio-surface hover:bg-studio-muted text-studio-ink text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-studio-subtle" />
              <span>Lihat FAQ</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;

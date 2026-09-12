import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ShieldCheck, 
  Download, 
  RefreshCw, 
  Palette, 
  ArrowRight,
  Film
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <Film className="w-6 h-6 text-pink-300" />,
      title: 'Klasik 3-Cut Photo Strip',
      desc: 'Format strip vertikal 3 slot khas photobooth arcade yang proporsional, rapi, dan siap cetak maupun dibagikan ke media sosial.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-300" />,
      title: 'Frame Tematik Eksklusif',
      desc: 'Pilihan bingkai stiker anime populer (Demon Slayer, Naruto, Jujutsu Kaisen, Spy x Family, Attack on Titan) yang presisi tanpa distorsi.'
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-purple-300" />,
      title: 'Smart Slot Control',
      desc: 'Kurang puas dengan pose di slot ke-2? Cukup pilih dan ulangi slot tersebut tanpa harus mengulang seluruh rangkaian foto dari awal.'
    },
    {
      icon: <Palette className="w-6 h-6 text-rose-300" />,
      title: 'Filter & Kustomisasi Warna',
      desc: 'Padukan berbagai efek filter kamera langsung dengan palet warna background strip yang dapat disesuaikan dengan selera Anda.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-300" />,
      title: '100% Privat & Aman',
      desc: 'Seluruh proses foto dan pembuatan strip diproses langsung di dalam browser Anda. Tidak ada foto yang diunggah atau disimpan di server.'
    },
    {
      icon: <Download className="w-6 h-6 text-blue-300" />,
      title: 'Download HD Siap Cetak',
      desc: 'Ekspor instan hasil foto beresolusi tinggi (960 × 2140 piksel) berformat PNG dengan hasil yang sama persis antara preview dan file unduhan.'
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Atur Gaya & Filter',
      desc: 'Pilih filter kamera kesukaan Anda, warna latar strip, atau pasang stiker frame anime favorit.'
    },
    {
      step: '02',
      title: 'Ambil 3 Pose Terbaik',
      desc: 'Gunakan hitung mundur otomatis untuk bersiap. Isi slot #1 sampai #3 dengan pose seru Anda.'
    },
    {
      step: '03',
      title: 'Simpan & Rayakan',
      desc: 'Setelah 3 slot terisi, langsung unduh strip foto Anda dalam resolusi jernih secara gratis!'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800 text-white selection:bg-pink-500 selection:text-white">
      <Header />

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-4 py-10 md:py-16">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-200 text-xs md:text-sm font-medium mb-4 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-pink-300" />
            <span>Korean & Arcade Photobooth Experience</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-lg">
            Abadikan Momen Manis dengan Gaya Photobooth Klasik
          </h2>
          <p className="text-base md:text-lg text-white/80 leading-relaxed font-light">
            <strong className="font-semibold text-white">K37 Frame Booth</strong> menghadirkan sensasi serunya studio foto strip Korea langsung ke layar peramban Anda. Ambil foto seru bersama sahabat atau bergaya solo dengan bingkai karakter anime favorit kapan saja, tanpa perlu instalasi aplikasi apa pun.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-16">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white/20 hover:border-pink-300/40 hover:bg-white/[0.14] transition duration-300 shadow-xl flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 border border-white/15">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Langkah Mudah */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-10 border border-white/20 shadow-2xl mb-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Cara Menggunakan Booth
            </h3>
            <p className="text-sm text-white/70">
              Hanya perlu 3 langkah mudah untuk menciptakan foto strip estetik Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="relative bg-white/5 rounded-2xl p-5 border border-white/10 flex flex-col">
                <div className="text-3xl font-black text-pink-300/40 mb-3 font-mono">
                  {s.step}
                </div>
                <h4 className="text-base font-bold text-white mb-1.5">
                  {s.title}
                </h4>
                <p className="text-xs md:text-sm text-white/75 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-600/80 via-purple-600/80 to-indigo-600/80 border border-white/30 backdrop-blur-md p-8 md:p-12 text-center shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
              Siap Mengabadikan Momen Hari Ini?
            </h3>
            <p className="text-sm md:text-base text-pink-100 mb-6 font-light">
              Buka kamera Anda, pilih stiker frame favorit, dan hasilkan strip foto kenangan yang tak terlupakan!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link 
                to="/" 
                className="bg-white text-pink-600 hover:bg-pink-50 font-bold px-6 py-3 rounded-full text-sm md:text-base transition shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2"
              >
                <span>Mulai Ambil Foto</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/faq" 
                className="bg-white/15 hover:bg-white/25 text-white font-medium px-5 py-3 rounded-full text-sm transition border border-white/20"
              >
                Lihat FAQ
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;

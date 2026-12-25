import React, { useState } from 'react';
import { ChevronDown, ExternalLink, MessageCircle } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_LIST: FAQItem[] = [
  {
    id: 'item-1',
    question: 'Apakah foto saya disimpan di server?',
    answer:
      'Tidak. Semua foto diproses 100% lokal di peramban Anda menggunakan teknologi HTML5 Canvas dan otomatis terhapus saat tab ditutup atau dimuat ulang.',
  },
  {
    id: 'item-4',
    question: 'Bisakah mengulang pose di satu slot saja tanpa mengulang dari awal?',
    answer:
      'Bisa! Arahkan kursor atau ketuk slot foto yang ingin diganti pada pratinjau strip di sebelah kanan, tekan Ulangi, lalu jepret pose baru untuk slot tersebut.',
  },
  {
    id: 'item-6',
    question: 'Kamera tidak mau menyala atau layar gelap, apa solusinya?',
    answer:
      'Pastikan izin kamera sudah diaktifkan pada peramban dan tidak sedang digunakan aplikasi lain, lalu tekan tombol Coba Lagi atau muat ulang halaman.',
  },
  {
    id: 'item-7',
    question: 'Apakah bisa beralih antara kamera depan dan belakang?',
    answer:
      'Bisa. Jika perangkat Anda memiliki lebih dari satu kamera, tombol ganti kamera akan muncul otomatis di sudut kanan bawah jendela kamera.',
  },
  {
    id: 'item-8',
    question: 'Bisakah saya mengajukan permintaan tema stiker frame baru?',
    answer:
      'Tentu saja! Kirimkan ide tema atau konsep bingkai yang Anda inginkan langsung melalui pesan Instagram kami.',
  },
];

export const FAQ: React.FC = () => {
  const [openItemId, setOpenItemId] = useState<string | null>('item-1');

  const toggleItem = (id: string) => {
    setOpenItemId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-studio-canvas text-studio-ink flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Header FAQ */}
        <header className="mb-10">
          <p className="text-xs font-semibold text-shutter mb-2">
            Bantuan & Informasi
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-studio-ink">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p className="text-sm sm:text-base text-studio-subtle mt-2.5 leading-relaxed">
            Jawaban singkat seputar penggunaan kamera, kontrol studio, privasi, dan ekspor strip di K37 Frame Booth.
          </p>
        </header>

        {/* Accordion Studio Surface */}
        <section
          aria-label="Daftar pertanyaan umum"
          className="bg-studio-surface rounded-3xl border border-studio-border shadow-studio divide-y divide-studio-border overflow-hidden"
        >
          {FAQ_LIST.map((item) => {
            const isOpen = openItemId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-studio-canvas/70 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-shutter"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-studio-ink leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-studio-subtle shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-shutter' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-studio-subtle leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Kartu Hubungi Kami */}
        <section className="mt-8 bg-studio-surface rounded-3xl p-6 sm:p-7 border border-studio-border shadow-studio flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-studio-ink">
              Masih ada pertanyaan atau saran frame?
            </h2>
            <p className="text-sm text-studio-subtle mt-1">
              Sampaikan ide tema bingkai atau masukan fitur langsung lewat Instagram kami.
            </p>
          </div>

          <a
            href="https://instagram.com/fahilsum"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-sm font-semibold shadow-shutter transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>@fahilsum di Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-85" />
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;

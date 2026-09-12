import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  MessageCircle, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  // Hanya simpan 1 ID pertanyaan yang terbuka (default null / semua tertutup)
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    // Jika item yang sama diklik, tutup (null). Jika item lain diklik, ganti ke item tersebut (yang lama otomatis tertutup)
    setOpenItemId(prev => (prev === id ? null : id));
  };

  const faqList: FAQItem[] = [
    {
      id: 'item-1',
      question: 'Apakah foto saya disimpan di server?',
      answer: 'Tidak. Semua foto diproses 100% lokal di browser Anda dan otomatis terhapus saat tab ditutup atau di-refresh.'
    },
    {
      id: 'item-2',
      question: 'Apakah hasil photo strip gratis dan ada watermark?',
      answer: '100% gratis tanpa biaya apa pun dan bebas dari watermark yang mengganggu.'
    },
    {
      id: 'item-3',
      question: 'Bisakah mengulang pose di satu slot saja tanpa mengulang dari awal?',
      answer: 'Bisa! Klik kartu foto di slot yang ingin diganti, lalu tekan tombol ambil foto untuk memotret pose baru di slot tersebut.'
    },
    {
      id: 'item-4',
      question: 'Bagaimana cara mengunduh photo strip?',
      answer: 'Setelah ketiga slot foto terisi, tombol "Download Photo Strip" akan aktif. Klik tombol tersebut untuk menyimpan file PNG resolusi tinggi.'
    },
    {
      id: 'item-5',
      question: 'Kamera tidak mau menyala atau layar gelap, apa solusinya?',
      answer: 'Pastikan Anda telah mengizinkan akses kamera di browser dan kamera tidak sedang digunakan aplikasi lain, lalu muat ulang (refresh) halaman.'
    },
    {
      id: 'item-6',
      question: 'Apakah bisa beralih antara kamera depan dan belakang?',
      answer: 'Bisa. Gunakan tombol putar kamera di bawah tampilan video kamera jika perangkat Anda memiliki lebih dari satu kamera.'
    },
    {
      id: 'item-7',
      question: 'Bisakah saya request stiker frame anime baru?',
      answer: 'Tentu saja! Kirimkan ide karakter atau konsep bingkai yang Anda inginkan langsung lewat DM Instagram kami.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800 text-white selection:bg-pink-500 selection:text-white">
      <Header />

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 md:py-14">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/20 shadow-2xl">
          
          {/* Header FAQ */}
          <div className="border-b border-white/15 pb-6 mb-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-200 text-xs font-medium mb-3 backdrop-blur-sm">
              <HelpCircle className="w-3.5 h-3.5 text-pink-300" />
              <span>Bantuan & Jawaban Singkat</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-white/75 text-xs md:text-sm">
              Temukan jawaban cepat seputar penggunaan, privasi, dan fitur di K37 Frame Booth.
            </p>
          </div>

          {/* Daftar FAQ Accordion */}
          <div className="space-y-3">
            {faqList.map((item) => {
              const isOpen = openItemId === item.id;
              return (
                <div 
                  key={item.id}
                  className="bg-white/5 hover:bg-white/[0.08] transition-colors rounded-2xl border border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm md:text-base font-semibold text-white">
                      {item.question}
                    </span>
                    <ChevronDown 
                      className={`w-4 h-4 text-pink-300 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'transform rotate-180' : ''
                      }`} 
                    />
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs md:text-sm text-white/80 border-t border-white/5 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Kartu Hubungi Kami (Instagram) */}
          <div className="mt-8 p-5 md:p-6 bg-white/10 rounded-2xl border border-pink-400/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-pink-300" />
                <h4 className="text-sm md:text-base font-bold text-white">Masih ada pertanyaan lain?</h4>
              </div>
              <p className="text-xs md:text-sm text-white/70">
                Punya saran fitur atau ingin request frame? Hubungi kami langsung.
              </p>
            </div>

            <a 
              href="https://instagram.com/fahilsum" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white text-xs md:text-sm font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-[1.02] shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>@fahilsum di Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;

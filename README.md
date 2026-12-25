# K37 Frame Booth

**K37 Frame Booth** adalah aplikasi web *self-photo booth* bergaya studio minimalis yang berjalan 100% langsung di peramban (*client-side*). Ambil 3 pose terbaik, tambahkan filter warna, efek wajah 2D dan makeup ringan, pilih warna kertas atau bingkai stiker kreatif, lalu unduh photo strip beresolusi tinggi dengan sudut membulat yang rapi.

---

## Fitur Utama

- **Studio Split Interaktif**: Tampilan kamera utama yang lega berdampingan dengan pratinjau strip 3 potong secara *real-time*.
- **Kontrol Kamera Lengkap**:
  - Pilihan durasi hitung mundur **3, 5, atau 10 detik**.
  - Tombol **Cermin (Mirror)** yang tersinkronisasi antara pratinjau kamera dan hasil jepretan.
  - Efek **flash jepret**, ganti kamera depan/belakang, serta opsi **unggah foto dari perangkat** saat kamera tidak tersedia.
- **8 Filter Warna Kamera**: Normal, Dreamy, Cool, Warm, Haru Film, Retro Film, B&W, dan Noir yang diterapkan konsisten hingga file akhir.
- **Efek Wajah 2D & Makeup Ringan**: Deteksi wajah lokal di peramban untuk aksesori 2D lucu serta sentuhan perona pipi, lip tint, bintik wajah, dan stiker pipi dengan pengatur intensitas.
- **12 Warna Kertas & Variasi Stiker Frame**: Kombinasikan palet kertas minimalis hingga gelap dengan beragam pilihan bingkai tematik penuh ekspresi, termasuk bingkai penuh karakter lucu.
- **Smart Slot Retake**: Pilih dan ulangi satu slot pose tertentu langsung dari pratinjau strip tanpa perlu mengulang dari awal.
- **Ekspor PNG Ultra HD Bersudut Membulat**: Hasil unduhan beresolusi **1920 × 4240 px** dengan sudut luar strip dan sudut 3 slot foto yang membulat halus, sama persis dengan pratinjau.
- **Privasi Penuh (100% Lokal)**: Seluruh proses pemotretan, deteksi wajah, dan penyusunan kanvas berjalan di perangkat Anda menggunakan HTML5 Canvas tanpa mengunggah foto ke server mana pun.

---

## Teknologi yang Digunakan

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router**
- **Lucide React**
- **MediaPipe Face Landmarker** (berjalan lokal di peramban untuk efek wajah 2D)
- **HTML5 Canvas API**

---

## Menjalankan Secara Lokal

### Prasyarat
- Node.js 18 atau lebih baru
- npm

### Instalasi & Pengembangan

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev
```

Buka peramban dan akses `http://localhost:3000`.

### Build Produksi

```bash
npm run build
npm run preview
```

---

## Struktur Proyek Ringkas

```text
├── public/
│   ├── frames/          # Aset bingkai PNG transparan (1920 × 4240 px)
│   └── mediapipe/       # Aset WASM lokal untuk pelacakan wajah 2D
├── src/
│   ├── components/      # Komponen kamera, filter, efek wajah, frame, strip, & layout
│   ├── hooks/           # Hook kamera, jepretan, pelacak wajah, dan unduhan
│   ├── pages/           # Halaman Home, About, FAQ, dan Privacy Policy
│   └── utils/           # Generator kanvas strip, geometri AR 2D, dan konfigurasi tema
├── LICENSE
└── README.md
```

---

## Lisensi

Proyek ini dirilis di bawah [MIT License](./LICENSE).

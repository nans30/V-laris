# Vólaris

Aplikasi web belajar bahasa multi-bahasa (PWA) untuk Bahasa Inggris, Jerman, Prancis, dan Spanyol. Vólaris memadukan pengalaman interaktif terinspirasi Busuu & Duolingo (peta petualangan berliku, kartu pengenalan kata + tips budaya, Panduan Unit, Match Pairs, Listening Drill, latihan bicara waveform) dengan 5 metode belajar berbasis riset.

## Alur & Metode Belajar

1. **Tahap 1: Kartu Kenalan Kata & Tips Budaya (Pemula Ramah):** Sebelum masuk dialog, setiap sesi memperkenalkan 3 ungkapan inti dengan panduan lafal, tombol audio penutur asli, petunjuk konteks, dan catatan budaya ala Busuu.
2. **Tahap 2: Comprehensible Input (i + 1) Dialog Karakter:** Percakapan alami dalam balon dialog dengan avatar karakter flat-vector. Terjemahan tersembunyi secara default agar pembelajar menebak dari konteks lebih dulu.
3. **Tahap 3: Latihan Bertahap (Rendah -> Tinggi Friksi):**
   - **Cocokkan Pasangan (Match Pairs):** Permainan mencocokkan kata dan arti dengan audio instan.
   - **Latihan Dengar (Listening Drill):** Audio-first (kecepatan 1.0x dan lambat 0.68x) sebelum memilih jawaban.
   - **Kartu Pilihan Visual 2x2 Taktil:** Pilihan konteks bergambar SVG.
   - **Isi Bagian Kosong (`fill-blank`), Temukan Kesalahan (`spot-mistake`), Cerita Mikro (`micro-story`), & Boss Review (`boss-review`):** Dilengkapi tombol petunjuk tersembunyi (*Butuh Petunjuk?*) agar Active Recall tetap terjaga.
   - **Susun Kalimat (Word Bank) & Ketik Aktif:** Dilengkapi tombol bantu diakritik (`ä ö ü ß`, `é è ê ç`, `á ñ ¿ ¡`).
   - **Sisipan Ulangan Memori (SRS):** Kata yang pernah keliru otomatis muncul kembali di sesi berikutnya dan di tab **Ulangi** dengan interval bertahap (1, 3, 7, 14, 30 hari).
4. **Tahap 4: Latihan Bicara (Speak This Sentence):** Waveform suara animasi + Web Speech Recognition untuk menyorot kata yang cocok saat diucapkan, dilengkapi opsi lewati tanpa mikrofon.
5. **Umpan Balik Ringkas & Panduan Unit:** Penjelasan kesalahan 1-2 kalimat beserta versi alami penutur asli, serta modal **Panduan Unit** (pola inti, catatan budaya, **Jebakan Umum**, dan frasa kunci ber-audio) di setiap unit.
6. **Tes Penempatan Adaptif (2 Menit):** Kuis diagnostik 5 soal adaptif (`A1.1` sampai `B2`) yang tersedia di banner awal dan dropdown level CEFR, dilengkapi tombol *Belum tahu (Lewati)*, pelacakan lintasan level, bonus `+30 XP`, dan opsi lompat langsung ke bab rekomendasi.
7. **Flashcard 3D Interaktif + SRS:** Tersedia di tab **Kamus** dan **Ulangi**. Mendukung animasi balik kartu 3D (dan shortcut keyboard `Spasi`, `1`, `2`), filter per level CEFR (`A1.1`–`B2`) / *Perlu Ulang* / *Dipelajari*, tombol *Acak*, arah dua sisi (`Asing -> ID` dan `ID -> Asing`), audio normal & lambat (`0.68x`), penilaian *Belum Ingat* / *Sudah Ingat* yang langsung memperbarui antrean SRS, serta bonus `+20 XP` tiap ronde.
8. **Mode Latihan Kilat (2 Menit):** Tersedia di tab **Ulangi** dengan 4 paket fokus acak sesuai level CEFR aktifmu (**Latihan Dengar Kilat**, **Berburu Kesalahan**, **Susun Kalimat Cepat**, dan **Campuran Kilat 2 Menit**), masing-masing 5 soal berhadiah `+25 XP` dan terhubung langsung ke SRS.

## Cakupan Kurikulum CEFR v3 (5 Section, 20 Unit, 120 Pelajaran, 300 Ungkapan, 555 Latihan)

Setiap bahasa (**Inggris**, **Jerman**, **Prancis**, **Spanyol**) tersusun dalam 5 Section CEFR bertingkat dari nol hingga menengah atas (masing-masing **5 pelajaran inti + 1 Boss Review** sintesis = **6 pelajaran per bab**):

- **Section 1: Rookie (`A1.1`):** Sapaan pertama, perkenalan nama, kata sopan, kabar harian, asal kota, dan Boss Review.
- **Section 2: Explorer (`A1.2`):** Memesan kopi/roti, belanja, menanyakan harga, arah transportasi, dan Boss Review.
- **Section 3: Traveler (`A2`):** Jadwal kerja, janji temu akhir pekan, rutinitas harian, rencana perjalanan, dan Boss Review.
- **Section 4: Trailblazer (`B1`):** Menyampaikan opini, percakapan kasual vs formal, idiom sehari-hari, cerita pendek, dan Boss Review.
- **Section 5: Vanguard (`B2`):** Diskusi nuansa, argumen terstruktur, ekspresi profesional/akademik, dan Boss Review.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi dan cek lint:

```bash
npm run build
npm run lint
```

## Teknologi

- Vite 8 + React 19 + TypeScript
- Palet Fresh Cobalt Blue (tema terang & gelap terverifikasi kontras WCAG AA)
- Web Speech API (Text-to-Speech + SpeechRecognition) & Web Audio API (efek suara prosedural)
- PWA (`manifest.webmanifest` + Service Worker cache `sw.js`)
- Penyimpanan progres lokal via `localStorage`

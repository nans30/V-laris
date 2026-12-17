# Vólaris

Aplikasi web belajar bahasa multi-bahasa (PWA) untuk Bahasa Inggris, Jerman, Prancis, dan Spanyol. Vólaris memadukan pengalaman interaktif terinspirasi Busuu & Duolingo (peta petualangan berliku, kartu pengenalan kata + tips budaya, Panduan Unit, Match Pairs, Listening Drill, latihan bicara waveform) dengan 5 metode belajar berbasis riset.

## Alur & Metode Belajar

1. **Tahap 1: Kartu Kenalan Kata & Tips Budaya (Pemula Ramah):** Sebelum masuk dialog, setiap sesi memperkenalkan 3 ungkapan inti dengan panduan lafal, tombol audio penutur asli, petunjuk konteks, dan catatan budaya ala Busuu.
2. **Tahap 2: Comprehensible Input (i + 1) Dialog Karakter:** Percakapan alami dalam balon dialog dengan avatar karakter flat-vector. Terjemahan tersembunyi secara default agar pembelajar menebak dari konteks lebih dulu.
3. **Tahap 3: Latihan Bertahap (Rendah -> Tinggi Friksi):**
   - **Cocokkan Pasangan (Match Pairs):** Permainan mencocokkan kata dan arti dengan audio instan.
   - **Latihan Dengar (Listening Drill):** Audio-first (kecepatan 1.0x dan lambat 0.68x) sebelum memilih jawaban.
   - **Kartu Pilihan Visual 2x2 Taktil 3D:** Pilihan konteks bergambar SVG.
   - **Susun Kalimat (Word Bank) & Ketik Aktif:** Dilengkapi tombol bantu diakritik (`ä ö ü ß`, `é è ê ç`, `á ñ ¿ ¡`).
   - **Sisipan Ulangan Memori (SRS):** Kata yang pernah keliru otomatis muncul kembali di sesi berikutnya dan di tab **Ulangi** dengan interval bertahap (1, 3, 7, 14, 30 hari).
4. **Tahap 4: Latihan Bicara (Speak This Sentence):** Waveform suara animasi + Web Speech Recognition untuk menyorot kata yang cocok saat diucapkan, dilengkapi opsi lewati tanpa mikrofon.
5. **Umpan Balik Ringkas & Panduan Unit:** Penjelasan kesalahan 1-2 kalimat beserta versi alami penutur asli, serta modal **Panduan Unit** (pola inti, catatan budaya, dan frasa kunci ber-audio) di setiap unit.

## Cakupan Kurikulum CEFR (36 Pelajaran, 108 Ungkapan Kontekstual)

Setiap bahasa (**Inggris**, **Jerman**, **Prancis**, **Spanyol**) tersusun dalam 3 unit bertahap dari nol sejati:

- **Unit 1 (`A1.1` Fondasi):** Sapaan pertama, perkenalan nama, kata sopan (permisi, tolong, terima kasih, sama-sama), kabar harian, dan asal kota.
- **Unit 2 (`A1.2` Kafe & Kota):** Memesan kopi/roti, meminta tagihan, belanja, menanyakan harga, dan arah transportasi.
- **Unit 3 (`A2` Rencana & Kebiasaan):** Jadwal kerja, janji temu akhir pekan, rutinitas harian, dan menyampaikan pendapat.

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

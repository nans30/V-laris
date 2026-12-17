# Vólaris

Aplikasi web belajar bahasa multi-bahasa (PWA) untuk Bahasa Inggris, Jerman, Prancis, dan Spanyol. Vólaris menggabungkan progres bertahap (XP, daily streak, level, target harian) dengan 5 prinsip belajar berbasis riset.

## Metode Belajar Utama

1. **Comprehensible Input (i + 1):** Kosakata dan pola baru selalu muncul di dalam dialog atau paragraf alami yang mudah diikuti. Klik kata bergaris titik untuk melihat petunjuk konteks terlebih dahulu sebelum membuka artinya.
2. **Active Recall & Retrieval Practice:** Terjemahan disembunyikan secara default. Tantangan berupa tebak makna dari konteks, susun kalimat (word-bank), dan ketik aktif lengkap dengan tombol bantu diakritik (`ä ö ü ß`, `é è ê ç`, `á ñ ¿ ¡`), ditambah sisipan kartu ulangan dari sesi sebelumnya.
3. **Spaced Repetition (SRS):** Ungkapan yang keliru otomatis masuk ke antrean tab **Ulangi**, diuji kembali di akhir sesi, lalu dijadwalkan ulang dengan interval bertahap (1, 3, 7, 14, 30 hari) setelah dikuasai.
4. **Umpan Balik Konstruktif & Ringkas:** Saat keliru, aplikasi menunjukkan bagian yang salah, menampilkan versi alami penutur asli (dengan audio Web Speech API), dan memberi penjelasan singkat 1-2 kalimat.
5. **Kamus Kontekstual:** Setiap ungkapan dari pelajaran yang selesai tersimpan bersama kalimat alami, lafal, audio, pencarian, dan filter status penguasaan.

## Cakupan Kurikulum

- **Bahasa Inggris (`en-US`):** Unit A1 Sapaan & Kafe Sehari-hari, Unit A2 Rencana & Komunikasi Kerja.
- **Bahasa Jerman (`de-DE`):** Unit A1 Sapaan & Kafe di Berlin, Unit A2 Kereta & Arah di Kota.
- **Bahasa Prancis (`fr-FR`):** Unit A1 Sapaan Sopan & Toko Roti Paris, Unit A2 Arah Jalan & Rutinitas.
- **Bahasa Spanyol (`es-ES`):** Unit A1 Obrolan Ringan & Pesan Makanan, Unit A2 Transportasi & Rencana Akhir Pekan.

Total: **24 sesi pelajaran** dan **72 ungkapan kontekstual**.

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
- CSS Design Tokens (tema terang & gelap terverifikasi kontras WCAG AA)
- Web Speech API (audio pengucapan 1.0x dan 0.72x)
- PWA (`manifest.webmanifest` + Service Worker cache `sw.js`)
- Penyimpanan progres lokal via `localStorage`

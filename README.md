# SeKATA Sentral-Qu

Portal sehenti Sekolah Kebangsaan Kem Kabota, Tawau (XBA3020), sesi 2027.

## Kemas kini kandungan
- **Pautan folder, staf, tugas, carta, statistik:** sunting `data.js`.
- **Takwim:** muat turun Google Sheet takwim sebagai `.xlsx`, kemudian jalankan
  `python alat/kemas_kini_takwim.py "TAKWIM.xlsx"` untuk menjana semula `takwim.js`.
- **Guru bertugas:** muat turun Google Sheet "JADUAL BERTUGAS GURU 2027" sebagai `.xlsx`, kemudian jalankan
  `python alat/kemas_kini_bertugas.py "JADUAL BERTUGAS.xlsx"` untuk menjana semula `bertugas.js`
  (tukar juga `?v=` bagi bertugas.js dalam index.html supaya pelayar memuat versi baharu).
- **Buku Pengurusan digital (`buku.html`):** apabila PDF buku dikemas kini, jalankan
  `python alat/jana_buku.py "BUKU PENGURUSAN SeKATA 2027 LENGKAP.pdf"`. Skrip menjana imej halaman dalam `assets/buku/`
  dan `buku.js`, serta menyembunyikan tandatangan Guru Besar dan No. Fail Jabatan dalam versi web.
- Selepas menyunting, naikkan nombor `?v=` pada tag `<script>` dalam `index.html` supaya pelayar memuat fail baharu.

Laman statik: HTML, CSS dan JavaScript sahaja, tanpa proses bina.

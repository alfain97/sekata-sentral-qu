/* =========================================================
   SeKATA Sentral-Qu — DATA LAMAN
   Kemas kini fail ini sahaja untuk menukar pautan, staf atau
   statistik. Sumber: Canva "SeKATA Sentral-Qu" + Buku Pengurusan
   SeKATA 2027.
   ========================================================= */

const D = id => 'https://drive.google.com/drive/folders/' + id;

/* ---------- Warga SeKATA 2027 (ikut Direktori Staf m/s 13–28) ----------
   [nama, jawatan utama, sidang]  — gambar: assets/staf/NN.webp (ikut susunan) */
const STAF = [
  ['Rosly bin Hussin', 'Guru Besar', 'Pentadbir'],
  ['Marni binti Malla', 'Penolong Kanan Pentadbiran dan Kurikulum', 'Pentadbir'],
  ['Anita binti Yusup', 'Penolong Kanan HEM', 'Pentadbir'],
  ['Irnawati binti Isiran', 'Penolong Kanan Kokurikulum', 'Pentadbir'],
  ['Nordianshah bin Ami', 'Penolong Kanan Petang', 'Pentadbir'],
  ['Alffian Sebastian bin Hussein Alan Finlan', 'Ketua Penasihat Pengakap', 'Guru Petang'],
  ['Amran bin Abd Aziz', 'Ketua Panitia Pendidikan Islam', 'Guru Pagi'],
  ['Anwar bin Tendreng', 'Ketua Panitia RBT', 'Guru Pagi'],
  ['Badliza binti Halim', 'Penyelaras PBS / PBD', 'Guru Petang'],
  ['Bahar bin Baba', 'Penyelaras Unit ICT · KP PJK', 'Guru Pagi'],
  ['Chin Kin Len', 'Ketua Panitia Bahasa Inggeris', 'Guru Pagi'],
  ['Effie Dina Suriana binti Basri', 'Penyelaras Prasekolah', 'Guru Pagi'],
  ['Elivia binti Alfren Jalius', 'Setiausaha Kokurikulum', 'Guru Petang'],
  ['Hasanuddin bin Idjji', 'Guru (MT/PJ)', 'Guru Petang'],
  ['Hastute binti Mohd Yunus', 'Guru Prasekolah · Guru Perhubungan Luar', 'Guru Pagi'],
  ['Hasty Wida Yanti binti Bickel', 'Kaunselor', 'Guru Pagi'],
  ['Mohd Danial bin Abdul Rahim', 'Guru Data', 'Guru Pagi'],
  ['Mohd Faizul Azfar bin Mazania', 'Penyelaras DELIMa · Ketua Unit Keselamatan', 'Guru Petang'],
  ['Mohd Muzakkir bin Mohd Shah', 'Setiausaha Sukan', 'Guru Petang'],
  ['Muhammad Alif Muammar bin Fauzi', 'Setiausaha Sekolah', 'Guru Pagi'],
  ['Nimah @ Sabrina binti Abdul Rajak', 'Ketua Panitia Bahasa Melayu', 'Guru Pagi'],
  ['Nor Hasni binti Mohamed', 'Penyelaras Perpustakaan dan Media', 'Guru Petang'],
  ['Noraini binti Bandu', 'Ketua Unit SPBT', 'Guru Pagi'],
  ['Nordiana binti Mat Janih', 'Ketua Unit KWAPM', 'Guru Petang'],
  ['Norliana binti Taking', 'Setiausaha HEM', 'Guru Petang'],
  ['Nur Farzana binti Salim@Abdul Salim', 'Penolong Setiausaha Kurikulum', 'Guru Petang'],
  ['Nur Syaidatul Aqilah binti Omar', 'Ketua Panitia Matematik', 'Guru Pagi'],
  ['Puteri Syibrah Muktharah binti Muktar', 'Penolong Setiausaha Sekolah', 'Guru Petang'],
  ['Rohani binti Nahu', 'Ketua Panitia Pendidikan Seni Visual', 'Guru Petang'],
  ['Rosdiana binti Abdullah', 'Setiausaha PIBG', 'Guru Pagi'],
  ['Rusnah binti Said', 'Penyelaras Pemulihan', 'Guru Petang'],
  ['Ruzaiyanah binti Mohd Zaidi', 'Penyelaras Tahun 4', 'Guru Pagi'],
  ['Salmah binti Yasse', 'Ketua Panitia Sejarah', 'Guru Pagi'],
  ['Samsiah binti Suga', 'Ketua Panitia Pendidikan Muzik', 'Guru Petang'],
  ['Sarina binti Ahmadi', 'Setiausaha Kurikulum', 'Guru Pagi'],
  ['Sazarina Ebin', 'Penyelaras PLC dan KBAT', 'Guru Petang'],
  ['Siti Norhakimah binti Mohamad', 'Timbalan Setiausaha HEM', 'Guru Pagi'],
  ['Sitti Sahrah binti Mohd Arip', 'Ketua Panitia Bahasa Arab', 'Guru Pagi'],
  ['Suriati binti Bungkin', 'Ketua Panitia Sains', 'Guru Pagi'],
  ['Muliana binti Haseng', 'Ketua Kerani', 'AKP'],
  ['Siesah binti Landiwa', 'Pembantu Tadbir (Gaji, HRMIS, e-Pangkat)', 'AKP'],
  ['Jumatiah binti Kasim', 'Pembantu Pengurusan Murid (Prasekolah)', 'AKP'],
  ['Muhammad Nazir bin Samsudin', 'Pembantu Tadbir (Fail, Pendaftaran Murid)', 'AKP'],
  ["Nur'Aisyah binti Zainal", 'Pembantu Pengurusan Murid (Prasekolah)', 'AKP'],
  // guru baharu 2027: ditambah di hujung supaya no. staf dan gambar sedia ada tidak berubah
  ["Ahmad Rifa'i bin Syamsuddin", 'Guru Akademik', 'Guru Baharu'],
  ['Hafizah Puspa binti Mohd Jubaidi', 'Guru Akademik', 'Guru Baharu'],
  ['Salim bin Yuci', 'Guru Akademik', 'Guru Baharu'],
].map(([nama, jawatan, sidang], i) => ({ n: i + 1, nama, jawatan, sidang, foto: `assets/staf/${String(i + 1).padStart(2, '0')}.webp` }));

/* ---------- Tugas 2027 setiap warga (SeKATA AgihTugas 20 Dis 2026 + Carta Organisasi 2027) ----------
   no. staf -> senarai tugas */
const TUGAS = {
  1: ['Pengerusi semua jawatankuasa sekolah'],
  2: ['Penolong Kanan Pentadbiran dan Kurikulum', 'Setiausaha PBPPP', 'Laporan Integriti Sekolah'],
  3: ['Penolong Kanan Hal Ehwal Murid', 'Pengurusan Pembersihan dan Keceriaan Sekolah'],
  4: ['Penolong Kanan Kokurikulum', 'Pengurusan Pengawal Keselamatan Sekolah'],
  5: ['Penolong Kanan Petang', 'Pengurus Pembangunan Sekolah', 'Jadual Waktu Petang'],
  6: ['Ketua Penasihat Pengakap', 'Penyelaras 1M1S', 'Penyelaras BMI Tahap 1', 'Penyelaras Pembangunan'],
  7: ['Penyelaras Tahun 6', 'Guru Kelas 6 UPM', 'KP Pendidikan Islam'],
  8: ['Ketua Unit Disiplin', 'Ketua Penasihat Pickleball', 'KP Reka Bentuk dan Teknologi'],
  9: ['Guru Kelas 2 UPM', 'Penyelaras PBS / PBD'],
  10: ['Penyelaras PAJSK', 'KP Pendidikan Jasmani dan Kesihatan', 'Penyelaras Unit ICT', 'Pengurus P.A Sistem Sekolah'],
  11: ['Ketua Penasihat BSMM', 'KP Bahasa Inggeris', 'Bendahari PIBG'],
  12: ['Penyelaras Unit Beruniform', 'Penyelaras IPPK dan BMI Prasekolah', 'Penyelaras Prasekolah', 'Admin TikTok Sekolah'],
  13: ['Setiausaha Kokurikulum', 'KP Pendidikan Moral', 'Penyelaras HIP', 'Penyelaras Peningkatan Profesionalisme Guru', 'Guru Disiplin'],
  14: ['Guru (opsyen MT/PJ)'],
  15: ['Ketua Unit Prasekolah (HEM)', 'Ketua Penasihat Kriket', 'Penyelaras SMPK dan SKPK Prasekolah', 'Guru Perhubungan Luar'],
  16: ['Ketua Unit Bimbingan dan Kaunseling', 'Ketua Penasihat Kelab Kerjaya', 'Penyelaras PAK21', 'Penyelaras Aktiviti Pembukaan Semula Sekolah'],
  17: ['Ketua Penasihat Kelab Rukun Negara', 'Guru Data', 'Pegawai Aset'],
  18: ['Ketua Unit Keselamatan', 'Guru Kelas 4 UKM', 'Timbalan Setiausaha Sukan', 'Penyelaras SEGAK', 'Penyelaras DELIMa'],
  19: ['Ketua Unit Kesihatan', 'Setiausaha Sukan', 'Ketua Jurulatih Silat'],
  20: ['Guru Kelas 6 UKM', 'Penyelaras PKL', 'Setiausaha Sekolah', 'Penyelaras SKPM SK@S', 'Penyelaras Inovasi'],
  21: ['Ketua Unit Maklumat Murid / APDM', 'KP Bahasa Melayu', 'Ketua Bilik Guru'],
  22: ['Ketua Unit PPDa', 'Ketua Penasihat Kelab Kesenian & Kebudayaan', 'Penyelaras Perpustakaan dan Media'],
  23: ['Ketua Unit SPBT', 'Guru Kelas 4 UPM', 'Ketua Penasihat TKRS'],
  24: ['Ketua Unit KWAPM', 'Guru Kelas 1 UKM', 'Penyelaras Pusat Sumber (Petang)', 'Penyelaras PLaN', 'Admin Facebook Sekolah', 'Penyelaras Perpaduan'],
  25: ['Setiausaha HEM', 'Guru Kelas 1 UPM', 'Ketua Penasihat Kelab Bahasa Inggeris', 'Penyelaras SPLKPM'],
  26: ['Penyelaras Tahun 3', 'Guru Kelas 3 UPM', 'Timbalan Setiausaha Kokurikulum', 'Penyelaras Sukan dan Permainan', 'Penolong Setiausaha Kurikulum', 'Dokumentasi Sekolah'],
  27: ['Ketua Unit RMT', 'Ketua Penasihat Kelab Doktor Muda', 'KP Matematik', 'Juru Audit Dalaman', 'Admin Facebook Sekolah'],
  28: ['Guru Kelas 2 UKM', 'Ketua Penasihat Pandu Puteri Tunas', 'Penolong Setiausaha Sekolah', 'Penyelaras Surau', 'Admin TikTok Sekolah'],
  29: ['Ketua Unit Susu RMT', 'Penyelaras Tahun 1', 'Guru Kelas 1 UMS', 'KP Pendidikan Seni Visual', 'Penyelaras Transisi'],
  30: ['Ketua Unit Bantuan Alat Tulis / Pakaian', 'Guru Kelas 6 UMS', 'Ketua Jurulatih Bola Sepak', 'Setiausaha PIBG'],
  31: ['Ketua Unit Kebersihan dan Keceriaan', 'Penyelaras Pemulihan'],
  32: ['Penyelaras Tahun 4', 'Guru Kelas 4 UMS', 'Ketua Jurulatih Bola Jaring'],
  33: ['Guru Kelas 5 UKM', 'Setiausaha Dialog Prestasi', 'KP Sejarah', 'Perancang Strategik Sekolah'],
  34: ['Penyelaras Tahun 2', 'Guru Kelas 2 UMS', 'Ketua Penasihat Kelab Bahasa Melayu', 'KP Pendidikan Muzik', 'Penyelaras Intervensi'],
  35: ['Guru Kelas 5 UPM', 'Setiausaha Kurikulum', 'Setiausaha Pentaksiran dan Peperiksaan', 'Penyelaras Jadual Waktu'],
  36: ['Ketua Unit Kantin', 'Guru Kelas 3 UMS', 'Ketua Penasihat PPIM', 'Penyelaras PLC', 'Penyelaras KBAT'],
  37: ['Timbalan Setiausaha HEM', 'Guru Kelas 3 UKM', 'Penyelaras Kelab dan Persatuan', 'Ketua Jurulatih Olahraga', 'Penyelaras Dewan Datuk Nizam', 'Guru Pengawas', 'Data SSDM'],
  38: ['Ketua Unit Kebajikan Murid dan Insurans', 'Penyelaras Tahun 5', 'Guru Kelas 5 UMS', 'Ketua Penasihat Kelab PAI', 'KP Bahasa Arab'],
  39: ['Ketua Penasihat Kelab STEM', 'Setiausaha Matriks Pembelajaran Tahun 4', 'KP Sains', 'Penyelaras Headcount'],
  40: ['Ketua Kerani', 'Kewangan', 'Inventori'],
  41: ['Gaji', 'HRMIS', 'e-Pangkat'],
  42: ['Pembantu Pengurusan Murid Prasekolah', 'Pendaftaran Prasekolah'],
  43: ['Fail dan fotostat', 'Pendaftaran Murid Tahun 1', 'P.A Sistem'],
  44: ['Pembantu Pengurusan Murid Prasekolah', 'Pendaftaran Prasekolah'],
  45: ['Tugas belum ditetapkan (guru baharu, melapor diri 4 Januari 2027)'],
  46: ['Tugas belum ditetapkan (guru baharu, melapor diri 4 Januari 2027)'],
  47: ['Tugas belum ditetapkan (guru baharu, melapor diri 4 Januari 2027)'],
};

/* ---------- Carta organisasi (imej dalam assets/carta) ---------- */
const CARTA = [
  ['induk', 'Carta Organisasi Induk', 'Struktur penuh sekolah: pentadbir, empat unit dan semua peneraju', 'Rasmi 2027'],
  ['pentadbiran', 'Carta Organisasi Pentadbiran', 'Pengurusan strategik, operasi, ICT dan media, PIBG serta AKP', 'Rasmi 2027'],
  ['kurikulum', 'Carta Organisasi Kurikulum', 'Ketua panitia, penyelaras program, setiausaha dan penyelaras tahun', 'Rasmi 2027'],
  ['hem', 'Carta Organisasi Hal Ehwal Murid', 'Ketua dan guru setiap unit HEM', 'Rasmi 2027'],
  ['kokurikulum', 'Carta Organisasi Kokurikulum', 'Badan beruniform, kelab dan persatuan, sukan dan permainan', 'Rasmi 2027'],
  ['fungsi', 'Carta Fungsi', 'Pembahagian fungsi mengikut pentadbir', 'Buku Pengurusan m/s 43'],
  ['fungsi-koko', 'Carta Fungsi Kokurikulum', 'Jawatankuasa unit kokurikulum', 'Buku Pengurusan m/s 111'],
  ['mysg-1', 'Carta Pelaksana Komponen MySG (1)', 'Rujukan Malaysian School Governance', 'Buku Pengurusan m/s 67'],
  ['mysg-2', 'Carta Pelaksana Komponen MySG (2)', 'Rujukan Malaysian School Governance', 'Buku Pengurusan m/s 68'],
];

/* ---------- Unit & folder Google Drive (dari Canva) ----------
   [tajuk, id folder / pautan penuh, no. staf peneraju (pilihan)] */
const UNIT = [
  {
    id: 'pentadbiran', nama: 'Pengurusan & Pentadbiran', warna: ['#2563eb', '#0b1a3f'], ketua: 2,
    intro: 'Unit Pentadbiran memastikan kelancaran operasi harian sekolah: sumber manusia, kewangan dan infrastruktur, pelaksanaan dasar dan program, serta pemantauan pencapaian akademik.',
    baris: [
      { tajuk: 'Jawatankuasa & Setiausaha Sekolah', item: [
        ['Buku Pengurusan Sekolah MySG', '1PCzEfBa3rHQm9lnZx3SPtnwTBCrRA1ZE', 20],
        ['Minit Mesyuarat Pengurusan Sekolah', '1Uf0gDUZ1OIOSYoJHZtOPYKnEckynLWm2', 20],
        ['Minit Curai Mesyuarat / Taklimat', '1OgrH4kzvvl5IRFIwD8S6V3w_LbDaCxcN'],
        ['Takwim Sekolah', '1HREJAJ4zQY4if4xC_lJnipz3SrTqrONf', 20],
        ['Watikah Pelantikan', '1K6ByI7qPIJXOHjGkm1BuC1NT5l7VGaDi'],
        ['Jadual Guru Bertugas', '1V2GFzcKOkAVZUOjAVeuxyvOonUKaP2jD', 8],
      ]},
      { tajuk: 'Pengurusan Sekolah', item: [
        ['Penyelaras Jadual Waktu', '1OtI3fSgmy5Gxmi6YzQBGbHfvOekLezjI', 35],
        ['Pengurusan Pembangunan', '1liPWCnYVRqymAGaiBgQ0ZVYN_XSLRA8q', 6],
        ['Penyelaras Pembukaan Sekolah', '1BF_6tzJDDrcQxhClmfxr_AOp1sxS8gcd', 16],
        ['Pengurusan Dewan Datuk Nizam', '1gGNxAVwEHXcSBF8ZuBDv8vh3tv8B_QfA', 37],
        ['Dokumentasi Sekolah', '1D0JxvAbAvLbR6sc1vtHDqG9G2QmwhGai', 26],
        ['Inovasi / TS25', '10AuaAbk_hHHEu8OC6RuLCStOZlajLch0', 20],
        ['Pengurusan ICT', '1ekhlL0OeTDF9e7Rbm2jbexk695E1yHDt', 10],
        ['Perhubungan Luar', '19V54fO3w39-qOvbNRJUZ-iS5UCuLniWQ', 15],
        ['Perancang Strategik', '1Aa4D-uD0vFt6YUEYZpwsdIE9rPggt7Dd', 33],
        ['Pengurusan Surau', '1uKdQkB8hM1Ma4e1CcHRM_sBNzcsyr2YH', 28],
      ]},
      { tajuk: 'Pengurusan Maklumat Sekolah', item: [
        ['Headcount Sekolah', '1gQbFejjOdZ7vqlwIOL0W1Lucbkz_NqXE', 39],
        ['DELIMa Guru dan Murid', '1AO8YE2RQl9D3cPkf1xbh7F0wfVhItccR', 18],
        ['PA Sistem Sekolah', '1K87sr_03yp-cPJdUaSXIMF2MTxlqLzOv', 10],
        ['Prasekolah', '191Dvgd4Zr0G_vlhoiqOqsy04ja_IVEix', 12],
        ['Pengurusan PIBG', '191Dvgd4Zr0G_vlhoiqOqsy04ja_IVEix', 30],
        ['Pengurusan SKPM SK@S', '1lmk0SplsK0DoYL1okBqc4sTkcabzsW_Q', 20],
        ['Bilik Guru', '1R8ErFzpaszEVA4LpOZ02wFagpogQa6Lf', 21],
        ['Pengurusan e-Operasi', '1AefWapajvkCh0Eulo_DbtwOD15_OjhwL'],
        ['pBPPP', '1x7t_BtuG76PHdIUY4NN4vjZEE86mSFHs', 2, 'Penilaian Bersepadu Pegawai Perkhidmatan Pendidikan'],
        ['Cuti Peristiwa', '1IFnR84VubH6LIBK8H50-8fFe4rVDmgR_'],
      ]},
      { tajuk: 'Pengurusan Sumber Manusia', item: [
        ['Pengurusan Gaji, HRMIS, e-Pangkat', '1s12JCGkxBhaL1zb_9nw4dPWrv1RrTu6U', 41],
        ['Program Peningkatan Profesionalisme Guru', '1LhhIqDz8BT6nqXOMuNf6U6dvE1l3iyxC', 13],
        ['Pengurusan PPK', '1EsUuI3uOMePrf0ufzbbSgn3XthbUDodR'],
      ]},
    ],
  },
  {
    id: 'kurikulum', nama: 'Kurikulum', warna: ['#dc2626', '#3b0a0d'], ketua: 2,
    intro: 'Unit Kurikulum merancang dan mengatur pembelajaran supaya memenuhi keperluan murid, menggalakkan perkembangan holistik dan meningkatkan kemahiran asas melalui pendekatan yang inovatif.',
    baris: [
      { tajuk: 'Pengurusan Kurikulum', item: [
        ['Setiausaha Kurikulum', '1XcJ_D0IsS5bgTY1DiKHhayrn4ZMswwTD', 35],
        ['Pentaksiran Kurikulum', '1VPA9PUXMqCw3lwZ7X6SMWeUMuSojvBwz', 35],
        ['Pengurusan Kurikulum', '1gmtZayFP9V4V8V2cjZW0r8n7l2CMnc5R', 2],
      ]},
      { tajuk: 'Panitia Mata Pelajaran', item: [
        ['Bahasa Melayu', '1vMebT-Z4CZdWesxwvRu8jWktLgd4AR6i', 21],
        ['Bahasa Inggeris', '1UguuST-LoF4Rkhoyg46c707SIBsyQnQ8', 11],
        ['Matematik', '1YToUiCfvxbJTi0eWtEgVGM6tATsj2vJM', 27],
        ['Sains', '1R_c6a7RyjmYNxfup2nVsA9HuD0uoT09x', 39],
        ['Sejarah', '1rO6_70dBaxgPfl1QNgHGjYAw2q_xXA0c', 33],
        ['Pendidikan Islam', '1mBY1RprnF9mrCsVMT9F0UyMEgQcnDRu2', 7],
        ['Bahasa Arab', '1xgg3kbAjz6BY0LE7DXMVfWIbLImm8aaC', 38],
        ['Pendidikan Moral', '1u-05ILNrbQQNxolTxZgO3xFgIzNdnkX-', 13],
        ['Reka Bentuk & Teknologi', '1SuFMLO6W1-gSYk6XiaNBPS0GpvtgXpfB', 8],
        ['Pendidikan Seni Visual', '1FQ8BpYpc1_iOzLKbgPEaDqmISud8DZXd', 29],
        ['Pendidikan Muzik', '1vGMJgwNGEan8Jqo6aSgd1XviS50C09pE', 34],
        ['Pendidikan Jasmani & Kesihatan', '1SAPo_6zPvPvBnRlpw9hSeF_Acd9RRIcL', 10],
      ]},
      { tajuk: 'Pentaksiran, Sumber & Pedagogi', item: [
        ['Pengurusan PBS / PBD', '1RxcZF_YoRDBt3uoHNe8x-1jLG6SKSQyH', 9],
        ['Pengurusan Pemulihan', '10FDZ_g5q2fD4PJa3d6z1wP6Pi_Nnw2R6', 31],
        ['Perpustakaan dan Media', '1pqhomsxlnqeWRNGVLIJjVmZBVXsv_qJa', 22],
        ['PLC', '1dnV6YbpFnRHs78p71wHZpeDBm6dBjbXC', 36],
        ['KBAT', '1ug379bBiK_UR3xWIlrF32T136jHzBUQ_', 36],
        ['HIP', '1RYaiPrF68_6O1woAmSQvQ9lRTPM1jNn6', 13],
        ['PAK21', '1xeOOVPBzpxTbJ7XUUTgJm-ugsQ6L1OKo', 16],
        ['PKL', '1Jhsoon3u_cwX6Y2cJ9wcSnKPEZBPchdp', 20],
      ]},
      { tajuk: 'Program Intervensi', item: [
        ['Intervensi Tahun 1', '1A1gC0_jsmgCDCu9cseHgiCvS6lUf6Pqy', 34],
        ['BMI', '1PWwa3ktnBRZwhcXq93dPx4bJmI3esbgX', 6],
        ['PLaN', '1f9DSr39_pxuPpdKv9TYTjqGNO_yp-xsc', 24],
        ['SEGAK', '1fP3FlWG1roqK0VxNln_wPxkAzwGibvoR', 18],
        ['Transisi Tahun 1', '1FytZmgRZjoMsCdX8Ua5RvKY5NBjZVwrs', 29],
      ]},
    ],
  },
  {
    id: 'hem', nama: 'Hal Ehwal Murid', warna: ['#ea7a12', '#3d1d04'], ketua: 3,
    intro: 'Unit HEM memastikan kebajikan dan kesejahteraan semua murid terjaga — daripada disiplin, 3K dan bantuan murid hingga sokongan emosi melalui bimbingan dan kaunseling.',
    baris: [
      { tajuk: 'Setiausaha HEM & Disiplin', item: [
        ['Setiausaha HEM', '1Te2MqpH6PgIHzjPBrb2YfREGAYyGWT7w', 25],
        ['Pengurusan Disiplin', '1MokMc4k8_ahrHpOY66WT7tSXoRjkkAGy', 8],
        ['IDME', '1htQqDpH-Rr_H8-ZjdqnsORFosEdnA9Yt', 21],
        ['Bimbingan & Kaunseling', '1FF1ioKVyvmRNcydf10w63OnyP_WvG7UE', 16],
        ['SSDM', '1N_LyKamrWB7d2aNKoEzXqUPIXGjbZexx', 37],
      ]},
      { tajuk: 'Jawatankuasa 3K', item: [
        ['Kesihatan', '16hIW4xmBYC98oKnU3GIwgM8VMCIRer5l', 19],
        ['Kebersihan dan Keceriaan', '1acSe9RWR1M3AumkMbXo53BPTJl8PiPpA', 31],
        ['Keselamatan', '1PRCJrwAeN082PlllVgwKTPgKqRcWMHcE', 18],
      ]},
      { tajuk: 'Kebajikan & Bantuan Murid', item: [
        ['RMT', '17p7rQ-Dt1jyG42QhzQ8etqvBOJr9iHQ5', 27],
        ['Bantuan Susu', '1n8r8awdWfV-9xL9ymTHfkCfp2sIAIAzf', 29],
        ['KWAPM', '1diCThPI6ti_zmsNZEL7tU_uIIP_r1lP1', 24],
        ['Kebajikan & Insurans', '1LVKWpuyzvXohKt_zCj2jZlAWursRlaaL', 38],
        ['SPBT', '1xDBmIYJY9FSm2d3L_6UuPHzOETZX4Gp5', 23],
        ['Bantuan Alat Tulis dan Pakaian', '1b2109LGrJ0WsR41qsPQgg3d5KHXYcvvI', 30],
        ['Kantin', '1ye_cUIDVjJikj-Bm22WP99e9M5hG8eB7', 36],
        ['PPDa', '1fFlwfm2g5NvC-Wyspqyg1oKq01YHOWPa', 22],
      ]},
      { tajuk: 'Penyelaras Tahun', item: [
        ['Tahun 1', '1aFOBvKbCad6vM-KcdtQzs2h2dm7lS3vI', 29],
        ['Tahun 2', '1Ss5caNPXp8e_aLQD9iDXPRgawyd10Afo', 34],
        ['Tahun 3', '1GjbPnX2KAC2dnq78yHpcZz0NUjK42CUi', 26],
        ['Tahun 4', '1LnzeBd9C59HJobvMHlHzTcIHpGlmbVb8', 32],
        ['Tahun 5', '1rjQKJ-4j45I8h2O-pTk-ggD5zfY0ZcCj', 38],
        ['Tahun 6', '132hlKtQLwtAkqDZL7QYp6OFyw1WL4siU', 7],
      ]},
      { tajuk: 'Pendaftaran Murid', item: [
        ['Pendaftaran Perdana', '1YYRTYbDI3_izIY2_aDWFut0J6jneFy4v', 43],
        ['Pendaftaran Prasekolah', '1OercbXKoWS3zM71b1QpUwVTIpIkiZubc', 42],
      ]},
    ],
  },
  {
    id: 'kokurikulum', nama: 'Kokurikulum', warna: ['#0ea5b7', '#062a31'], ketua: 4,
    intro: 'Unit Kokurikulum ialah nadi semangat murid — bakat digilap, keyakinan dibina dan kerjasama dipupuk melalui kelab, persatuan, permainan dan unit beruniform.',
    baris: [
      { tajuk: 'Jawatankuasa Kokurikulum', item: [
        ['Setiausaha Kokurikulum', '1vJVviwccUHubMpnk_M-4qOEBEikktDuy', 13],
        ['Setiausaha Sukan', '1qy0Y9FzFIyEto3UqngTqj12aAlKhfJTJ', 19],
        ['PAJSK', '1EZHAnnLLUArbkbcJY-xzrU7hVGPyehtz', 10],
        ['Pengurusan OSTAR', '1NGt8geBFAFJx5DSk4mYdQL-p2aiCWlEC'],
      ]},
      { tajuk: 'Unit Beruniform', item: [
        ['TKRS', '13mY0PyzBEwDb-ULbjstKD_nZ1cgisquT', 23, 'Tunas Kadet Remaja Sekolah'],
        ['BSMM', '1x-W13LhoXM_op4t3BVw9zTFpa7tIo5Ny', 11, 'Bulan Sabit Merah Malaysia'],
        ['Pengakap', '1UzMHoUeIOcSGBNIE4773Vrvzz-V6zeuS', 6],
        ['Pandu Puteri Tunas', '10tkgsmNke4n1icoqMl0e3WwQeBKer3sa', 28],
        ['Puteri Islam', '1sMCu3IfVIb7BpbLNGz1G5mHaJmQg4L4n', 36, 'Pergerakan Puteri Islam Malaysia'],
      ]},
      { tajuk: 'Kelab dan Persatuan', item: [
        ['Kelab Bahasa Melayu', '1z0yZ2l2l-CcfeP-7MFO_9GXe2TNNuFxB', 34],
        ['Kelab Bahasa Inggeris', '1uzRM-yIYcq9cKImLqaCDMftH2zH9wFST', 25],
        ['Kelab STEM', '1tyWVm1j4mapjw79s9RlhguZxbkU6uMHe', 39],
        ['Kelab Pendidikan Agama Islam', '1stqkCCnimjJXGL3FHVoztk22kIIx8xAZ', 38],
        ['Kelab Kerjaya', '1l3oeBHyhAm7uLgDQ6rUO0zc_0xfoe-v6', 16],
        ['Kelab Kesenian & Kebudayaan', '1rWjK767arxOabiHu1HlX_K3EhyfVHI92', 22],
        ['Kelab Doktor Muda', '1Qhlqcbp_w5Y38A0NoBL3-JNKDySkCX_x', 27],
        ['Kelab Rukun Negara', '19xnmE8_iX7-e-8zunNIXDKizuxdiqBFR', 17],
      ]},
      { tajuk: 'Sukan dan Permainan', item: [
        ['Bola Sepak', '1VVFElLfdYtJ0k7O-Gp-nps11yjln6qrC', 30],
        ['Pickleball', '1IvhcwJzfduQJbEnJX_7JfOH0VNFqNAye', 8],
        ['Kriket', '1JiPRwqWx3_HnYmEyXRirumicr1yJOaLz', 15],
        ['Bola Jaring', '1Wvkx22o80HPXV8rV5jSvZ_9yNSlpKkp_', 32],
        ['Olahraga', '145gk1IVS-D6SV5MgboS3AlSuLOkcrLXu', 37],
        ['Silat', '1kpjM2f2TdPkES6plql-u0ubsMuLB27Nd', 19],
      ]},
    ],
  },
];

/* ---------- Pautan pantas & media sosial ---------- */
const PANTAS = [
  ['SeKATA Apps Store', 'https://sites.google.com/moe-dl.edu.my/sekata-apps-store/sekata-apps-store', 'Koleksi aplikasi dan sistem sekolah'],
  ['Dashboard SK@S', 'https://alfain97.my.canva.site/skastracker-sekata', 'Penjejak pelaksanaan SKPM SK@S'],
  ['Peti Cadangan', 'https://forms.gle/gFS1s38Tq3eCsKmb8', 'Kami menghargai pandangan anda'],
  ['YouTube', 'http://www.youtube.com/@skkemkabotarasmi3855', 'Saluran rasmi SK Kem Kabota'],
  ['Facebook', 'https://www.facebook.com/share/1JVNtMxthY/', 'Berita dan aktiviti terkini'],
  ['TikTok', 'https://www.tiktok.com/@sk.kem.kabota.off', 'Klip aktiviti murid'],
];

/* ---------- Dashboard Guru (Apps Script, log masuk DELIMa) ----------
   Tampal URL Web App yang berakhir dengan /exec. Selagi kosong, bahagian Dashboard Guru tidak dipaparkan. */
const DASHBOARD_URL = 'https://script.google.com/a/macros/moe-dl.edu.my/s/AKfycbyJlAr-iFGDXY11zLJLRyCATB7AgZV7CTi_kanNqognzsmKfjZbCEFFUwekGiAIuvvyFA/exec';

/* ---------- 10 teratas (tajuk mesti sama dengan senarai unit) ---------- */
const TOP10 = ['Buku Pengurusan Sekolah MySG', 'Takwim Sekolah', 'Jadual Guru Bertugas', 'Pengurusan PBS / PBD',
  'Minit Mesyuarat Pengurusan Sekolah', 'DELIMa Guru dan Murid', 'SSDM', 'Pendaftaran Perdana', 'Pengurusan SKPM SK@S', 'Cuti Peristiwa'];

/* ---------- Statistik (2027: Buku Pengurusan; murid: Canva Sentral-Qu) ---------- */
const STAT = { guru: 42, akp: 5, pentadbir: 5, kelas: 18, murid: 519, lelaki: 281, perempuan: 238, bukanWarga: 17, guruPagi: 22, guruPetang: 17 };

/* ---------- Takwim (data harian dalam takwim.js, dijana daripada Google Sheet ini) ---------- */
const TAKWIM_SHEET = 'https://docs.google.com/spreadsheets/d/1qM_eL9WTjUGsJKdZMD9x1oPQUoftrEu19AO5YIcvNe0/edit?usp=sharing';

/* ---------- Tarikh penggal 2027 (untuk kiraan hari di banner utama) ---------- */
const KALENDAR = [
  ['Penggal 1 · Sesi 1', '2027-01-04', '2027-03-05', 'sekolah', 39],
  ['Cuti Penggal 1', '2027-03-06', '2027-03-14', 'cuti'],
  ['Penggal 1 · Sesi 2', '2027-03-15', '2027-05-21', 'sekolah', 45],
  ['Cuti Pertengahan Tahun', '2027-05-22', '2027-06-06', 'cuti'],
  ['Penggal 2 · Sesi 1', '2027-06-07', '2027-08-27', 'sekolah', 58],
  ['Cuti Penggal 2', '2027-08-28', '2027-09-05', 'cuti'],
  ['Penggal 2 · Sesi 2', '2027-09-06', '2027-12-03', 'sekolah', 61],
  ['Cuti Akhir Persekolahan', '2027-12-04', '2027-12-31', 'cuti'],
];

const SEKOLAH = {
  nama: 'Sekolah Kebangsaan Kem Kabota Tawau', kod: 'XBA3020',
  alamat: 'Peti Surat 1196, 91036 Tawau, Sabah', tel: '089-758516', emel: 'xba3020@moe.gov.my',
};

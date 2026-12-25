window.CPNS.registerTopics([
  {
    id: 'tiu-cerita',
    subtes: 'TIU',
    group: 'Numerik',
    title: 'Soal Cerita',
    shortDesc: 'Kecepatan-jarak-waktu (papasan/susul), perbandingan senilai vs berbalik nilai, untung-rugi, dan rata-rata gabungan.',
    readMin: 3,
    keywords: ['soal cerita', 'jkw', 'berpapasan', 'menyusul', 'berbalik nilai', 'pekerja', 'untung rugi', 'rata-rata gabungan'],
    concept: {
      points: [
        '<strong>Bedakan Senilai vs Berbalik Nilai dalam 3 Detik:</strong><br>• <strong>Senilai</strong> (makin banyak X, makin banyak Y → bensin vs jarak, harga vs jumlah): <code>a₁/b₁ = a₂/b₂</code> (kali silang).<br>• <strong>Berbalik Nilai</strong> (makin banyak X, makin sedikit Y → pekerja vs hari, kecepatan vs waktu): <code>a₁ × b₁ = a₂ × b₂</code> (kali lurus).',
        '<strong>Untung/Rugi/Diskon — Selalu dari Harga Awal (100%):</strong><br>• Untung <code>u%</code>: <code>Harga Jual = (100 + u)% × Harga Beli</code>.<br>• Diskon <code>d%</code>: <code>Harga Bayar = (100 − d)% × Harga Awal</code>.',
        '<strong>Pekerjaan Bersama (2 mesin/orang):</strong> Jika A selesai dalam <code>a</code> jam dan B dalam <code>b</code> jam, bersama selesai dalam <code>t = (a × b) / (a + b)</code>.'
      ],
      formulas: [
        { label: 'Berpapasan (Berangkat Sama)', expr: 'W = J / (K₁ + K₂)' },
        { label: 'Menyusul (Beda Waktu)', expr: 'W_susul = ΔJ / (K_cepat − K_lambat)' },
        { label: 'Kerja Bersama (2 Pihak)', expr: 't = (a × b) / (a + b)' },
        { label: 'Rata-rata Gabungan', expr: 'x̄_gab = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)' }
      ],
      traps: [
        '<strong>"Tambahan pekerja" ≠ "Total pekerja":</strong> Jika hasil hitung 25 pekerja dan awalnya sudah ada 15 pekerja, baca ulang pertanyaannya! Jika ditanya <em>tambahan</em> → <code>25 − 15 = 10</code>.',
        '<strong>Mencari Harga Beli dari Harga Jual:</strong> Jual Rp240rb untung 20% <strong>BUKAN</strong> <code>240rb − 20%</code>! Yang benar: <code>240rb / 1,2 = Rp200rb</code>.'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Suatu proyek ditargetkan selesai dalam 20 hari oleh 15 pekerja. Agar proyek dapat diselesaikan dalam 12 hari, berapa TAMBAHAN pekerja yang dibutuhkan?',
        options: ['8 pekerja', '10 pekerja', '12 pekerja', '15 pekerja', '25 pekerja'],
        answer: 1,
        explanation: 'Berbalik nilai (kali lurus):\nTotal pekerja = (20 × 15) / 12 = 300 / 12 = 25 pekerja.\nTambahan pekerja = 25 − 15 = 10 pekerja.',
        whyWrong: 'Opsi E (25) adalah total pekerja, bukan tambahan pekerja.'
      },
      {
        level: 'Standar',
        prompt: 'Kota A dan B berjarak 270 km. Mobil X berangkat dari A menuju B pukul 08.00 dengan kecepatan 50 km/jam. Pada waktu yang sama, mobil Y berangkat dari B menuju A dengan kecepatan 40 km/jam. Pukul berapa kedua mobil berpapasan?',
        options: ['10.00', '10.30', '11.00', '11.30', '12.00'],
        answer: 2,
        explanation: 'Waktu berpapasan:\nW = J / (K₁ + K₂) = 270 / (50 + 40) = 270 / 90 = 3 jam.\nBertemu pukul = 08.00 + 3 jam = 11.00.',
        whyWrong: 'Karena bergerak saling mendekat, kecepatannya dijumlahkan (50 + 40 = 90 km/jam).'
      }
    ],
    drills: [
      {
        id: 'tiu-cer-1',
        prompt: 'Sebuah mobil memerlukan 6 liter bensin untuk menempuh jarak 72 km. Berapa liter bensin yang dibutuhkan untuk menempuh jarak 120 km dengan kondisi sama?',
        options: ['8 liter', '9 liter', '10 liter', '11 liter', '12 liter'],
        answer: 2,
        explanation: 'Perbandingan senilai: 1 liter menempuh 72 / 6 = 12 km. Untuk 120 km butuh 120 / 12 = 10 liter.',
        whyWrong: 'Cukup cari konsumsi per liter (12 km/liter) lalu bagi jarak target.'
      },
      {
        id: 'tiu-cer-2',
        prompt: 'Seorang pedagang menjual sebuah tas seharga Rp240.000 dan memperoleh keuntungan 20%. Berapakah harga beli tas tersebut?',
        options: ['Rp180.000', 'Rp192.000', 'Rp200.000', 'Rp210.000', 'Rp220.000'],
        answer: 2,
        explanation: 'Harga jual = 120% dari Harga Beli.\nHarga Beli = Rp240.000 / 1,2 = Rp200.000.',
        whyWrong: 'Jebakan B (Rp192.000) terjadi jika keliru menghitung 80% × 240.000.'
      },
      {
        id: 'tiu-cer-3',
        prompt: 'Rata-rata nilai tryout 8 peserta adalah 75. Setelah 2 peserta baru bergabung, rata-rata seluruh 10 peserta menjadi 77. Berapa rata-rata nilai 2 peserta baru tersebut?',
        options: ['80', '82', '84', '85', '87'],
        answer: 3,
        explanation: '• Total nilai awal (8 orang) = 8 × 75 = 600.\n• Total nilai baru (10 orang) = 10 × 77 = 770.\n• Jumlah nilai 2 peserta baru = 770 − 600 = 170.\n• Rata-rata 2 peserta baru = 170 / 2 = 85.',
        whyWrong: 'Cara cepat: tiap 2 orang baru membawa rata-rata 77 + menutupi defisit 8 orang (+2 poin × 8 / 2 = +8) → 77 + 8 = 85.'
      },
      {
        id: 'tiu-cer-4',
        prompt: 'Budi berangkat naik motor pukul 07.00 dengan kecepatan 40 km/jam. Andi menyusul dari titik dan rute yang sama pukul 07.30 dengan kecepatan 60 km/jam. Pukul berapa Andi menyusul Budi?',
        options: ['08.00', '08.15', '08.30', '09.00', '09.30'],
        answer: 2,
        explanation: 'Saat Andi berangkat (07.30), Budi sudah jalan 0,5 jam → selisih jarak ΔJ = 0,5 × 40 = 20 km.\nWaktu susul = ΔJ / (60 − 40) = 20 / 20 = 1 jam.\nMenyusul pukul = 07.30 + 1 jam = 08.30.',
        whyWrong: 'Hati-hati: tambahkan waktu susul ke jam berangkat PENYUSUL (07.30), bukan jam berangkat Budi (07.00).'
      },
      {
        id: 'tiu-cer-5',
        prompt: 'Mesin cetak A dapat mencetak satu paket soal dalam 6 jam, sedangkan mesin B dapat menyelesaikannya dalam 3 jam. Jika kedua mesin bekerja bersama-sama, paket soal selesai dalam...',
        options: ['1,5 jam', '2 jam', '2,5 jam', '4 jam', '4,5 jam'],
        answer: 1,
        explanation: 'Rumus cepat 2 pihak: t = (a × b) / (a + b) = (6 × 3) / (6 + 3) = 18 / 9 = 2 jam.',
        whyWrong: 'Jebakan E (4,5 jam) terjadi jika salah merata-ratakan (6+3)/2. Kerja bersama harus lebih cepat dari mesin tercepat (< 3 jam).'
      },
      {
        id: 'tiu-cer-6',
        prompt: 'Perbandingan umur Ayah dan Anak saat ini adalah 5 : 2. Jika selisih umur mereka 24 tahun, berapakah umur Anak 4 tahun yang akan datang?',
        options: ['16 tahun', '18 tahun', '20 tahun', '22 tahun', '24 tahun'],
        answer: 2,
        explanation: 'Selisih rasio = 5 − 2 = 3 bagian = 24 tahun → 1 bagian = 8 tahun.\nUmur Anak sekarang = 2 × 8 = 16 tahun.\nUmur Anak 4 tahun lagi = 16 + 4 = 20 tahun.',
        whyWrong: 'Opsi A (16 tahun) lupa menambahkan 4 tahun sesuai pertanyaan.'
      },
      {
        id: 'tiu-cer-7',
        prompt: 'Sebuah proyek dikerjakan 12 pekerja dan ditargetkan selesai 16 hari. Setelah berjalan 4 hari, pekerjaan terhenti selama 3 hari karena cuaca. Agar selesai tepat waktu, berapa TAMBAHAN pekerja yang diperlukan?',
        options: ['2 pekerja', '3 pekerja', '4 pekerja', '6 pekerja', '16 pekerja'],
        answer: 2,
        explanation: 'Trik cepat pekerja terhenti:\nTambahan = (Pekerja × Hari Terhenti) / Sisa Hari Efektif\nSisa hari efektif = 16 − 4 − 3 = 9 hari.\nTambahan = (12 × 3) / 9 = 36 / 9 = 4 pekerja.',
        whyWrong: 'Rumus cepat (P × H_henti) / H_sisa langsung memberi jumlah TAMBAHAN tanpa perlu mengurangi total pekerja.'
      },
      {
        id: 'tiu-cer-8',
        prompt: 'Setelah mendapat potongan harga (diskon) sebesar 25%, harga sebuah buku menjadi Rp60.000. Berapakah harga buku tersebut sebelum didiskon?',
        options: ['Rp75.000', 'Rp78.000', 'Rp80.000', 'Rp85.000', 'Rp90.000'],
        answer: 2,
        explanation: 'Setelah diskon 25%, yang dibayar adalah 75% (atau 3/4) dari harga awal.\nHarga awal = Rp60.000 ÷ (3/4) = Rp60.000 × 4/3 = Rp80.000.',
        whyWrong: 'Jebakan A (Rp75.000) muncul jika salah menambah 25% dari Rp60.000.'
      }
    ]
  },
  {
    id: 'tiu-tabel',
    subtes: 'TIU',
    group: 'Numerik',
    title: 'Soal Cerita Tabel & Data',
    shortDesc: 'Trik baca pertanyaan dulu, hitung rasio/persentase pertumbuhan, surplus, dan seleksi ambang batas dari tabel.',
    readMin: 2,
    keywords: ['tabel', 'data', 'persentase', 'rasio', 'rata-rata', 'surplus', 'serapan anggaran', 'ambang batas'],
    concept: {
      points: [
        '<strong>Aturan Nomor 1 — BACA PERTANYAAN DULU, BARU TABEL:</strong> Jangan pernah membaca seluruh angka tabel dari atas ke bawah! Langsung lihat kolom/baris apa yang ditanya, lalu eliminasi baris yang jelas kalah.',
        '<strong>Beda "Kenaikan Nominal" vs "Kenaikan Persentase":</strong><br>• Nominal = <code>Akhir − Awal</code>.<br>• Persentase = <code>(Akhir − Awal) / Awal × 100%</code>. Kenaikan nominal terbesar <strong>belum tentu</strong> persentase terbesar jika basis awalnya besar!',
        '<strong>Cek Syarat Ganda / Ambang Batas:</strong> Jika soal menanyakan peringkat terbaik dengan syarat tertentu (misal lulus passing grade), <strong>coret dulu baris yang gugur syarat</strong> sebelum menjumlahkan total!'
      ],
      table: {
        title: 'Rumus Mini Analisis Tabel',
        headers: ['Yang Ditanyakan', 'Rumus Cepat'],
        rows: [
          ['<strong>Persentase Realisasi / Serapan</strong>', '<code>(Realisasi / Target) × 100%</code>'],
          ['<strong>Pertumbuhan Persentase</strong>', '<code>((Baru − Lama) / Lama) × 100%</code>'],
          ['<strong>Keketatan Persaingan</strong>', '<code>Jumlah Pelamar / Jumlah Formasi</code>'],
          ['<strong>Rata-rata Kolom</strong>', '<code>Total Nilai / Banyak Baris</code> (atau pakai titik tengah/deviasi)']
        ]
      },
      traps: [
        '<strong>Jebakan Pembagi Persentase:</strong> Saat menghitung kenaikan dari tahun 2023 ke 2024, pembaginya selalu tahun <strong>AWAL (2023)</strong>, bukan 2024.',
        '<strong>Jebakan Total Tertinggi tapi Gugur Syarat:</strong> Pada tabel nilai SKD, peserta dengan total skor tertinggi bisa gugur jika satu subtes saja di bawah ambang batas.'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Perhatikan tabel realisasi anggaran empat dinas berikut (dalam miliar rupiah).\nDinas manakah yang memiliki PERSENTASE serapan anggaran TERTINGGI?',
        tableHtml: '<table class="data-table"><thead><tr><th>Dinas</th><th>Pagu (M)</th><th>Realisasi (M)</th></tr></thead><tbody><tr><td>Pendidikan</td><td>200</td><td>180</td></tr><tr><td>Kesehatan</td><td>150</td><td>138</td></tr><tr><td>Pekerjaan Umum</td><td>250</td><td>215</td></tr><tr><td>Sosial</td><td>100</td><td>88</td></tr></tbody></table>',
        options: ['Pendidikan', 'Kesehatan', 'Pekerjaan Umum', 'Sosial', 'Pendidikan dan Sosial sama tinggi'],
        answer: 1,
        explanation: 'Hitung persentase = Realisasi / Pagu:\n• Pendidikan = 180/200 = 90%\n• Kesehatan = 138/150 = 46/50 = 92% (Tertinggi!)\n• PU = 215/250 = 86%\n• Sosial = 88/100 = 88%.',
        whyWrong: 'PU memiliki realisasi nominal terbesar (215 M), tetapi persentasenya justru terendah (86%).'
      },
      {
        level: 'Standar',
        prompt: 'Tabel berikut mencatat jumlah pengunjung loket layanan dalam satu minggu kerja. Berapakah rata-rata pengunjung per hari?',
        tableHtml: '<table class="data-table"><thead><tr><th>Hari</th><th>Senin</th><th>Selasa</th><th>Rabu</th><th>Kamis</th><th>Jumat</th></tr></thead><tbody><tr><td>Pengunjung</td><td>120</td><td>150</td><td>135</td><td>165</td><td>130</td></tr></tbody></table>',
        options: ['135', '138', '140', '142', '145'],
        answer: 2,
        explanation: 'Pasangkan agar cepat dijumlah: (120 + 130) + (135 + 165) + 150 = 250 + 300 + 150 = 700.\nRata-rata = 700 / 5 = 140 pengunjung/hari.',
        whyWrong: 'Trik cepat: kelompokkan angka yang ekornya melengkapi puluhan (135+165=300, 120+130=250).'
      }
    ],
    drills: [
      {
        id: 'tiu-tab-1',
        prompt: 'Perhatikan data produksi padi suatu kabupaten (dalam ton). Kenaikan PERSENTASE tertinggi dibanding tahun sebelumnya terjadi pada periode...',
        tableHtml: '<table class="data-table"><thead><tr><th>Tahun</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead><tbody><tr><td>Produksi (ton)</td><td>200</td><td>250</td><td>300</td><td>390</td><td>468</td></tr></tbody></table>',
        options: ['2021 ke 2022', '2022 ke 2023', '2023 ke 2024', '2024 ke 2025', '2021 ke 2022 dan 2023 ke 2024 sama'],
        answer: 2,
        explanation: '• 2021→2022: +50/200 = 25%\n• 2022→2023: +50/250 = 20%\n• 2023→2024: +90/300 = 30% (Tertinggi!)\n• 2024→2025: +78/390 = 20%.',
        whyWrong: 'Selalu bagi kenaikan dengan angka tahun AWAL periode tersebut.'
      },
      {
        id: 'tiu-tab-2',
        prompt: 'Tabel berikut menunjukkan penjualan produk di 4 cabang koperasi. Cabang manakah yang menghasilkan TOTAL OMZET terbesar?',
        tableHtml: '<table class="data-table"><thead><tr><th>Cabang</th><th>Terjual (Unit)</th><th>Harga / Unit</th></tr></thead><tbody><tr><td>Cabang A</td><td>40</td><td>Rp50.000</td></tr><tr><td>Cabang B</td><td>30</td><td>Rp80.000</td></tr><tr><td>Cabang C</td><td>50</td><td>Rp45.000</td></tr><tr><td>Cabang D</td><td>25</td><td>Rp90.000</td></tr></tbody></table>',
        options: ['Cabang A', 'Cabang B', 'Cabang C', 'Cabang D', 'Cabang C dan D sama besar'],
        answer: 1,
        explanation: '• A: 40 × 50rb = Rp2.000.000\n• B: 30 × 80rb = Rp2.400.000 (Terbesar!)\n• C: 50 × 45rb = Rp2.250.000\n• D: 25 × 90rb = Rp2.250.000.',
        whyWrong: 'Unit terbanyak (Cabang C) maupun harga termahal (Cabang D) tidak otomatis memberi omzet terbesar.'
      },
      {
        id: 'tiu-tab-3',
        prompt: 'Tabel pelamar dan formasi pada 4 instansi berikut. Instansi manakah yang memiliki rasio persaingan TERKETAT (pelamar terbanyak per 1 formasi)?',
        tableHtml: '<table class="data-table"><thead><tr><th>Instansi</th><th>Jumlah Pelamar</th><th>Formasi</th></tr></thead><tbody><tr><td>Instansi P</td><td>1.200</td><td>30</td></tr><tr><td>Instansi Q</td><td>900</td><td>15</td></tr><tr><td>Instansi R</td><td>1.500</td><td>50</td></tr><tr><td>Instansi S</td><td>800</td><td>20</td></tr></tbody></table>',
        options: ['Instansi P', 'Instansi Q', 'Instansi R', 'Instansi S', 'Instansi P dan S sama ketat'],
        answer: 1,
        explanation: 'Rasio = Pelamar ÷ Formasi:\n• P = 1200/30 = 40 : 1\n• Q = 900/15 = 60 : 1 (Terketat!)\n• R = 1500/50 = 30 : 1\n• S = 800/20 = 40 : 1.',
        whyWrong: 'Instansi R pelamarnya paling banyak (1.500), namun karena formasinya besar (50), persaingannya justru paling longgar (30:1).'
      },
      {
        id: 'tiu-tab-4',
        prompt: 'Perhatikan tabel target dan realisasi jam kerja 5 tim. Tim manakah yang paling efisien (persentase penghematan waktu terbesar dari target)?',
        tableHtml: '<table class="data-table"><thead><tr><th>Tim</th><th>Target (Jam)</th><th>Realisasi (Jam)</th></tr></thead><tbody><tr><td>Tim 1</td><td>40</td><td>36</td></tr><tr><td>Tim 2</td><td>50</td><td>48</td></tr><tr><td>Tim 3</td><td>30</td><td>33</td></tr><tr><td>Tim 4</td><td>60</td><td>51</td></tr><tr><td>Tim 5</td><td>40</td><td>40</td></tr></tbody></table>',
        options: ['Tim 1', 'Tim 2', 'Tim 3', 'Tim 4', 'Tim 5'],
        answer: 3,
        explanation: 'Eliminasi Tim 3 (terlambat) & Tim 5 (0%). Cek yang hemat:\n• Tim 1: hemat 4/40 = 10%\n• Tim 2: hemat 2/50 = 4%\n• Tim 4: hemat 9/60 = 3/20 = 15% (Terbesar!).',
        whyWrong: 'Langsung coret baris yang tidak hemat waktu agar tidak membuang detik.'
      },
      {
        id: 'tiu-tab-5',
        prompt: 'Hasil survei kepuasan layanan dari 200 responden disajikan pada tabel berikut. Berapa persen responden yang menyatakan minimal "Puas" (Puas atau Sangat Puas)?',
        tableHtml: '<table class="data-table"><thead><tr><th>Kategori</th><th>Sangat Puas</th><th>Puas</th><th>Cukup</th><th>Kurang Puas</th></tr></thead><tbody><tr><td>Responden</td><td>70</td><td>90</td><td>25</td><td>15</td></tr></tbody></table>',
        options: ['45%', '70%', '75%', '80%', '85%'],
        answer: 3,
        explanation: 'Minimal "Puas" = Sangat Puas + Puas = 70 + 90 = 160 orang.\nPersentase = (160 / 200) × 100% = 80%.',
        whyWrong: 'Hati-hati kata "minimal Puas" mencakup Puas DAN Sangat Puas, bukan Puas saja (45%).'
      },
      {
        id: 'tiu-tab-6',
        prompt: 'Tabel arus kas unit usaha selama 4 bulan (dalam juta rupiah). Pada bulan apakah terjadi SURPLUS (Pendapatan − Pengeluaran) terbesar?',
        tableHtml: '<table class="data-table"><thead><tr><th>Bulan</th><th>Pendapatan (Jt)</th><th>Pengeluaran (Jt)</th></tr></thead><tbody><tr><td>Januari</td><td>80</td><td>62</td></tr><tr><td>Februari</td><td>95</td><td>70</td></tr><tr><td>Maret</td><td>90</td><td>72</td></tr><tr><td>April</td><td>110</td><td>88</td></tr></tbody></table>',
        options: ['Januari', 'Februari', 'Maret', 'April', 'Januari dan Maret sama'],
        answer: 1,
        explanation: 'Hitung selisih:\n• Jan = 80 − 62 = 18 jt\n• Feb = 95 − 70 = 25 jt (Terbesar!)\n• Mar = 90 − 72 = 18 jt\n• Apr = 110 − 88 = 22 jt.',
        whyWrong: 'April memiliki pendapatan tertinggi (110 jt), namun pengeluarannya juga tinggi sehingga surplusnya 22 jt (kalah dari Februari 25 jt).'
      },
      {
        id: 'tiu-tab-7',
        prompt: 'Berikut skor SKD lima peserta formasi Umum (Ambang batas: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166). Siapakah peraih PERINGKAT 1 di antara peserta yang LOLOS ambang batas?',
        tableHtml: '<table class="data-table"><thead><tr><th>Peserta</th><th>TWK</th><th>TIU</th><th>TKP</th></tr></thead><tbody><tr><td>Andi</td><td>85</td><td>75</td><td>190</td></tr><tr><td>Budi</td><td>70</td><td>85</td><td>175</td></tr><tr><td>Citra</td><td>60</td><td>110</td><td>185</td></tr><tr><td>Dedi</td><td>80</td><td>90</td><td>160</td></tr><tr><td>Eka</td><td>75</td><td>95</td><td>172</td></tr></tbody></table>',
        options: ['Andi', 'Budi', 'Citra', 'Dedi', 'Eka'],
        answer: 4,
        explanation: 'Cek syarat ambang batas dulu:\n• Andi: TIU 75 < 80 (Gugur)\n• Citra: TWK 60 < 65 (Gugur)\n• Dedi: TKP 160 < 166 (Gugur)\nTersisa yang LOLOS: Budi (70+85+175 = 330) dan Eka (75+95+172 = 342).\nPeringkat 1 lolos = Eka.',
        whyWrong: 'Andi (350) dan Citra (355) totalnya lebih tinggi, tetapi gugur ambang batas!'
      },
      {
        id: 'tiu-tab-8',
        prompt: 'Anda hendak mengirim paket seberat 5 kg. Berdasarkan tabel tarif 4 ekspedisi berikut, ekspedisi manakah yang biayanya PALING MURAH?',
        tableHtml: '<table class="data-table"><thead><tr><th>Ekspedisi</th><th>Skema Tarif</th></tr></thead><tbody><tr><td>Kilat</td><td>Rp12.000/kg + biaya admin Rp5.000</td></tr><tr><td>Cepat</td><td>Rp14.000/kg, diskon 10% total, tanpa admin</td></tr><tr><td>Aman</td><td>Rp13.000/kg + asuransi Rp4.000</td></tr><tr><td>Hemat</td><td>3 kg pertama Rp42.000, tiap kg berikutnya Rp12.000</td></tr></tbody></table>',
        options: ['Kilat', 'Cepat', 'Aman', 'Hemat', 'Kilat dan Cepat sama murah'],
        answer: 1,
        explanation: 'Hitung untuk 5 kg:\n• Kilat: 5×12rb + 5rb = Rp65.000\n• Cepat: 5×14rb = 70rb → diskon 10% (7rb) = Rp63.000 (Termurah!)\n• Aman: 5×13rb + 4rb = Rp69.000\n• Hemat: 42rb + 2×12rb = Rp66.000.',
        whyWrong: 'Jangan tertipu nama "Hemat" atau tarif per kg awal; hitung total akhirnya.'
      }
    ]
  }
]);

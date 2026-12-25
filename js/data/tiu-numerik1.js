window.CPNS.registerTopics([
  {
    id: 'tiu-berhitung',
    subtes: 'TIU',
    group: 'Numerik',
    title: 'Berhitung Cepat',
    shortDesc: 'Tabel pecahan istimewa, faktorisasi aljabar, sifat distributif, dan trik hitung tanpa kalkulator.',
    readMin: 3,
    keywords: ['berhitung', 'pecahan istimewa', 'persen', 'akar', 'kuadrat', 'aljabar', 'telescoping', 'distributif'],
    concept: {
      points: [
        '<strong>Hafal Pecahan Istimewa:</strong> Mengubah persen aneh (<code>12,5%</code>, <code>37,5%</code>, <code>16,67%</code>, <code>66,67%</code>) menjadi pecahan biasa memotong waktu hitung dari 40 detik jadi 5 detik.',
        '<strong>Jangan Hitung Kuadrat Besar Secara Manual!</strong> Gunakan identitas aljabar <code>a² − b² = (a + b)(a − b)</code> dan sifat distributif <code>ab + ac = a(b + c)</code>.',
        '<strong>Trik Angka Satuan & Pembulatan:</strong> Jika opsi A–E angka belakangnya berbeda semua, cukup hitung <strong>digit terakhir</strong> atau taksir nilai kasar.'
      ],
      table: {
        title: 'Cheat-Sheet Pecahan Istimewa Wajib Hafal',
        headers: ['Pecahan', 'Desimal / Persen', 'Pecahan', 'Desimal / Persen'],
        rows: [
          ['<strong>1/2</strong>', '0,5 = 50%', '<strong>1/8</strong>', '0,125 = 12,5%'],
          ['<strong>1/3</strong>', '0,333 = 33,33%', '<strong>3/8</strong>', '0,375 = 37,5%'],
          ['<strong>2/3</strong>', '0,667 = 66,67%', '<strong>5/8</strong>', '0,625 = 62,5%'],
          ['<strong>1/4</strong>', '0,25 = 25%', '<strong>7/8</strong>', '0,875 = 87,5%'],
          ['<strong>1/5</strong>', '0,2 = 20%', '<strong>1/6</strong>', '0,1667 = 16,67%'],
          ['<strong>1/9</strong>', '0,111 = 11,11%', '<strong>1/12</strong>', '0,0833 = 8,33%']
        ]
      },
      formulas: [
        { label: 'Selisih Kuadrat', expr: 'a² − b² = (a + b)(a − b)' },
        { label: 'Distributif', expr: 'ab + ac = a(b + c)' },
        { label: 'Telescoping Pecahan', expr: '1/[n(n+1)] = 1/n − 1/(n+1)' },
        { label: 'Persen Simetris', expr: 'a% dari b = b% dari a' }
      ],
      traps: [
        '<strong>Urutan Operasi (KABATAKU):</strong> Kerjakan <em>kurung → pangkat/akar → kali/bagi → tambah/kurang</em>. Jangan jumlahkan dulu sebelum mengali!',
        '<strong>Akar Penjumlahan:</strong> <code>√(a + b) ≠ √a + √b</code>. Jumlahkan dulu di dalam akar: <code>√(144 + 256) = √400 = 20</code> (bukan 12 + 16 = 28).'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Hasil dari 37,5% × 480 + 1/3 × 180 adalah...',
        options: ['210', '220', '240', '260', '280'],
        answer: 2,
        explanation: 'Ubah 37,5% = 3/8.\n• (3/8) × 480 = 3 × 60 = 180\n• (1/3) × 180 = 60\n• Total = 180 + 60 = 240.',
        whyWrong: 'Tidak perlu mengalikan desimal 0,375 × 480 secara bersusun; pecahan 3/8 langsung membagi habis 480.'
      },
      {
        level: 'Standar',
        prompt: 'Nilai dari 2026² − 2024² adalah...',
        options: ['4.050', '6.075', '8.100', '8.200', '10.125'],
        answer: 2,
        explanation: 'Gunakan a² − b² = (a + b)(a − b):\n= (2026 + 2024)(2026 − 2024)\n= 4050 × 2 = 8.100.',
        whyWrong: 'Opsi A (4.050) adalah jebakan jika lupa mengalikan dengan selisihnya (2).'
      }
    ],
    drills: [
      {
        id: 'tiu-hit-1',
        prompt: 'Hasil dari 12,5% × 640 − 25% × 120 adalah...',
        options: ['30', '40', '50', '60', '80'],
        answer: 2,
        explanation: '12,5% = 1/8 dan 25% = 1/4.\n(1/8 × 640) − (1/4 × 120) = 80 − 30 = 50.',
        whyWrong: 'Opsi E (80) lupa mengurangi suku kedua.'
      },
      {
        id: 'tiu-hit-2',
        prompt: 'Nilai pendekatan paling tepat dari 66,67% × 450 adalah...',
        options: ['225', '250', '275', '300', '330'],
        answer: 3,
        explanation: '66,67% = 2/3.\n(2/3) × 450 = 2 × 150 = 300.',
        whyWrong: 'Cukup ubah 66,67% menjadi 2/3.'
      },
      {
        id: 'tiu-hit-3',
        prompt: 'Hasil dari √(144 + 256) + √169 adalah...',
        options: ['28', '31', '33', '39', '41'],
        answer: 2,
        explanation: 'Jumlahkan dulu di dalam akar: √(144 + 256) = √400 = 20.\n√169 = 13.\nTotal = 20 + 13 = 33.',
        whyWrong: 'Jebakan E (41) muncul jika keliru memecah √(144+256) menjadi 12 + 16 = 28, lalu + 13 = 41.'
      },
      {
        id: 'tiu-hit-4',
        prompt: 'Nilai dari (75² − 25²) / 50 adalah...',
        options: ['50', '75', '90', '100', '125'],
        answer: 3,
        explanation: '(75 + 25)(75 − 25) / 50 = (100 × 50) / 50 = 100.',
        whyWrong: 'Faktor 50 langsung dicoret dengan penyebut 50.'
      },
      {
        id: 'tiu-hit-5',
        prompt: 'Hasil dari (0,375 × 24) / (0,125 × 9) adalah...',
        options: ['3', '6', '8', '9', '12'],
        answer: 2,
        explanation: '0,375 / 0,125 = 3.\nMaka soal menjadi (3 × 24) / 9 = 72 / 9 = 8.',
        whyWrong: 'Bagilah pasangan desimalnya dulu (0,375 ÷ 0,125 = 3) agar tidak menghitung pecahan rumit.'
      },
      {
        id: 'tiu-hit-6',
        prompt: 'Hasil dari 16,67% × 360 + 20% × 150 adalah...',
        options: ['75', '80', '85', '90', '95'],
        answer: 3,
        explanation: '16,67% = 1/6 dan 20% = 1/5.\n(1/6 × 360) + (1/5 × 150) = 60 + 30 = 90.',
        whyWrong: 'Hafalkan 1/6 ≈ 16,67%.'
      },
      {
        id: 'tiu-hit-7',
        prompt: 'Nilai dari 1/2 + 1/6 + 1/12 + 1/20 adalah...',
        options: ['0,60', '0,75', '0,80', '0,85', '0,90'],
        answer: 2,
        explanation: 'Pola telescoping:\n1/2 = 1 − 1/2\n1/6 = 1/2 − 1/3\n1/12 = 1/3 − 1/4\n1/20 = 1/4 − 1/5\nSuku tengah saling menghilangkan → sisa 1 − 1/5 = 4/5 = 0,80.',
        whyWrong: 'Trik telescoping sangat sering keluar di TIU agar Anda tidak perlu menyamakan penyebut 60.'
      },
      {
        id: 'tiu-hit-8',
        prompt: 'Hasil dari 3,5 × 18 + 3,5 × 22 adalah...',
        options: ['120', '130', '140', '150', '160'],
        answer: 2,
        explanation: 'Gunakan distributif: 3,5 × (18 + 22) = 3,5 × 40 = 140.',
        whyWrong: 'Keluarkan faktor yang sama (3,5) sebelum mengalikan.'
      }
    ]
  },
  {
    id: 'tiu-deret',
    subtes: 'TIU',
    group: 'Numerik',
    title: 'Deret Angka',
    shortDesc: '6 pola utama deret SKD: 1 larik, 2–3 larik loncat, bertingkat, Fibonacci, bergantian, dan kuadrat/kubik.',
    readMin: 2,
    keywords: ['deret angka', 'pola bilangan', 'fibonacci', 'larik', 'bertingkat', 'kuadrat', 'kubik'],
    concept: {
      points: [
        '<strong>Prosedur Deteksi Pola 10 Detik:</strong><br>1. Cek <strong>selisih/rasio berdekatan</strong> (1 larik: tambah, kurang, kali, bagi).<br>2. Jika naik-turun tidak teratur → langsung cek <strong>2 larik (loncat 1)</strong> atau <strong>3 larik (loncat 2)</strong>.<br>3. Jika selisihnya ikut membesar teratur → <strong>deret bertingkat</strong>.<br>4. Jika suku ke-3 = jumlah dua suku sebelumnya → <strong>Fibonacci</strong>.<br>5. Kenali bilangan keramat: <strong>kuadrat</strong> (<code>1, 4, 9, 16, 25, 36, 49, 64, 81, 100</code>) dan <strong>kubik</strong> (<code>1, 8, 27, 64, 125, 216</code>).'
      ],
      table: {
        title: 'Peta Ciri Cepat Tipe Deret',
        headers: ['Ciri Visual Barisan', 'Tipe Pola', 'Contoh'],
        rows: [
          ['Naik tajam/berlipat', 'Perkalian / Pangkat / <code>×2+1</code>', '3, 7, 15, 31, 63 → 127'],
          ['Naik–turun berselang', '2 Larik atau Operasi Bergantian', '5, 18, 9, 15, 13, 12'],
          ['Selisih naik teratur', 'Bertingkat (selisih tingkat 2 konstan)', '4, 6, 10, 16, 24 (+2,+4,+6,+8)'],
          ['Jumlah 2 suku sebelumnya', 'Fibonacci', '2, 3, 5, 8, 13, 21']
        ]
      },
      traps: [
        '<strong>Jangan terpaku 1 larik terlalu lama:</strong> Jika dalam 8 detik selisih berdekatan terlihat kacau (naik-turun), langsung lompati 1 angka (2 larik).',
        '<strong>Perhatikan jumlah titik-titik:</strong> Jika ada dua titik-titik <code>..., ...</code>, pastikan urutan angka pertama & kedua tidak tertukar di opsi.'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Tentukan angka berikutnya dari deret: 3, 7, 15, 31, 63, ...',
        options: ['95', '115', '125', '127', '129'],
        answer: 3,
        explanation: 'Cara 1 (kali-tambah): tiap suku ×2 + 1 → 63 × 2 + 1 = 127.\nCara 2 (selisih): +4, +8, +16, +32, +64 → 63 + 64 = 127.',
        whyWrong: 'Selisih berlipat dua (bukan konstan), jadi bukan +32 lagi (95 salah).'
      },
      {
        level: 'Standar',
        prompt: 'Lanjutkan pola berikut: 5, 18, 9, 15, 13, 12, 17, ...',
        options: ['8', '9', '10', '19', '21'],
        answer: 1,
        explanation: 'Naik-turun → cek 2 larik:\n• Posisi ganjil: 5, 9, 13, 17 (pola +4)\n• Posisi genap: 18, 15, 12, ... (pola −3)\nSuku ke-8 adalah posisi genap → 12 − 3 = 9.',
        whyWrong: 'Opsi E (21) adalah lanjutan larik ganjil (suku ke-9), bukan suku ke-8.'
      }
    ],
    drills: [
      {
        id: 'tiu-der-1',
        prompt: '4, 6, 10, 16, 24, ...',
        options: ['30', '32', '34', '36', '38'],
        answer: 2,
        explanation: 'Deret bertingkat: selisih +2, +4, +6, +8, berikutnya +10 → 24 + 10 = 34.',
        whyWrong: 'Selisih bertambah +2 setiap langkah.'
      },
      {
        id: 'tiu-der-2',
        prompt: '10, 40, 13, 35, 16, 30, ..., ...',
        options: ['19, 25', '18, 25', '19, 24', '20, 25', '25, 19'],
        answer: 0,
        explanation: '2 larik:\n• Larik 1 (ganjil): 10, 13, 16 (+3) → 19\n• Larik 2 (genap): 40, 35, 30 (−5) → 25.',
        whyWrong: 'Opsi E (25, 19) urutannya terbalik.'
      },
      {
        id: 'tiu-der-3',
        prompt: '2, 3, 5, 8, 13, 21, ...',
        options: ['29', '32', '34', '35', '38'],
        answer: 2,
        explanation: 'Pola Fibonacci (jumlah 2 angka sebelumnya): 13 + 21 = 34.',
        whyWrong: '2+3=5, 3+5=8, 5+8=13, 8+13=21, 13+21=34.'
      },
      {
        id: 'tiu-der-4',
        prompt: '4, 8, 5, 10, 7, 14, ...',
        options: ['9', '10', '11', '17', '28'],
        answer: 2,
        explanation: 'Operasi bergantian ×2 lalu −3:\n4×2=8, 8−3=5, 5×2=10, 10−3=7, 7×2=14, 14−3=11.',
        whyWrong: 'Opsi E (28) salah karena langkah setelah ×2 adalah −3, bukan ×2 lagi.'
      },
      {
        id: 'tiu-der-5',
        prompt: '3, 8, 15, 24, 35, ...',
        options: ['44', '46', '48', '49', '50'],
        answer: 2,
        explanation: 'Pola n² − 1 (2²−1, 3²−1, 4²−1, 5²−1, 6²−1 → 7²−1 = 48). Atau selisih ganjil: +5, +7, +9, +11, +13 → 35 + 13 = 48.',
        whyWrong: 'Opsi D (49) adalah 7² tanpa dikurangi 1.'
      },
      {
        id: 'tiu-der-6',
        prompt: '2, 10, 50, 4, 15, 45, 6, 20, ...',
        options: ['25', '35', '40', '42', '55'],
        answer: 2,
        explanation: 'Pola 3 larik (loncat 2):\n• Larik 1: 2, 4, 6 (+2)\n• Larik 2: 10, 15, 20 (+5)\n• Larik 3: 50, 45, ... (−5) → 40.',
        whyWrong: 'Perhatikan panjang deret 8 angka dengan pengelompokan 3-an.'
      },
      {
        id: 'tiu-der-7',
        prompt: '160, 80, 120, 60, 90, 45, ...',
        options: ['22,5', '55', '60', '67,5', '90'],
        answer: 3,
        explanation: 'Operasi bergantian ÷2 lalu ×1,5 (atau ×3/2):\n160÷2=80, 80×1,5=120, 120÷2=60, 60×1,5=90, 90÷2=45, 45×1,5=67,5.',
        whyWrong: 'Opsi A (22,5) membagi dua lagi padahal giliran ×1,5.'
      },
      {
        id: 'tiu-der-8',
        prompt: '1, 8, 27, 64, 125, ...',
        options: ['180', '196', '216', '225', '256'],
        answer: 2,
        explanation: 'Barisan bilangan kubik (pangkat 3): 1³, 2³, 3³, 4³, 5³, berikutnya 6³ = 216.',
        whyWrong: '196 (14²) dan 225 (15²) adalah kuadrat, bukan kubik.'
      }
    ]
  },
  {
    id: 'tiu-perbandingan',
    subtes: 'TIU',
    group: 'Numerik',
    title: 'Perbandingan Kuantitatif',
    shortDesc: 'Membandingkan P vs Q tanpa hitung penuh, sifat pecahan/pangkat, dan jebakan "tidak dapat ditentukan".',
    readMin: 2,
    keywords: ['perbandingan kuantitatif', 'x dan y', 'p dan q', 'tidak dapat ditentukan', 'diskon ganda', 'pangkat'],
    concept: {
      points: [
        '<strong>Prinsip Hemat Waktu:</strong> Anda tidak selalu perlu mencari nilai pasti P dan Q — cukup sederhanakan kedua sisi (kurangi atau bagi bilangan positif yang sama) atau pakai <strong>substitusi uji angka</strong>.',
        '<strong>Uji Batas (Trik Wajib):</strong> Jika ada variabel tanpa syarat ketat, uji minimal <strong>2 nilai berbeda</strong> (positif besar, pecahan <code>0 &lt; x &lt; 1</code>, nol, dan negatif). Jika hasil perbandingan berubah arah (kadang <code>P &gt; Q</code>, kadang <code>P &lt; Q</code>) → jawabannya pasti <strong>Hubungan P dan Q tidak dapat ditentukan</strong>!',
        '<strong>Hukum Penting:</strong><br>• Untuk <code>0 &lt; x &lt; 1</code>: makin tinggi pangkat, nilainya makin <strong>KECIL</strong> (<code>x² &lt; x</code>).<br>• Untuk <code>a &gt; b &gt; 0</code>: kebalikannya berbalik arah (<code>1/a &lt; 1/b</code>).<br>• Diskon bertingkat <code>20% + 10%</code> ≠ diskon <code>30%</code> (hasilnya hanya <code>28%</code>, sehingga harga bayarnya lebih mahal!).'
      ],
      table: {
        title: 'Jebakan Klasik Perbandingan Kuantitatif',
        headers: ['Bentuk Soal', 'Fakta Sebenarnya', 'Kesimpulan'],
        rows: [
          ['<code>a² = 25</code> vs <code>b = 5</code>', '<code>a</code> bisa +5 atau −5', 'Tidak dapat ditentukan (bisa <code>=</code> atau <code>&lt;</code>)'],
          ['<code>0 &lt; x &lt; 1</code>: <code>x²</code> vs <code>x</code>', 'Misal 0,5: 0,25 vs 0,5', '<code>x² &lt; x</code>'],
          ['<code>(n−1)(n+1)</code> vs <code>n²</code>', '<code>n² − 1</code> vs <code>n²</code>', 'Selalu lebih kecil 1 (<code>&lt;</code>)'],
          ['Diskon 30% vs Diskon 20%+10%', 'Bayar 70% vs Bayar 80%×90%=72%', 'Harga diskon tunggal lebih murah']
        ]
      },
      traps: [
        '<strong>Lupa akar negatif:</strong> <code>x² = 16</code> memiliki DUA solusi (<code>+4</code> dan <code>−4</code>), sedangkan <code>√16</code> selalu positif (<code>+4</code> saja)!',
        '<strong>Jangan bagi dengan variabel yang bisa negatif/nol:</strong> Membagi pertidaksamaan dengan bilangan negatif membalik tanda <code>&lt;</code> menjadi <code>&gt;</code>.'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Diketahui X = 1/17 − 1/19 dan Y = 1/18 − 1/20. Hubungan yang tepat antara X dan Y adalah...',
        options: [
          'X > Y',
          'X < Y',
          'X = Y',
          '2X = Y',
          'Hubungan X dan Y tidak dapat ditentukan'
        ],
        answer: 0,
        explanation: 'Samakan bentuk:\n• X = (19 − 17) / (17 × 19) = 2 / 323\n• Y = (20 − 18) / (18 × 20) = 2 / 360\nPembilang sama (2), penyebut X lebih kecil (323 < 360) → nilai X lebih besar (X > Y).',
        whyWrong: 'Tidak perlu hitung hasil desimal; cukup bandingkan penyebut saat pembilang sudah sama.'
      },
      {
        level: 'HOTS',
        prompt: 'Diketahui a² = 25 dan b = 5. Manakah pernyataan yang benar mengenai hubungan a dan b?',
        options: [
          'a > b',
          'a < b',
          'a = b',
          'a = 2b',
          'Hubungan a dan b tidak dapat ditentukan'
        ],
        answer: 4,
        explanation: 'Persamaan a² = 25 menghasilkan a = 5 ATAU a = −5.\n• Jika a = 5 → a = b.\n• Jika a = −5 → a < b.\nKarena ada dua kemungkinan hubungan berbeda, hubungan a dan b tidak dapat ditentukan.',
        whyWrong: 'Jebakan terbesar: langsung menjawab C (a = b) karena melupakan akar negatif (−5).'
      }
    ],
    drills: [
      {
        id: 'tiu-per-1',
        prompt: 'Diketahui P = 33,33% dari 90 dan Q = 25% dari 120. Hubungan P dan Q adalah...',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'],
        answer: 2,
        explanation: 'P = (1/3) × 90 = 30. Q = (1/4) × 120 = 30. Maka P = Q.',
        whyWrong: 'Ubah persen ke pecahan biasa untuk hasil eksak.'
      },
      {
        id: 'tiu-per-2',
        prompt: 'Jika 0 < x < 1, manakah hubungan yang tepat antara P = x² dan Q = x?',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'],
        answer: 1,
        explanation: 'Uji dengan x = 1/2: P = (1/2)² = 1/4, Q = 1/2. Jelas 1/4 < 1/2, sehingga P < Q.',
        whyWrong: 'Bilangan pecahan murni (antara 0 dan 1) menjadi semakin kecil jika dipangkatkan.'
      },
      {
        id: 'tiu-per-3',
        prompt: 'Diketahui 2a + 3b = 18. Jika P = 4a + 6b dan Q = 35, maka...',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = Q − 1', 'Tidak dapat ditentukan'],
        answer: 0,
        explanation: 'Perhatikan bahwa P = 4a + 6b = 2(2a + 3b) = 2(18) = 36. Karena 36 > 35, maka P > Q.',
        whyWrong: 'Tidak perlu mencari nilai a dan b satu per satu; langsung kalikan persamaan dengan 2.'
      },
      {
        id: 'tiu-per-4',
        prompt: 'Diketahui P = 2025 × 2027 dan Q = 2026². Hubungan P dan Q adalah...',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = Q + 1', 'Tidak dapat ditentukan'],
        answer: 1,
        explanation: 'Misalkan n = 2026. Maka P = (n − 1)(n + 1) = n² − 1, sedangkan Q = n². Jelas n² − 1 < n², sehingga P < Q.',
        whyWrong: 'Gunakan pola (n−1)(n+1) = n² − 1; selesai dalam 3 detik.'
      },
      {
        id: 'tiu-per-5',
        prompt: 'Jika x > y > 0, bandingkan P = 1/x dan Q = 1/y.',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = −Q', 'Tidak dapat ditentukan'],
        answer: 1,
        explanation: 'Uji angka x = 4, y = 2 (keduanya positif): P = 1/4 dan Q = 1/2 → P < Q.',
        whyWrong: 'Untuk bilangan positif, pembagi lebih besar menghasilkan pecahan lebih kecil.'
      },
      {
        id: 'tiu-per-6',
        prompt: 'Diketahui a + b = 10. Jika P = a dan Q = b, maka hubungan P dan Q adalah...',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Tidak dapat ditentukan'],
        answer: 4,
        explanation: 'Bisa a = 8, b = 2 (P > Q), bisa a = 5, b = 5 (P = Q), bisa a = 2, b = 8 (P < Q). Hubungan tidak dapat ditentukan.',
        whyWrong: 'Satu persamaan dengan dua variabel bebas tidak menentukan mana yang lebih besar.'
      },
      {
        id: 'tiu-per-7',
        prompt: 'Diketahui P = √64 + √36 dan Q = √(64 + 36). Hubungan P dan Q adalah...',
        options: ['P > Q', 'P < Q', 'P = Q', '2P = Q', 'Tidak dapat ditentukan'],
        answer: 0,
        explanation: 'P = 8 + 6 = 14. Q = √100 = 10. Maka P > Q.',
        whyWrong: 'Ingat sifat √a + √b > √(a + b) untuk a, b > 0.'
      },
      {
        id: 'tiu-per-8',
        prompt: 'Sebuah jas berharga Rp200.000. P adalah harga bayar setelah diskon tunggal 30%. Q adalah harga bayar setelah diskon 20% lalu diskon tambahan 10%. Hubungan P dan Q adalah...',
        options: ['P > Q', 'P < Q', 'P = Q', 'P = Q + 4.000', 'Tidak dapat ditentukan'],
        answer: 1,
        explanation: '• P = 70% × 200.000 = Rp140.000.\n• Q = 80% × 200.000 = Rp160.000 → diskon 10% lagi = 90% × 160.000 = Rp144.000.\nMaka P < Q.',
        whyWrong: 'Jebakan klasik: mengira diskon 20% + 10% sama dengan 30% (C salah).'
      }
    ]
  }
]);

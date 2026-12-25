window.CPNS.registerTopics([
  {
    id: 'tiu-silogisme',
    subtes: 'TIU',
    group: 'Verbal',
    title: 'Silogisme (Deduktif)',
    shortDesc: 'Modus Ponens, Modus Tollens, Silogisme Hipotetis, kuantor Semua/Sebagian, dan ekuivalensi logika.',
    readMin: 3,
    keywords: ['silogisme', 'modus ponens', 'modus tollens', 'kuantor', 'semua', 'sebagian', 'ekuivalensi', 'ingkaran', 'negasi'],
    concept: {
      points: [
        '<strong>Aturan Emas:</strong> Tarik kesimpulan <strong>HANYA dari premis yang diberikan</strong>, jangan pakai asumsi dunia nyata.',
        '<strong>Aturan Kuantor (Semua vs Sebagian):</strong><br>• <em>Semua + Semua</em> → Kesimpulan pasti <strong>Semua</strong>.<br>• <em>Semua + Sebagian</em> → Kesimpulan wajib <strong>Sebagian / Ada / Beberapa</strong>.<br>• <em>Sebagian + Sebagian</em> → <strong>Tidak dapat ditarik kesimpulan pasti</strong> (kecuali syarat eksplisit irisan).',
        '<strong>Hukum Negasi (Ingkaran):</strong><br>• Ingkaran <em>"Semua A adalah B"</em> = <strong>"Sebagian/Ada A yang BUKAN B"</strong> (bukan "Semua A bukan B"!).<br>• Ingkaran <em>"p dan q"</em> = <strong>"~p atau ~q"</strong>; Ingkaran <em>"p atau q"</em> = <strong>"~p dan ~q"</strong>.<br>• Ingkaran <em>"Jika p maka q"</em> = <strong>"p dan ~q"</strong>.'
      ],
      formulas: [
        { label: 'Modus Ponens', expr: 'p → q ; p  ∴  q' },
        { label: 'Modus Tollens', expr: 'p → q ; ~q  ∴  ~p' },
        { label: 'Silogisme Hipotetis', expr: 'p → q ; q → r  ∴  p → r' },
        { label: 'Kontraposisi (Ekuivalen)', expr: 'p → q  ≡  ~q → ~p' }
      ],
      traps: [
        '<strong>Kesalahan Terbesar (Invers & Konvers):</strong> Dari <code>p → q</code> dan <code>~p</code> <strong>TIDAK BISA</strong> disimpulkan <code>~q</code>! Begitu pula dari <code>p → q</code> dan <code>q</code> <strong>TIDAK BISA</strong> disimpulkan <code>p</code>.',
        '<strong>Arti "Sebagian":</strong> Dalam logika formal, "Sebagian A adalah B" berarti <em>minimal ada satu A yang B</em> (tidak otomatis berarti sisanya bukan B).'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Premis 1: Jika peserta lolos ambang batas SKD, maka peserta berhak mengikuti SKB.\nPremis 2: Rina tidak berhak mengikuti SKB.\n\nKesimpulan yang sah adalah...',
        options: [
          'Rina lolos ambang batas SKD.',
          'Rina tidak lolos ambang batas SKD.',
          'Sebagian peserta yang lolos tidak ikut SKB.',
          'Jika Rina ikut SKB, maka ia tidak lolos SKD.',
          'Tidak dapat ditarik kesimpulan.'
        ],
        answer: 1,
        explanation: 'Gunakan Modus Tollens: (p → q) dan (~q), maka kesimpulan sahnya (~p): "Rina tidak lolos ambang batas SKD."',
        whyWrong: 'Bentuk ini sah secara deduktif (Modus Tollens), jadi bukan "tidak dapat disimpulkan" (E).'
      },
      {
        level: 'Standar',
        prompt: 'Premis 1: Semua pegawai di Bidang A menguasai Excel.\nPremis 2: Sebagian pegawai yang menguasai Excel berasal dari lulusan Akuntansi.\n\nKesimpulan yang tepat adalah...',
        options: [
          'Semua pegawai di Bidang A lulusan Akuntansi.',
          'Sebagian pegawai di Bidang A pasti lulusan Akuntansi.',
          'Semua lulusan Akuntansi bekerja di Bidang A.',
          'Sebagian yang menguasai Excel adalah lulusan Akuntansi, namun belum tentu termasuk pegawai Bidang A.',
          'Tidak ada pegawai Bidang A yang lulusan Akuntansi.'
        ],
        answer: 3,
        explanation: 'Diagram Venn: himpunan Bidang A berada di dalam himpunan Penguasa Excel. Irisan "Lulusan Akuntansi" dengan "Penguasa Excel" bisa saja di luar lingkaran Bidang A, sehingga tidak bisa dipastikan menyentuh Bidang A.',
        whyWrong: 'Jebakan klasik adalah memilih B! Karena "menguasai Excel" adalah himpunan lebih luas, "sebagian" di premis 2 belum tentu jatuh ke dalam subset Bidang A.'
      }
    ],
    drills: [
      {
        id: 'tiu-sil-1',
        prompt: 'Premis 1: Jika hujan deras turun, maka jalan protokol tergenang.\nPremis 2: Jika jalan protokol tergenang, maka lalu lintas macet.\n\nKesimpulan yang sah adalah...',
        options: [
          'Jika lalu lintas macet, maka hujan deras turun.',
          'Jika tidak hujan deras, maka lalu lintas tidak macet.',
          'Jika hujan deras turun, maka lalu lintas macet.',
          'Hujan deras selalu terjadi saat lalu lintas macet.',
          'Jika jalan protokol tidak tergenang, maka tidak macet.'
        ],
        answer: 2,
        explanation: 'Silogisme Hipotetis: (p → q) dan (q → r) menghasilkan (p → r): Jika hujan deras turun, maka lalu lintas macet.',
        whyWrong: 'Opsi A adalah konvers (tidak sah); opsi B adalah invers (tidak sah).'
      },
      {
        id: 'tiu-sil-2',
        prompt: 'Premis 1: Semua ASN wajib menjunjung tinggi netralitas.\nPremis 2: Sebagian peserta seminar hari ini adalah ASN.\n\nKesimpulan yang paling tepat adalah...',
        options: [
          'Semua peserta seminar wajib menjunjung tinggi netralitas.',
          'Sebagian peserta seminar wajib menjunjung tinggi netralitas.',
          'Semua yang menjunjung netralitas adalah peserta seminar.',
          'Sebagian ASN tidak wajib menjunjung tinggi netralitas.',
          'Tidak ada peserta seminar yang merupakan ASN.'
        ],
        answer: 1,
        explanation: 'Sebagian peserta seminar = ASN, dan SEMUA ASN wajib netral → maka sebagian peserta seminar (yang ASN tersebut) pasti wajib menjunjung tinggi netralitas.',
        whyWrong: 'Karena premis 2 memakai "Sebagian", kesimpulan tidak boleh memakai "Semua" (A salah).'
      },
      {
        id: 'tiu-sil-3',
        prompt: 'Pernyataan yang EKUIVALEN secara logika dengan kalimat:\n"Jika anggaran disetujui, maka pembangunan jembatan dimulai." adalah...',
        options: [
          'Jika pembangunan jembatan dimulai, maka anggaran disetujui.',
          'Jika anggaran tidak disetujui, maka pembangunan jembatan tidak dimulai.',
          'Jika pembangunan jembatan tidak dimulai, maka anggaran tidak disetujui.',
          'Anggaran disetujui dan pembangunan jembatan tidak dimulai.',
          'Anggaran tidak disetujui atau pembangunan jembatan tidak dimulai.'
        ],
        answer: 2,
        explanation: 'Ekuivalensi kontraposisi: (p → q) ≡ (~q → ~p). Jadi "Jika pembangunan jembatan tidak dimulai, maka anggaran tidak disetujui."',
        whyWrong: 'Opsi A (q → p) dan B (~p → ~q) tidak ekuivalen dengan p → q.'
      },
      {
        id: 'tiu-sil-4',
        prompt: 'Ingkaran (negasi) yang tepat dari pernyataan: "Semua peserta ujian membawa kartu identitas." adalah...',
        options: [
          'Semua peserta ujian tidak membawa kartu identitas.',
          'Tidak ada peserta ujian yang membawa kartu identitas.',
          'Sebagian peserta ujian tidak membawa kartu identitas.',
          'Sebagian peserta ujian membawa kartu identitas.',
          'Hanya satu peserta ujian yang membawa kartu identitas.'
        ],
        answer: 2,
        explanation: 'Negasi kuantor universal "Semua x adalah P" adalah kuantor eksistensial "Ada/Sebagian x yang BUKAN P".',
        whyWrong: 'Jebakan paling sering: mengira negasi "Semua" adalah "Tidak ada satupun" (A/B). Cukup 1 pengecualian untuk menggugurkan "Semua".'
      },
      {
        id: 'tiu-sil-5',
        prompt: 'Premis 1: Jika berkas lengkap dan tepat waktu, maka pelamar lulus seleksi administrasi.\nPremis 2: Budi tidak lulus seleksi administrasi.\n\nKesimpulan yang sah adalah...',
        options: [
          'Berkas Budi tidak lengkap dan tidak tepat waktu.',
          'Berkas Budi tidak lengkap atau tidak tepat waktu.',
          'Berkas Budi lengkap tetapi tidak ikut ujian.',
          'Budi pasti terlambat mengirim berkas.',
          'Berkas Budi pasti tidak lengkap.'
        ],
        answer: 1,
        explanation: 'Modus Tollens: ~q → ~(p ∧ r). Menurut Hukum De Morgan, ~(p ∧ r) ≡ (~p ∨ ~r): "tidak lengkap ATAU tidak tepat waktu".',
        whyWrong: 'Opsi A memakai "dan" (salah De Morgan); opsi D & E memaksa salah satu saja.'
      },
      {
        id: 'tiu-sil-6',
        prompt: 'Premis 1: Tidak ada buah mangga yang berwarna biru.\nPremis 2: Semua yang ada di keranjang X berwarna biru.\n\nKesimpulan yang tepat adalah...',
        options: [
          'Sebagian buah mangga ada di keranjang X.',
          'Tidak ada buah mangga di keranjang X.',
          'Semua isi keranjang X adalah buah mangga.',
          'Sebagian isi keranjang X tidak berwarna biru.',
          'Keranjang X pasti kosong.'
        ],
        answer: 1,
        explanation: 'Himpunan Mangga terpisah total dari himpunan Biru. Karena semua isi keranjang X berada di dalam himpunan Biru, maka mustahil ada mangga di keranjang X.',
        whyWrong: 'Opsi E keliru karena keranjang X bisa berisi benda lain berwarna biru.'
      },
      {
        id: 'tiu-sil-7',
        prompt: 'Premis 1: Jika rapat dimulai pukul 09.00, maka semua kepala seksi hadir.\nPremis 2: Rapat tidak dimulai pukul 09.00.\n\nKesimpulan yang sah secara logika adalah...',
        options: [
          'Semua kepala seksi tidak hadir.',
          'Sebagian kepala seksi tidak hadir.',
          'Rapat dibatalkan.',
          'Semua kepala seksi tetap hadir.',
          'Tidak dapat ditarik kesimpulan pasti tentang kehadiran kepala seksi.'
        ],
        answer: 4,
        explanation: 'Dari (p → q) dan (~p), tidak ada aturan penarikan kesimpulan yang sah (kesalahan invers). Bisa saja rapat mulai 09.30 dan kepala seksi tetap hadir atau tidak.',
        whyWrong: 'Opsi A & B terjebak kesalahan invers (~p dianggap mengakibatkan ~q).'
      },
      {
        id: 'tiu-sil-8',
        prompt: 'Premis 1: Setiap peserta yang mendapat nilai TIU di bawah 80 dinyatakan gugur.\nPremis 2: Dika tidak dinyatakan gugur.\nPremis 3: Semua peserta yang tidak gugur berhak masuk pemeringkatan.\n\nKesimpulan yang sah adalah...',
        options: [
          'Nilai TIU Dika kurang dari 80 dan masuk pemeringkatan.',
          'Nilai TIU Dika minimal 80 dan Dika berhak masuk pemeringkatan.',
          'Nilai TIU Dika pasti tepat 80.',
          'Dika tidak masuk pemeringkatan.',
          'Sebagian peserta yang gugur nilai TIU-nya di atas 80.'
        ],
        answer: 1,
        explanation: 'Premis 1 & 2 (Modus Tollens): karena Dika tidak gugur, nilai TIU Dika tidak di bawah 80 (minimal 80). Premis 3 (Modus Ponens): Dika berhak masuk pemeringkatan.',
        whyWrong: 'Opsi C salah karena "tidak di bawah 80" berarti ≥ 80 (bukan harus tepat 80).'
      }
    ]
  },
  {
    id: 'tiu-induktif',
    subtes: 'TIU',
    group: 'Verbal',
    title: 'Penalaran Induktif & Analogi',
    shortDesc: 'Analogi hubungan kalimat sepadan, pola sebab-akibat, dan menarik simpulan logis bacaan singkat.',
    readMin: 2,
    keywords: ['analogi', 'induktif', 'hubungan kata', 'padanan', 'kalimat setara', 'kesimpulan', 'sebab akibat'],
    concept: {
      points: [
        '<strong>Trik Utama Analogi CPNS Modern (Analogi Kalimat):</strong> Buat <strong>1 kalimat penghubung spesifik</strong> antara kata/konsep di soal, lalu uji persis dengan kalimat yang sama ke opsi A–E. Arah hubungan <strong>tidak boleh terbalik</strong>!',
        '<strong>Pola Hubungan Paling Sering Keluar:</strong> Profesi ↔ Alat/Hasil, Bagian ↔ Keseluruhan, Sebab ↔ Akibat, Intensitas/Derajat (<em>hangat : panas</em>), Bahan baku ↔ Produk, Ruang ↔ Fungsi.',
        '<strong>Penalaran Induktif (Teks Singkat):</strong> Pilih kesimpulan yang <strong>mencakup seluruh fakta</strong> dalam bacaan tanpa melebih-lebihkan (hindari kata mutlak seperti <em>selalu, pasti semua, satu-satunya</em> bila teks hanya menyebut sebagian/kecenderungan).'
      ],
      table: {
        title: 'Template Cepat Uji Arah Analogi',
        headers: ['Jenis Hubungan', 'Contoh Soal', 'Kalimat Penghubung Uji'],
        rows: [
          ['<strong>Alat & Pengukuran</strong>', 'Termometer : Suhu', '"[X] adalah alat untuk mengukur [Y]."'],
          ['<strong>Profesi & Tempat</strong>', 'Hakim : Pengadilan', '"[X] bekerja utama di [Y]."'],
          ['<strong>Sebab → Akibat</strong>', 'Kemarau : Kekeringan', '"[X] yang berkepanjangan menyebabkan [Y]."'],
          ['<strong>Derajat / Intensitas</strong>', 'Gerimis : Badai', '"[X] adalah bentuk ringan dari [Y]."']
        ]
      },
      traps: [
        '<strong>Arah Terbalik:</strong> <em>Dokter : Stetoskop</em> TIDAK setara dengan <em>Palu : Hakim</em> (urutan benar: <em>Hakim : Palu</em>).',
        '<strong>Makna Terlalu Umum:</strong> Jika 2 opsi sama-sama cocok dengan kalimat umum, persempit kalimat penghubungnya (misal: bahan <em>alami</em> vs <em>olahan</em>, atau objek <em>hidup</em> vs <em>mati</em>).'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Hubungan objek pada kalimat: "Arsitek merancang bangunan dengan bantuan penggaris" setara dengan...',
        options: [
          'Koki memasak resep dengan bantuan restoran.',
          'Penjahit membuat pakaian dengan bantuan mesin jahit.',
          'Nelayan menjual pasar dengan bantuan perahu.',
          'Siswa membaca perpustakaan dengan bantuan buku.',
          'Petani menanam traktor dengan bantuan padi.'
        ],
        answer: 1,
        explanation: 'Pola: [Profesi] menghasilkan [Produk] dengan alat [Alat]. "Penjahit" (profesi) membuat "pakaian" (produk) dengan "mesin jahit" (alat).',
        whyWrong: 'A: restoran = tempat, bukan alat; C & D: objek tempat tertukar dengan produk; E: traktor & padi terbalik.'
      },
      {
        level: 'HOTS',
        prompt: 'Data lima tahun terakhir menunjukkan bahwa setiap kali suku bunga acuan naik tajam, penyaluran kredit properti melambat dalam dua kuartal berikutnya. Pada awal tahun ini, bank sentral kembali menaikkan suku bunga acuan secara signifikan.\n\nSimpulan induktif yang PALING MUNGKIN terjadi adalah...',
        options: [
          'Seluruh bank pasti menghentikan kredit properti tahun ini.',
          'Penyaluran kredit properti berpotensi melambat dalam dua kuartal mendatang.',
          'Harga semua rumah akan turun hingga 50%.',
          'Kenaikan suku bunga tidak memengaruhi sektor properti.',
          'Masyarakat pasti beralih membeli kendaraan bermotor.'
        ],
        answer: 1,
        explanation: 'Kesimpulan induktif yang valid mengikuti pola historis secara proporsional menggunakan kata probabilistik ("berpotensi/cenderung melambat"), tidak melampaui data.',
        whyWrong: 'Opsi A, C, E terlalu ekstrem/menambah informasi luar teks; D bertentangan dengan data.'
      }
    ],
    drills: [
      {
        id: 'tiu-ind-1',
        prompt: 'BAROMETER : TEKANAN UDARA = ... : ...',
        options: [
          'Higrometer : Kelembapan udara',
          'Kompas : Kecepatan angin',
          'Jam : Jarak tempuh',
          'Penggaris : Berat benda',
          'Termometer : Curah hujan'
        ],
        answer: 0,
        explanation: 'Kalimat uji: "[X] adalah alat untuk mengukur [Y]." Barometer mengukur tekanan udara; Higrometer mengukur kelembapan udara.',
        whyWrong: 'Kompas = arah mata angin; Penggaris = panjang; Termometer = suhu.'
      },
      {
        id: 'tiu-ind-2',
        prompt: 'HUBUNGAN KALIMAT: "Kertas dibuat dari bubur kayu untuk dicetak menjadi buku" setara dengan...',
        options: [
          'Tepung dibuat dari gandum untuk diolah menjadi roti.',
          'Batu bata dibuat dari rumah untuk dibangun menjadi semen.',
          'Kain dibuat dari baju untuk dijahit menjadi benang.',
          'Kopi dibuat dari gelas untuk diseduh menjadi air.',
          'Besi dibuat dari jembatan untuk dicetak menjadi baja.'
        ],
        answer: 0,
        explanation: 'Pola berurutan: [Bahan setengah jadi] berasal dari [Bahan mentah] untuk menjadi [Produk akhir]. Tepung ← gandum → roti.',
        whyWrong: 'Opsi B, C, D, E urutan bahan mentah dan produk akhirnya terbalik.'
      },
      {
        id: 'tiu-ind-3',
        prompt: 'API : BAKAR : ABU = ...',
        options: [
          'Air : Basah : Kering',
          'Bakteri : Infeksi : Demam',
          'Kayu : Gergaji : Hutan',
          'Hujan : Payung : Awan',
          'Es : Dingin : Salju'
        ],
        answer: 1,
        explanation: 'Pola berantai sebab-proses-akibat: Api → (menimbulkan proses) bakar → (menghasilkan akibat) abu. Bakteri → infeksi → demam.',
        whyWrong: 'Opsi A berakhir antonim; C, D, E tidak membentuk rantai sebab-proses-akibat.'
      },
      {
        id: 'tiu-ind-4',
        prompt: 'Dalam tiga bulan berturut-turut, kunjungan loket tatap muka di Dinas Dukcapil menurun 40%, sementara pengajuan layanan melalui aplikasi daring meningkat 65% dengan tingkat kepuasan 92%.\n\nSimpulan yang PALING TEPAT berdasarkan fakta tersebut adalah...',
        options: [
          'Masyarakat semakin beralih memanfaatkan layanan daring Dukcapil.',
          'Loket tatap muka harus ditutup total minggu depan.',
          'Masyarakat tidak lagi membutuhkan dokumen kependudukan.',
          'Aplikasi daring tidak pernah mengalami gangguan teknis.',
          'Pelayanan tatap muka memiliki tingkat kepuasan nol persen.'
        ],
        answer: 0,
        explanation: 'Penurunan kunjungan fisik yang diiringi lonjakan penggunaan dan kepuasan aplikasi daring mengindikasikan peralihan preferensi masyarakat ke layanan digital.',
        whyWrong: 'Opsi B, C, D, E merupakan loncatan asumsi di luar data.'
      },
      {
        id: 'tiu-ind-5',
        prompt: 'PROLOG : EPILOG = ... : ...',
        options: [
          'Hulu : Hilir',
          'Buku : Halaman',
          'Pena : Tinta',
          'Atap : Genteng',
          'Pintu : Kunci'
        ],
        answer: 0,
        explanation: 'Hubungan bagian awal ↔ bagian akhir dari satu kesatuan. Prolog (pembuka) : Epilog (penutup) = Hulu (awal sungai) : Hilir (ujung sungai).',
        whyWrong: 'Opsi B–E adalah hubungan benda dengan bagian/pasangannya, bukan awal-akhir.'
      },
      {
        id: 'tiu-ind-6',
        prompt: 'INSOMNIA : TIDUR = ... : ...',
        options: [
          'Amnesia : Ingatan',
          'Anemia : Tulang',
          'Rabun : Pendengaran',
          'Flu : Pencernaan',
          'Asma : Penglihatan'
        ],
        answer: 0,
        explanation: 'Kalimat uji: "[X] adalah gangguan/kehilangan fungsi pada [Y]." Insomnia = gangguan tidur; Amnesia = kehilangan ingatan.',
        whyWrong: 'Anemia = darah (bukan tulang); Rabun = penglihatan; Asma = pernapasan.'
      },
      {
        id: 'tiu-ind-7',
        prompt: 'Sebuah survei pada 500 kantor pemerintah menemukan bahwa unit kerja yang menerapkan rapat berdiri (stand-up meeting) berdurasi 15 menit memiliki ketepatan waktu penyelesaian tugas 28% lebih tinggi dibandingkan unit yang mengadakan rapat duduk 2 jam.\n\nPernyataan yang PALING DIDUKUNG oleh survei tersebut adalah...',
        options: [
          'Rapat yang lebih singkat dan terfokus berkorelasi positif dengan ketepatan waktu kerja.',
          'Semua rapat di kantor pemerintah harus dihapuskan.',
          'Rapat selama 2 jam selalu menghasilkan keputusan yang salah.',
          'Rapat berdiri adalah satu-satunya faktor penentu kinerja pegawai.',
          'Pegawai tidak boleh duduk saat bekerja di kantor.'
        ],
        answer: 0,
        explanation: 'Data menunjukkan korelasi positif antara rapat singkat 15 menit dengan ketepatan penyelesaian tugas lebih tinggi (+28%).',
        whyWrong: 'Opsi B, C, D memakai kata ekstrem ("semua", "selalu", "satu-satunya") yang tidak didukung data survei.'
      },
      {
        id: 'tiu-ind-8',
        prompt: 'OBAT : APOTEKER = PUTUSAN : ...',
        options: [
          'Hakim',
          'Terdakwa',
          'Saksi',
          'Penjara',
          'Polisi'
        ],
        answer: 0,
        explanation: 'Hubungan [Objek/Produk resmi] : [Profesi yang berwenang menetapkan/meracik]. Obat diracik/diserahkan secara sah oleh Apoteker; Putusan pengadilan ditetapkan oleh Hakim.',
        whyWrong: 'Terdakwa, saksi, dan polisi tidak menetapkan putusan pengadilan.'
      }
    ]
  },
  {
    id: 'tiu-analitis',
    subtes: 'TIU',
    group: 'Verbal',
    title: 'Penalaran Analitis',
    shortDesc: 'Trik cepat soal urutan ranking, duduk melingkar, jadwal, dan syarat bersyarat dengan sketsa garis.',
    readMin: 2,
    keywords: ['analitis', 'urutan', 'posisi duduk', 'meja bundar', 'ranking', 'jadwal', 'syarat', 'logika posisi'],
    concept: {
      points: [
        '<strong>Aturan 1 — Langsung Visualisasikan:</strong> Jangan hafal di kepala! Gambar cepat di kertas coretan: garis urutan <code>1 - 2 - 3 - 4 - 5</code>, atau lingkaran dengan slot arah jam untuk <strong>meja bundar</strong>.',
        '<strong>Aturan 2 — Mulai dari Syarat PASTI (Anchor):</strong> Cari dulu petunjuk yang mengunci posisi absolut (misal <em>"C duduk di kursi ke-3"</em> atau <em>"A tepat di depan D"</em>), baru masukkan syarat relatif (<em>"B di sebelah kiri E"</em>).',
        '<strong>Aturan 3 — Gunakan Simbol Singkat:</strong> <code>A > B</code> (A lebih tinggi/duluan dari B), <code>[C-D]</code> (C & D bersebelahan), <code>X ≠ 1</code> (X bukan di posisi 1).',
        '<strong>Meja Bundar (n kursi genap):</strong> "Berhadapan" berarti jaraknya tepat <code>n/2</code> kursi (misal 6 kursi: 1↔4, 2↔5, 3↔6). Perhatikan perspektif <em>kiri/kanan menghadap ke tengah meja</em>!'
      ],
      table: {
        title: 'Cara Cepat Memilih Strategi Sketsa',
        headers: ['Tipe Soal', 'Sketsa Coretan', 'Kunci Eliminasi'],
        rows: [
          ['<strong>Urutan / Ranking</strong>', 'Tanda <code>&gt;</code> atau slot <code>1 _ _ _ 5</code>', 'Tulis posisi pasti dulu, lalu gabungkan rantai ketidaksamaan.'],
          ['<strong>Meja Bundar</strong>', 'Lingkaran + titik arah jam (12, 2, 4, 6, 8, 10)', 'Kunci pasangan "berhadapan", lalu cek kanan/kiri menghadap pusat.'],
          ['<strong>Jadwal / Pilihan Tim</strong>', 'Tabel kecil atau panah syarat <code>A → B</code>', 'Eliminasi opsi yang melanggar 1 syarat saja (tercepat!).']
        ]
      },
      traps: [
        '<strong>"Di antara" ≠ "tepat di sebelah":</strong> "B di antara A dan C" bisa berarti urutan <code>A - D - B - C</code>, kecuali ada kata <em>"tepat di antara"</em> atau <em>"bersebelahan"</em>.',
        '<strong>Cek opsi sambil jalan:</strong> Pada soal syarat pemilihan tim/jadwal, sering kali mengecek 5 opsi terhadap syarat paling ketat langsung menyingkirkan 4 opsi dalam 15 detik!'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Lima pelamar (Andi, Budi, Citra, Dewi, Eka) mengikuti wawancara secara berurutan:\n• Citra diwawancarai tepat sebelum Eka.\n• Dewi berada pada urutan paling akhir.\n• Andi diwawancarai lebih awal daripada Budi, tetapi setelah Eka.\n\nSiapakah yang diwawancarai pada urutan PERTAMA?',
        options: [
          'Andi',
          'Budi',
          'Citra',
          'Dewi',
          'Eka'
        ],
        answer: 2,
        explanation: 'Susun dari akhir/anchor:\n• Dewi = 5.\n• Andi sebelum Budi, tapi setelah Eka → Eka → Andi → Budi.\n• Citra tepat sebelum Eka → [Citra, Eka].\nUrutan lengkap: 1. Citra — 2. Eka — 3. Andi — 4. Budi — 5. Dewi.',
        whyWrong: 'Semua posisi terkunci tunggal sehingga urutan ke-1 pasti Citra.'
      },
      {
        level: 'HOTS',
        prompt: 'Enam orang (P, Q, R, S, T, U) duduk mengelilingi meja bundar menghadap ke tengah:\n• P duduk berhadapan dengan S.\n• Q duduk tepat di sebelah kanan P.\n• R duduk berhadapan dengan Q.\n• T duduk di sebelah kiri P.\n\nSiapakah yang duduk tepat di sebelah kanan S?',
        options: [
          'P',
          'Q',
          'R',
          'T',
          'U'
        ],
        answer: 2,
        explanation: 'Letakkan searah jam (menghadap pusat → "kanan" = berlawanan jarum jam):\n• P di posisi jam 6 → S di jam 12 (berhadapan).\n• Kanan P = jam 4 → Q di jam 4.\n• R berhadapan Q → R di jam 10.\n• Kiri P = jam 8 → T di jam 8.\n• Sisa 1 kursi: U di jam 2.\nKarena S di jam 12 menghadap ke tengah (bawah), sisi KANAN S adalah jam 10, yaitu R!',
        whyWrong: 'Jebakan klasik meja bundar: lupa membalik perspektif saat duduk di jam 12! Dari jam 12 menghadap pusat, kanan = jam 10 (R), kiri = jam 2 (U).'
      }
    ],
    drills: [
      {
        id: 'tiu-ana-1',
        prompt: 'Skor tryout lima peserta: Fajar lebih tinggi dari Gita, tetapi lebih rendah dari Hadi. Intan lebih tinggi dari Hadi. Joko lebih rendah dari Gita.\n\nSiapakah yang meraih skor TERENDAH kedua?',
        options: [
          'Fajar',
          'Gita',
          'Hadi',
          'Intan',
          'Joko'
        ],
        answer: 1,
        explanation: 'Rantai dari tertinggi ke terendah: Intan > Hadi > Fajar > Gita > Joko. Terendah ke-1 = Joko; terendah ke-2 = Gita.',
        whyWrong: 'Hati-hati membaca "terendah kedua" (Gita), bukan terendah pertama (Joko) atau tertinggi kedua (Hadi).'
      },
      {
        id: 'tiu-ana-2',
        prompt: 'Dalam satu tim audit harus dipilih 3 orang dari 5 pegawai (A, B, C, D, E) dengan syarat:\n• Jika A dipilih, maka B wajib dipilih.\n• C dan D tidak boleh dipilih bersamaan.\n• E wajib dipilih jika D tidak dipilih.\n\nKomposisi tim berikut yang MEMENUHI seluruh syarat adalah...',
        options: [
          'A, C, D',
          'A, C, E',
          'B, C, D',
          'A, B, E',
          'C, D, E'
        ],
        answer: 3,
        explanation: 'Uji cepat ke syarat:\n• A, B, E: A dipilih → B ada (✓); C & D tidak bersama (✓); D tidak dipilih → E ada (✓). Semua terpenuhi!',
        whyWrong: 'A, C, E gagal karena ada A tapi tidak ada B; A/C/E (opsi A, C, E) gagal karena C & D bersama.'
      },
      {
        id: 'tiu-ana-3',
        prompt: 'Lima ruangan kantor (M, N, O, P, Q) berjajar lurus dari kiri ke kanan (1 sampai 5):\n• O tepat di tengah (nomor 3).\n• M tepat di sebelah kiri O.\n• Q di ujung paling kanan.\n• P tidak bersebelahan dengan Q.\n\nRuangan yang berada di nomor 1 (paling kiri) adalah...',
        options: [
          'M',
          'N',
          'O',
          'P',
          'Q'
        ],
        answer: 3,
        explanation: 'Slot 1–5: O = 3, M = 2 (kiri O), Q = 5 (paling kanan). Tersisa slot 1 dan 4 untuk P dan N. Karena P tidak boleh bersebelahan dengan Q (slot 5), maka P tidak boleh di 4 → P = 1 dan N = 4.',
        whyWrong: 'Urutan lengkap: 1:P, 2:M, 3:O, 4:N, 5:Q.'
      },
      {
        id: 'tiu-ana-4',
        prompt: 'Empat mata pelajaran (TWK, TIU, TKP, Bahasa) dijadwalkan Senin sampai Kamis (masing-masing 1 hari):\n• TIU dijadwalkan tepat sehari sebelum TKP.\n• TWK bukan pada hari Senin.\n• Bahasa dijadwalkan pada hari Kamis.\n\nJadwal yang pasti BENAR adalah...',
        options: [
          'TIU pada hari Senin dan TWK pada hari Rabu.',
          'TKP pada hari Senin dan TIU pada hari Selasa.',
          'TWK pada hari Selasa dan TIU pada hari Rabu.',
          'TIU pada hari Selasa dan TKP pada hari Rabu.',
          'TKP pada hari Kamis.'
        ],
        answer: 0,
        explanation: 'Kamis = Bahasa. Tersisa Senin, Selasa, Rabu untuk [TIU-TKP] dan TWK. Karena TWK ≠ Senin dan [TIU-TKP] harus berurutan, satu-satunya cara agar TWK bukan Senin adalah Senin=TIU, Selasa=TKP, Rabu=TWK.',
        whyWrong: 'Jika Selasa=TIU & Rabu=TKP (D), maka TWK terpaksa di Senin (melanggar syarat!).'
      },
      {
        id: 'tiu-ana-5',
        prompt: 'Enam orang duduk di meja bundar (A, B, C, D, E, F) menghadap ke tengah:\n• A berhadapan dengan D.\n• B tepat di sebelah kiri A.\n• E berhadapan dengan B.\n• C duduk di antara A dan E.\n\nSiapakah yang duduk berhadapan dengan C?',
        options: [
          'A',
          'B',
          'D',
          'E',
          'F'
        ],
        answer: 4,
        explanation: 'Sudah ada 2 pasangan berhadapan: (A ↔ D) dan (B ↔ E). Dari 6 orang, sisa 2 orang yang belum berpasangan hanyalah C dan F → pasti C berhadapan dengan F! (Tidak perlu gambar penuh — 5 detik selesai!).',
        whyWrong: 'Trik eliminasi pasangan: di meja bundar genap (6 kursi), jika 2 pasangan berhadapan sudah diketahui, 2 orang tersisa otomatis saling berhadapan.'
      },
      {
        id: 'tiu-ana-6',
        prompt: 'Jarak Kota K ke L adalah 10 km. Kota M terletak di antara K dan L dengan jarak 4 km dari K. Kota N terletak tepat di tengah-tengah antara M dan L. Berapa jarak Kota K ke Kota N?',
        options: [
          '5 km',
          '6 km',
          '7 km',
          '8 km',
          '9 km'
        ],
        answer: 2,
        explanation: 'Garis lurus: K(0) — M(4) — L(10). Jarak M ke L = 10 − 4 = 6 km. N di tengah M dan L → 4 + (6/2) = 7 km dari K.',
        whyWrong: 'Jebakan: menghitung tengah K–L (5 km) alih-alih tengah M–L (posisi 7 km).'
      },
      {
        id: 'tiu-ana-7',
        prompt: 'Lima arsip (V, W, X, Y, Z) ditumpuk vertikal dari bawah (1) ke atas (5):\n• V berada tepat di atas W.\n• Z berada paling bawah.\n• Y tidak bersebelahan dengan Z dan bukan di paling atas.\n\nUrutan dari BAWAH ke ATAS yang mungkin adalah...',
        options: [
          'Z, W, V, Y, X',
          'Z, Y, W, V, X',
          'Z, W, Y, V, X',
          'W, V, Z, Y, X',
          'Z, X, W, V, Y'
        ],
        answer: 0,
        explanation: 'Cek opsi A (Z, W, V, Y, X): Z paling bawah (✓), V tepat di atas W (✓), Y di posisi 4 (tidak sebelah Z & bukan paling atas ✓).',
        whyWrong: 'B: Y sebelah Z; C: V tidak tepat di atas W; D: Z tidak paling bawah; E: Y paling atas.'
      },
      {
        id: 'tiu-ana-8',
        prompt: 'Dalam lomba lari 5 peserta (R, S, T, U, V): R finis lebih cepat dari S; U finis tepat setelah T; V finis lebih lambat dari S; T finis lebih cepat dari R.\n\nSiapakah yang finis di urutan KETIGA?',
        options: [
          'R',
          'S',
          'T',
          'U',
          'V'
        ],
        answer: 0,
        explanation: 'Gabungkan syarat: T lebih cepat dari R, dan U tepat setelah T. Karena R > S > V dan T > R, maka urutan dari tercepat: 1. T → 2. U → 3. R → 4. S → 5. V. Urutan ketiga adalah R.',
        whyWrong: 'Karena U "tepat setelah T", U menyisip di posisi 2 sebelum R.'
      }
    ]
  }
]);

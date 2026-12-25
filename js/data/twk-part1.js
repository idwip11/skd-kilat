window.CPNS.registerTopics([
  {
    id: 'twk-nasionalisme',
    subtes: 'TWK',
    group: 'TWK Inti',
    title: 'Nasionalisme',
    shortDesc: 'Cinta tanah air tanpa chauvinisme, faktor pembentuk bangsa, dan implementasi ASN.',
    readMin: 2,
    keywords: ['nasionalisme', 'patriotisme', 'chauvinisme', 'etnosentrisme', 'sumpah pemuda', 'budi utomo', 'produk lokal', 'asn'],
    concept: {
      points: [
        '<strong>Nasionalisme Indonesia</strong> adalah nasionalisme sipil (berdasarkan kesamaan nasib, tujuan, dan konstitusi), bukan nasionalisme etnis/ras.',
        '<strong>Tonggak sejarah wajib hafal:</strong> Budi Utomo (20 Mei 1908 — Kebangkitan Nasional), Sumpah Pemuda (28 Okt 1928 — identitas satu nusa, bangsa, bahasa), Proklamasi (17 Agt 1945).',
        '<strong>Nasionalisme dalam peran ASN:</strong> menempatkan kepentingan negara/publik di atas kepentingan pribadi/golongan, bangga produk dalam negeri (TKDN), menjaga persatuan di ruang digital, dan netral dari politik praktis.',
        '<strong>Ciri nasionalisme sehat:</strong> mencintai bangsa sendiri sambil tetap menghormati bangsa lain (terbuka terhadap kerja sama internasional tanpa kehilangan jati diri).'
      ],
      table: {
        title: 'Pembeda Istilah yang Sering Tertukar',
        headers: ['Istilah', 'Makna Singkat', 'Sikap di Soal SKD'],
        rows: [
          ['<strong>Nasionalisme</strong>', 'Kesadaran berbangsa & menempatkan kepentingan negara di atas golongan.', 'Positif (dicari)'],
          ['<strong>Patriotisme</strong>', 'Sikap rela berkorban untuk membela dan mempertahankan negara.', 'Positif (dicari)'],
          ['<strong>Chauvinisme</strong>', 'Cinta tanah air berlebihan hingga merendahkan bangsa lain.', 'Negatif (hindari)'],
          ['<strong>Etnosentrisme</strong>', 'Menganggap suku/budaya sendiri paling unggul dibanding suku lain.', 'Negatif (hindari)'],
          ['<strong>Primordialisme</strong>', 'Ikatan sempit pada asal-usul (suku/daerah/agama) secara kaku.', 'Negatif jika eksklusif']
        ]
      },
      traps: [
        '<strong>Jebakan anti-asing ekstrem:</strong> Menolak seluruh kerja sama/teknologi luar negeri bukan nasionalisme, melainkan sikap tertutup/chauvinistis.',
        '<strong>Nasionalisme vs Bela Negara:</strong> Jika soal menekankan <em>identitas kebangsaan, persatuan, dan kepentingan nasional di atas golongan</em> → Nasionalisme; jika menekankan <em>respons terhadap ancaman/kedaulatan/kesiapsiagaan</em> → Bela Negara.'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Sebuah instansi pemerintah daerah membutuhkan 200 unit laptop operasional. Produk impor berharga Rp9 juta dengan spesifikasi tinggi, sedangkan produk dalam negeri ber-TKDN >40% berharga Rp9,4 juta dengan spesifikasi yang tetap memenuhi standar kerja. Sikap pejabat pengadaan yang mencerminkan nasionalisme adalah...',
        options: [
          'Memilih produk impor karena lebih murah Rp400 ribu sehingga menghemat APBD secara maksimal.',
          'Memilih produk dalam negeri ber-TKDN sesuai regulasi P3DN untuk mendorong kemandirian industri nasional.',
          'Membagi pengadaan 50:50 agar tidak diprotes vendor lokal maupun asing.',
          'Menolak seluruh perangkat yang memakai komponen luar negeri walaupun belum diproduksi di Indonesia.',
          'Menunda pengadaan sampai produk lokal berharga lebih murah dari produk impor.'
        ],
        answer: 1,
        explanation: 'Prioritas penggunaan Produk Dalam Negeri (P3DN/TKDN) saat spesifikasi memenuhi standar adalah wujud konkret nasionalisme ekonomi ASN.',
        whyWrong: 'Opsi A hanya melihat harga jangka pendek; opsi D bersikap anti-asing ekstrem (tidak realistis); opsi E menghambat pelayanan publik.'
      },
      {
        level: 'Standar',
        prompt: 'Pernyataan berikut yang membedakan nasionalisme dengan chauvinisme secara paling tepat adalah...',
        options: [
          'Nasionalisme hanya berlaku saat perang, sedangkan chauvinisme saat damai.',
          'Nasionalisme mengutamakan kepentingan bangsa sambil menghormati bangsa lain, sedangkan chauvinisme merendahkan bangsa lain.',
          'Nasionalisme berlandaskan kesamaan suku, sedangkan chauvinisme berlandaskan konstitusi.',
          'Nasionalisme menolak globalisasi, sedangkan chauvinisme mendukung perdagangan bebas.',
          'Keduanya bermakna sama, hanya berbeda istilah bahasa.'
        ],
        answer: 1,
        explanation: 'Nasionalisme Indonesia berwawasan kebangsaan sekaligus menghargai kesetaraan antarbangsa (Pembukaan UUD 1945 & Sila ke-2), sedangkan chauvinisme memuja bangsa sendiri secara sempit dan merendahkan bangsa lain.',
        whyWrong: 'Opsi C justru terbalik karena nasionalisme Indonesia bersifat sipil (konstitusional), bukan berbasis etnis.'
      }
    ],
    drills: [
      {
        id: 'twk-nas-1',
        prompt: 'Faktor internal yang paling utama mendorong lahirnya nasionalisme Indonesia pada awal abad ke-20 adalah...',
        options: [
          'Kemenangan Jepang atas Rusia pada tahun 1905.',
          'Penderitaan rakyat akibat penjajahan dan munculnya kaum terpelajar bumiputera.',
          'Keberhasilan Revolusi Industri di Inggris.',
          'Runtuhnya kekuasaan Turki Utsmani.',
          'Berdirinya Liga Bangsa-Bangsa pasca Perang Dunia I.'
        ],
        answer: 1,
        explanation: 'Faktor internal berasal dari dalam negeri: kesamaan nasib akibat penjajahan, kenangan kejayaan masa lalu, dan lahirnya golongan terpelajar akibat Politik Etis.',
        whyWrong: 'Opsi A, C, D, dan E merupakan faktor eksternal (pengaruh dari luar negeri).'
      },
      {
        id: 'twk-nas-2',
        prompt: 'Makna strategis Sumpah Pemuda 28 Oktober 1928 dalam perjalanan nasionalisme Indonesia adalah...',
        options: [
          'Menandai terbentuknya pemerintahan Republik Indonesia secara de facto.',
          'Mengakhiri sistem tanam paksa di seluruh Hindia Belanda.',
          'Meleburkan perjuangan bersifat kedaerahan menjadi identitas kebangsaan Indonesia yang bersatu.',
          'Menetapkan UUD 1945 sebagai konstitusi negara.',
          'Membentuk angkatan bersenjata nasional pertama.'
        ],
        answer: 2,
        explanation: 'Sumpah Pemuda menyatukan berbagai organisasi pemuda kedaerahan (Jong Java, Jong Sumatranen Bond, dll.) ke dalam satu identitas: tanah air, bangsa, dan bahasa Indonesia.',
        whyWrong: 'Proklamasi/pemerintahan de facto terjadi 1945 (A/D), tanam paksa berakhir 1870 (B).'
      },
      {
        id: 'twk-nas-3',
        prompt: 'Sebagai ASN yang bertugas di wilayah perbatasan, tindakan yang paling tepat mewujudkan nasionalisme sekaligus menjaga perekat bangsa adalah...',
        options: [
          'Melarang warga perbatasan bertransaksi dengan negara tetangga meski kebutuhan pokok lokal belum tersedia.',
          'Mempercepat layanan administrasi kependudukan dan aktif memperjuangkan akses infrastruktur agar warga merasakan kehadiran negara.',
          'Meminta mutasi ke ibu kota provinsi karena fasilitas di perbatasan terbatas.',
          'Mengutamakan pelayanan bagi warga yang berasal dari daerah asal yang sama.',
          'Menyebarkan sentimen negatif terhadap negara tetangga di media sosial.'
        ],
        answer: 1,
        explanation: 'Nasionalisme ASN di perbatasan diwujudkan melalui kehadiran negara nyata (pelayanan cepat, akses publik) sehingga rasa memiliki terhadap NKRI menguat.',
        whyWrong: 'Opsi A menyulitkan warga; opsi D primordialisme; opsi E mengarah pada chauvinisme.'
      },
      {
        id: 'twk-nas-4',
        prompt: 'Seorang peneliti ASN menemukan inovasi pengolahan pangan lokal. Perusahaan asing menawarkan paten eksklusif dengan imbalan besar agar inovasi itu tidak diproduksi di Indonesia. Sikap nasionalis yang tepat adalah...',
        options: [
          'Menjual paten ke perusahaan asing demi memperoleh devisa pribadi.',
          'Menyimpan hasil riset secara pribadi tanpa dipublikasikan.',
          'Mendaftarkan kekayaan intelektual untuk kepentingan nasional dan mendorong hilirisasi bersama industri dalam negeri.',
          'Menolak seluruh kolaborasi riset internasional di masa depan.',
          'Membagikan rahasia riset instansi secara ilegal di forum daring.'
        ],
        answer: 2,
        explanation: 'Mengamankan hak kekayaan intelektual untuk kemandirian bangsa mencerminkan kepentingan nasional di atas keuntungan pribadi.',
        whyWrong: 'Opsi A mengorbankan kepentingan nasional; opsi D menutup diri berlebihan; opsi E melanggar hukum.'
      },
      {
        id: 'twk-nas-5',
        prompt: 'Mengapa nasionalisme Indonesia disebut sebagai nasionalisme yang berwawasan kemanusiaan (bukan nasionalisme sempit)?',
        options: [
          'Karena Indonesia hanya menerima warga dari ras tertentu.',
          'Karena Sila ke-3 selalu dijiwai Sila ke-2, sehingga cinta tanah air tidak bertentangan dengan penghormatan hak asasi antarbangsa.',
          'Karena Indonesia menghapus seluruh budaya daerah demi satu budaya global.',
          'Karena pemerintah wajib mengikuti seluruh kebijakan negara besar.',
          'Karena nasionalisme hanya diterapkan dalam urusan militer.'
        ],
        answer: 1,
        explanation: 'Pancasila merupakan satu kesatuan utuh: Persatuan Indonesia (Sila 3) berlandaskan Kemanusiaan yang Adil dan Beradab (Sila 2) dan ikut melaksanakan ketertiban dunia.',
        whyWrong: 'Opsi A rasis; opsi C meniadakan Bhinneka Tunggal Ika; opsi D melanggar kedaulatan.'
      },
      {
        id: 'twk-nas-6',
        prompt: 'Di sebuah forum daring, terjadi perdebatan yang menghina bahasa daerah tertentu dan memicu perpecahan antarwarga. Sikap ASN yang mencerminkan fungsi perekat dan pemersatu bangsa adalah...',
        options: [
          'Ikut membela daerah asal sendiri dengan komentar keras.',
          'Menyebarkan tangkapan layar perdebatan agar viral.',
          'Memberikan edukasi sejuk tentang kekayaan bahasa daerah sebagai bagian dari identitas nasional dan tidak memperkeruh suasana.',
          'Melarang penggunaan bahasa daerah di kehidupan sehari-hari.',
          'Membiarkan saja sambil menyukai unggahan yang menyudutkan pihak lain.'
        ],
        answer: 2,
        explanation: 'Berdasarkan UU ASN, ASN berfungsi sebagai perekat dan pemersatu bangsa, termasuk meredam polarisasi dan menjaga kebinekaan.',
        whyWrong: 'Opsi A & E memicu perpecahan; opsi D melanggar Pasal 32 ayat (2) UUD 1945 yang menghormati bahasa daerah.'
      },
      {
        id: 'twk-nas-7',
        prompt: 'Kebijakan pemerintah mewajibkan penggunaan Bahasa Indonesia di ruang publik, dokumen resmi, dan penamaan bangunan sesuai UU No. 24 Tahun 2009 merupakan wujud...',
        options: [
          'Chauvinisme linguistik.',
          'Penguatan identitas dan kedaulatan bahasa nasional.',
          'Larangan mempelajari bahasa asing.',
          'Primordialisme kebudayaan.',
          'Penyeragaman suku bangsa.'
        ],
        answer: 1,
        explanation: 'Bahasa Indonesia adalah simbol jati diri dan pemersatu bangsa; mengutamakannya di ruang publik menguatkan nasionalisme tanpa melarang penguasaan bahasa asing.',
        whyWrong: 'UU 24/2009 tetap memperbolehkan bahasa daerah dan asing sebagai pendamping sesuai aturan, jadi bukan chauvinisme (A) atau larangan bahasa asing (C).'
      },
      {
        id: 'twk-nas-8',
        prompt: 'Sikap seorang kepala dinas yang memilih pejabat eselon berdasarkan kompetensi dan rekam jejak, bukan kesamaan almamater atau asal daerah, menunjukkan penolakan terhadap...',
        options: [
          'Patriotisme dan integrasi nasional.',
          'Primordialisme dan nepotisme yang merusak persatuan.',
          'Nasionalisme sipil.',
          'Sistem meritokrasi.',
          'Desentralisasi pemerintahan.'
        ],
        answer: 1,
        explanation: 'Mengutamakan asal daerah/kelompok sendiri dalam jabatan publik adalah primordialisme/nepotisme yang bertentangan dengan nasionalisme sipil dan sistem merit ASN.',
        whyWrong: 'Sistem meritokrasi (D) justru yang sedang diterapkan, bukan ditolak.'
      }
    ]
  },
  {
    id: 'twk-integritas',
    subtes: 'TWK',
    group: 'TWK Inti',
    title: 'Integritas',
    shortDesc: '9 nilai antikorupsi KPK, bedanya gratifikasi vs suap vs pemerasan, dan konflik kepentingan.',
    readMin: 2,
    keywords: ['integritas', 'kpk', 'korupsi', 'gratifikasi', 'suap', 'pemerasan', 'lhkpn', 'konflik kepentingan', '30 hari'],
    concept: {
      points: [
        '<strong>Definisi inti:</strong> Keselarasan antara pikiran, ucapan, dan perbuatan dengan nilai moral, kode etik, dan hukum — tetap jujur meski tidak diawasi.',
        '<strong>9 Nilai Integritas KPK (JUMAT BERSEPEDA KK):</strong> <strong>Ju</strong>jur, <strong>Ma</strong>ndiri, <strong>T</strong>anggung jawab, <strong>Ber</strong>ani, <strong>Se</strong>derhana, <strong>Pe</strong>duli, <strong>D</strong>isiplin, <strong>A</strong>dil, <strong>K</strong>erja <strong>K</strong>eras.',
        '<strong>Aturan Gratifikasi (UU Tipikor Pasal 12B):</strong> Gratifikasi kepada pegawai negeri/penyelenggara negara yang berhubungan dengan jabatan dianggap suap, <em>kecuali</em> penerima melaporkannya ke KPK maksimal <strong>30 hari kerja</strong> sejak diterima.',
        '<strong>Konflik Kepentingan (Conflict of Interest):</strong> Situasi ketika kepentingan pribadi/keluarga berpotensi memengaruhi objektivitas keputusan jabatan → wajib <strong>deklarasi & mengundurkan diri (recuse)</strong> dari proses keputusan tersebut.'
      ],
      table: {
        title: 'Beda Suap, Gratifikasi, dan Pemerasan (Langganan SKD)',
        headers: ['Jenis', 'Inisiatif / Sifat', 'Contoh Khas'],
        rows: [
          ['<strong>Suap (Bribery)</strong>', 'Ada kesepakatan transaksional kedua belah pihak (<em>meeting of minds</em>) untuk berbuat/tidak berbuat sesuatu.', 'Vendor memberi uang agar dimenangkan tender.'],
          ['<strong>Gratifikasi</strong>', 'Pemberian dalam arti luas (uang, parsel, tiket, diskon) tanpa kesepakatan langsung, tapi terkait jabatan ("tanam budi").', 'Rekanan mengirim parsel lebaran mahal ke rumah pejabat PPK.'],
          ['<strong>Pemerasan</strong>', 'Inisiatif aktif/paksaan dari pejabat untuk meminta sesuatu sebagai syarat layanan.', 'Petugas meminta "uang pelicin" agar izin tidak dipersulit.']
        ]
      },
      traps: [
        '<strong>Jebakan "30 hari kalender":</strong> Batas lapor gratifikasi ke KPK adalah <strong>30 hari kerja</strong> (bukan hari kalender).',
        '<strong>Jebakan "niat baik/hadiah tulus":</strong> Meski pemberi bilang "hanya ucapan terima kasih setelah izin selesai", penerimaan terkait jabatan tetap tergolong gratifikasi ilegal dan harus ditolak atau dilaporkan ke UPG/KPK.'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Setelah proses penerbitan izin usaha selesai sesuai prosedur tanpa pungutan, seorang pemohon menitipkan amplop berisi voucher belanja kepada staf pelayanan melalui satpam saat staf sedang keluar ruangan. Tindakan staf yang paling berintegritas adalah...',
        options: [
          'Menerimanya karena izin sudah terbit sesuai aturan sehingga tidak memengaruhi keputusan.',
          'Membagikannya kepada seluruh staf kantor agar tidak menikmati sendiri.',
          'Menolak dan mengembalikannya jika memungkinkan, atau segera melaporkannya ke UPG instansi/KPK maksimal 30 hari kerja.',
          'Menyumbangkannya ke panti asuhan atas nama pribadi tanpa melapor.',
          'Menyimpannya di laci sampai pemohon datang mengambil sendiri.'
        ],
        answer: 2,
        explanation: 'Pemberian terkait layanan jabatan tetap merupakan gratifikasi yang dilarang. Jika terlanjur diterima/dititipkan tanpa sepengetahuan, wajib segera dilaporkan ke Unit Pengendalian Gratifikasi (UPG) atau KPK paling lambat 30 hari kerja.',
        whyWrong: 'Opsi A salah karena gratifikasi pasca-layanan tetap terlarang; opsi B & D tetap termasuk penerimaan gratifikasi tanpa pelaporan resmi.'
      },
      {
        level: 'Standar',
        prompt: 'Seorang panitia seleksi pengadaan barang mengetahui bahwa direktur salah satu perusahaan peserta tender adalah kakak kandungnya. Sikap yang mencerminkan integritas adalah...',
        options: [
          'Tetap menilai secara diam-diam sambil berusaha objektif.',
          'Langsung menggugurkan perusahaan kakaknya tanpa evaluasi teknis.',
          'Melaporkan adanya konflik kepentingan kepada atasan dan mengundurkan diri dari kepanitiaan tender tersebut.',
          'Meminta kakaknya memakai nama perusahaan lain agar tidak ketahuan.',
          'Memberi skor standar saja agar aman dari audit.'
        ],
        answer: 2,
        explanation: 'Prosedur baku penanganan konflik kepentingan adalah keterbukaan (deklarasi) dan menarik diri dari pengambilan keputusan agar integritas institusi terjaga.',
        whyWrong: 'Opsi A tetap menyisakan konflik kepentingan potensial; opsi B tidak adil/tidak prosedural; opsi D curang.'
      }
    ],
    drills: [
      {
        id: 'twk-int-1',
        prompt: 'Menurut UU Pemberantasan Tindak Pidana Korupsi (UU No. 20 Tahun 2001), ketentuan pidana bagi penerima gratifikasi tidak berlaku apabila penerima melaporkannya kepada KPK paling lambat...',
        options: [
          '7 hari kerja sejak tanggal diterima.',
          '14 hari kalender sejak tanggal diterima.',
          '30 hari kalender sejak tanggal diterima.',
          '30 hari kerja sejak tanggal diterima.',
          '60 hari kerja sejak tanggal diterima.'
        ],
        answer: 3,
        explanation: 'Pasal 12C ayat (2) UU 20/2001 menetapkan batas pelaporan gratifikasi ke KPK adalah 30 hari kerja terhitung sejak tanggal gratifikasi diterima.',
        whyWrong: 'Sering terjebak pada 30 hari kalender (C); yang benar adalah 30 hari kerja (D).'
      },
      {
        id: 'twk-int-2',
        prompt: 'Seorang pejabat meminta potongan 10% dari dana bantuan sosial sebelum mencairkannya kepada kelompok tani. Perbuatan tersebut secara spesifik masuk kategori...',
        options: [
          'Gratifikasi wajar.',
          'Pemerasan dalam jabatan.',
          'Konflik kepentingan pasif.',
          'Kelalaian administratif.',
          'Penghematan anggaran.'
        ],
        answer: 1,
        explanation: 'Inisiatif aktif dan paksaan dari penyelenggara negara untuk memotong/meminta sesuatu sebagai syarat pencairan hak masyarakat adalah pemerasan dalam jabatan (Pasal 12 huruf e UU Tipikor).',
        whyWrong: 'Bukan sekadar gratifikasi karena ada paksaan/syarat dari pejabat.'
      },
      {
        id: 'twk-int-3',
        prompt: 'Manakah yang BUKAN termasuk 9 nilai dasar integritas yang dirumuskan oleh KPK?',
        options: [
          'Sederhana',
          'Berani',
          'Mandiri',
          'Loyalitas mutlak kepada atasan',
          'Peduli'
        ],
        answer: 3,
        explanation: '9 nilai KPK adalah Jujur, Mandiri, Tanggung jawab, Berani, Sederhana, Peduli, Disiplin, Adil, Kerja keras. Loyalitas ASN adalah kepada Pancasila, UUD 1945, dan hukum — bukan kepatuhan buta pada atasan.',
        whyWrong: 'Sederhana, Berani, Mandiri, dan Peduli semuanya bagian dari 9 nilai integritas KPK.'
      },
      {
        id: 'twk-int-4',
        prompt: 'Atasan Anda meminta Anda memanipulasi tanggal kuitansi perjalanan dinas agar sisa anggaran tidak hangus di akhir tahun. Sikap berintegritas yang paling tepat adalah...',
        options: [
          'Menuruti demi menjaga kekompakan tim dan serapan anggaran.',
          'Menolak secara santun namun tegas dengan menjelaskan risiko pelanggaran hukum, serta membuat laporan sesuai realisasi sebenarnya.',
          'Membuat dua versi laporan agar mudah disesuaikan saat pemeriksaan.',
          'Menyuruh staf magang yang menandatangani kuitansi tersebut.',
          'Diam saja lalu melaporkan ke media sosial secara anonim.'
        ],
        answer: 1,
        explanation: 'Nilai Berani dan Jujur menuntut ASN menolak perintah yang melanggar hukum/fiktif secara profesional dan tetap menyajikan pertanggungjawaban sesuai fakta.',
        whyWrong: 'Opsi A, C, D merupakan pemalsuan dokumen/korupsi; opsi E melanggar etika pelaporan berjenjang.'
      },
      {
        id: 'twk-int-5',
        prompt: 'Kewajiban penyelenggara negara melaporkan harta kekayaan melalui LHKPN bertujuan utama untuk...',
        options: [
          'Memamerkan tingkat kesejahteraan pejabat publik.',
          'Instrumen transparansi dan pencegahan peningkatan kekayaan yang tidak wajar (illicit enrichment).',
          'Menentukan besaran tunjangan kinerja harian.',
          'Menggantikan kewajiban membayar pajak tahunan.',
          'Syarat tunggal untuk mengikuti pemilu.'
        ],
        answer: 1,
        explanation: 'LHKPN adalah instrumen pengawasan preventif untuk memastikan keterbukaan asal-usul harta pejabat negara dan mencegah praktik korupsi.',
        whyWrong: 'LHKPN tidak menggantikan SPT pajak (D) dan bukan untuk pamer harta (A).'
      },
      {
        id: 'twk-int-6',
        prompt: 'Saat menggunakan mobil dinas di akhir pekan, seorang pejabat menolak permintaan keluarganya memakai kendaraan tersebut untuk berlibur ke luar kota. Nilai integritas yang paling dominan adalah...',
        options: [
          'Kerja keras dan peduli.',
          'Jujur, disiplin, dan memisahkan fasilitas negara dari kepentingan pribadi.',
          'Keberanian mengambil risiko.',
          'Kreativitas dalam bekerja.',
          'Kemandirian finansial.'
        ],
        answer: 1,
        explanation: 'Fasilitas negara hanya boleh digunakan untuk tugas kedinasan; menolak pemakaian pribadi menunjukkan kejujuran dan disiplin terhadap aturan aset negara.',
        whyWrong: 'Opsi lain tidak secara langsung menggambarkan batas penggunaan aset negara vs pribadi.'
      },
      {
        id: 'twk-int-7',
        prompt: 'Seorang rekan kerja menyalin data kependudukan warga untuk membantu temannya yang bekerja di perusahaan pemasaran. Mengetahui hal itu, tindakan berintegritas yang tepat adalah...',
        options: [
          'Mengabaikannya karena bukan tanggung jawab langsung Anda.',
          'Meminta bagian komisi agar sama-sama diuntungkan.',
          'Mengingatkan bahwa tindakan itu melanggar kerahasiaan data dan melaporkannya melalui mekanisme whistleblowing/atasan jika tetap dilakukan.',
          'Ikut membantu menyalin agar pekerjaan cepat selesai.',
          'Membicarakannya di grup obrolan tak resmi tanpa tindak lanjut.'
        ],
        answer: 2,
        explanation: 'Integritas mencakup keberanian menegur pelanggaran kode etik/UU Perlindungan Data Pribadi dan menggunakan kanal pelaporan resmi (whistleblowing system).',
        whyWrong: 'Pembiaran (A) dan gosip (E) tidak menghentikan kebocoran data negara.'
      },
      {
        id: 'twk-int-8',
        prompt: 'Seorang ASN hidup sesuai kemampuan penghasilan resminya dan tidak memaksakan gaya hidup mewah (hedonisme). Dalam 9 nilai antikorupsi KPK, perilaku ini mencerminkan nilai...',
        options: [
          'Adil',
          'Sederhana',
          'Tanggung jawab',
          'Mandiri',
          'Peduli'
        ],
        answer: 1,
        explanation: 'Nilai Sederhana berarti bersahaja, tidak berlebihan, dan menyesuaikan gaya hidup dengan penghasilan sah sehingga terhindar dari dorongan korupsi.',
        whyWrong: 'Fokus soal secara spesifik menyoroti penolakan gaya hidup mewah/hedonisme → Sederhana.'
      }
    ]
  },
  {
    id: 'twk-bela-negara',
    subtes: 'TWK',
    group: 'TWK Inti',
    title: 'Bela Negara',
    shortDesc: 'Pasal 27(3) & 30 UUD 1945, 5 nilai dasar bela negara, ancaman non-militer, dan Sishankamrata.',
    readMin: 2,
    keywords: ['bela negara', 'pasal 27', 'pasal 30', 'sishankamrata', 'tni', 'polri', 'komponen cadangan', 'ancaman nonmiliter', 'hoaks'],
    concept: {
      points: [
        '<strong>Dasar Hukum Wajib Hafal:</strong><br>• <strong>Pasal 27 ayat (3) UUD 1945:</strong> Setiap warga negara berhak dan wajib ikut serta dalam upaya <em>pembelaan negara</em>.<br>• <strong>Pasal 30 ayat (1) UUD 1945:</strong> Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha <em>pertahanan dan keamanan negara</em>.<br>• <strong>Pasal 30 ayat (2):</strong> Sistem Pertahanan dan Keamanan Rakyat Semesta (<strong>Sishankamrata</strong>) → <strong>TNI & Polri</strong> sebagai kekuatan utama, <strong>rakyat</strong> sebagai kekuatan pendukung.',
        '<strong>5 Nilai Dasar Bela Negara:</strong> (1) Cinta tanah air, (2) Sadar berbangsa & bernegara, (3) Setia pada Pancasila sebagai ideologi negara, (4) Rela berkorban untuk bangsa & negara, (5) Kemampuan awal bela negara (fisik & non-fisik/kompetensi).',
        '<strong>Wujud Bela Negara di era damai (UU 23/2019 PSDN):</strong> Pendidikan kewarganegaraan, pelatihan dasar kemiliteran, pengabdian sebagai prajurit TNI, dan <strong>pengabdian sesuai profesi</strong> (ASN bekerja profesional, tenaga medis saat wabah, menangkal hoaks/serangan siber).'
      ],
      table: {
        title: 'Pembagian Peran Pertahanan & Keamanan (Pasal 30 UUD 1945)',
        headers: ['Unsur', 'Peran Utama', 'Fungsi Konstitusional'],
        rows: [
          ['<strong>TNI</strong>', 'Komponen / Kekuatan Utama Pertahanan', 'Mempertahankan, melindungi, dan memelihara keutuhan & kedaulatan negara.'],
          ['<strong>Polri</strong>', 'Kekuatan Utama Keamanan & Ketertiban', 'Melindungi, mengayomi, melayani masyarakat, serta menegakkan hukum.'],
          ['<strong>Rakyat / Komcad</strong>', 'Kekuatan Pendukung / Komponen Cadangan & Pendukung', 'Pengabdian profesi, kesiapsiagaan bencana, siber, dan mobilisasi bila negara dalam bahaya.']
        ]
      },
      traps: [
        '<strong>Bela Negara ≠ wajib militer saja:</strong> Di SKD modern, 80% soal bela negara berfokus pada <em>ancaman non-militer</em> (hoaks, radikalisme, narkoba, pencurian data/siber, penyelundupan, degradasi lingkungan) dan <em>pengabdian sesuai profesi</em>.',
        '<strong>Tertukar Pasal 27(3) vs Pasal 30(1):</strong> Ingat singkat: <strong>27(3) = Pembelaan negara</strong>, <strong>30(1) = Pertahanan dan keamanan negara</strong>.'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Menjelang pemilu, beredar masif disinformasi berbasis AI (deepfake) yang mengadu domba antarumat beragama dan menurunkan kepercayaan publik terhadap negara. Seorang pranata komputer ASN membuat sistem verifikasi cepat dan panduan literasi digital bagi masyarakat. Tindakan ini merupakan wujud bela negara berupa...',
        options: [
          'Pelatihan dasar kemiliteran wajib.',
          'Pengabdian sesuai profesi menghadapi ancaman non-militer di bidang ideologi dan siber.',
          'Pengambilalihan tugas pertahanan dari TNI.',
          'Upaya diplomasi militer luar negeri.',
          'Penerapan status darurat sipil.'
        ],
        answer: 1,
        explanation: 'Hoaks dan adu domba digital merupakan ancaman non-militer (hibrida/siber/ideologi). Melawannya menggunakan keahlian sebagai pranata komputer adalah bela negara lewat pengabdian sesuai profesi.',
        whyWrong: 'Tidak ada unsur militerisasi (A/C/D) maupun darurat sipil (E).'
      },
      {
        level: 'Standar',
        prompt: 'Menurut Pasal 30 ayat (2) UUD 1945, kedudukan rakyat dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) adalah sebagai...',
        options: [
          'Kekuatan utama pertahanan bersama TNI.',
          'Kekuatan utama keamanan bersama Polri.',
          'Kekuatan pendukung, sedangkan TNI dan Polri sebagai kekuatan utama.',
          'Pengganti tugas kepolisian di tingkat desa.',
          'Pihak netral yang tidak terlibat dalam pertahanan negara.'
        ],
        answer: 2,
        explanation: 'Pasal 30 ayat (2) UUD 1945 secara tegas menyatakan TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.',
        whyWrong: 'Opsi A & B keliru menempatkan rakyat sebagai kekuatan utama.'
      }
    ],
    drills: [
      {
        id: 'twk-bn-1',
        prompt: 'Landasan konstitusional yang secara eksplisit menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara terdapat pada...',
        options: [
          'Pasal 27 ayat (1) UUD 1945',
          'Pasal 27 ayat (2) UUD 1945',
          'Pasal 27 ayat (3) UUD 1945',
          'Pasal 28A UUD 1945',
          'Pasal 31 ayat (1) UUD 1945'
        ],
        answer: 2,
        explanation: 'Pasal 27(1) = persamaan hukum & pemerintahan; 27(2) = pekerjaan & penghidupan layak; 27(3) = hak dan kewajiban pembelaan negara.',
        whyWrong: 'Pasal 28A tentang hak hidup; Pasal 31(1) tentang hak pendidikan.'
      },
      {
        id: 'twk-bn-2',
        prompt: 'Seorang dokter ASN secara sukarela mengajukan diri menjadi tim medis darurat di daerah terdampak gempa bumi meski harus meninggalkan kenyamanan kota. Nilai dasar bela negara yang paling tampak adalah...',
        options: [
          'Rela berkorban untuk bangsa dan negara.',
          'Chauvinisme profesi.',
          'Pelatihan militer reguler.',
          'Kewenangan eksekutif daerah.',
          'Sentralisasi layanan kesehatan.'
        ],
        answer: 0,
        explanation: 'Kesediaan mengorbankan waktu, tenaga, dan kenyamanan demi menolong sesama warga negara saat bencana mencerminkan nilai rela berkorban.',
        whyWrong: 'Opsi lain tidak terkait dengan 5 nilai dasar bela negara.'
      },
      {
        id: 'twk-bn-3',
        prompt: 'Manakah yang termasuk ancaman NON-MILITER terhadap kedaulatan dan keutuhan NKRI?',
        options: [
          'Agresi militer negara lain di wilayah perbatasan.',
          'Pelanggaran wilayah udara oleh pesawat tempur asing.',
          'Serangan ransomware terhadap pusat data nasional dan peredaran narkotika lintas negara.',
          'Pemberontakan bersenjata separatis.',
          'Blokade laut oleh armada perang asing.'
        ],
        answer: 2,
        explanation: 'Ancaman non-militer tidak menggunakan kekuatan bersenjata, meliputi dimensi ideologi, politik, ekonomi, sosial budaya, teknologi/siber, dan keselamatan umum (narkoba, pandemi).',
        whyWrong: 'Opsi A, B, D, dan E semuanya melibatkan kekuatan bersenjata/militer.'
      },
      {
        id: 'twk-bn-4',
        prompt: 'Dalam UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, sifat keikutsertaan warga negara dalam Komponen Cadangan (Komcad) adalah...',
        options: [
          'Wajib bagi seluruh warga berusia 18–35 tahun tanpa kecuali.',
          'Sukarela melalui proses pendaftaran dan seleksi.',
          'Khusus bagi anggota TNI yang telah pensiun.',
          'Hanya berlaku bagi pejabat eselon I dan II.',
          'Berlaku otomatis untuk seluruh mahasiswa semester akhir.'
        ],
        answer: 1,
        explanation: 'Komcad bersifat sukarela (bukan wajib militer), diikuti warga negara yang mendaftar dan lulus seleksi serta pelatihan dasar kemiliteran.',
        whyWrong: 'Indonesia tidak menerapkan wajib militer (A/E).'
      },
      {
        id: 'twk-bn-5',
        prompt: 'Menjaga kesehatan jasmani, meningkatkan kompetensi literasi digital, dan patuh pada protokol keamanan informasi kantor termasuk dalam nilai dasar bela negara yaitu...',
        options: [
          'Kemampuan awal bela negara.',
          'Mobilisasi kekuatan bersenjata.',
          'Sumpah prajurit.',
          'Asimilasi budaya.',
          'Diplomasi pertahanan.'
        ],
        answer: 0,
        explanation: 'Kemampuan awal bela negara mencakup kesiapan fisik (kesehatan/kebugaran) dan psikis/intelektual (kompetensi, kecerdasan emosional, literasi digital).',
        whyWrong: 'Opsi B–E tidak termasuk 5 nilai dasar bela negara.'
      },
      {
        id: 'twk-bn-6',
        prompt: 'Perbedaan fungsi konstitusional antara TNI dan Polri menurut Pasal 30 ayat (3) dan (4) UUD 1945 adalah...',
        options: [
          'TNI bertugas menegakkan hukum pidana umum, Polri menjaga perbatasan.',
          'TNI berperan dalam pertahanan kedaulatan negara, sedangkan Polri menjaga keamanan, ketertiban masyarakat, dan penegakan hukum.',
          'Keduanya memiliki fungsi identik dalam penegakan hukum lalu lintas.',
          'TNI di bawah pemerintah daerah, Polri di bawah DPR.',
          'Polri merupakan komponen cadangan dari TNI.'
        ],
        answer: 1,
        explanation: 'Pasal 30(3): TNI bertugas mempertahankan, melindungi, dan memelihara keutuhan & kedaulatan negara. Pasal 30(4): Polri menjaga keamanan & ketertiban masyarakat serta menegakkan hukum.',
        whyWrong: 'Opsi A terbalik; opsi C, D, E bertentangan dengan UUD 1945.'
      },
      {
        id: 'twk-bn-7',
        prompt: 'Seorang guru di daerah terpencil tetap konsisten mengajar literasi dan wawasan kebangsaan meski fasilitas sekolah minim. Berdasarkan UU PSDN, bentuk keikutsertaan bela negara guru tersebut adalah...',
        options: [
          'Pengabdian sebagai prajurit TNI.',
          'Pengabdian sesuai profesi.',
          'Pelatihan dasar kemiliteran.',
          'Komponen utama pertahanan.',
          'Bantuan militer asing.'
        ],
        answer: 1,
        explanation: 'Mencerdaskan generasi bangsa sesuai keahlian profesi guru adalah wujud pengabdian sesuai profesi untuk memperkuat daya tahan bangsa.',
        whyWrong: 'Opsi A, C, D merujuk unsur militer/kemiliteran.'
      },
      {
        id: 'twk-bn-8',
        prompt: 'Ketika terjadi kelangkaan pangan lokal akibat cuaca ekstrem, peran bela negara yang paling tepat bagi warga negara sipil adalah...',
        options: [
          'Menimbun bahan pangan sebanyak mungkin untuk keluarga sendiri.',
          'Menyebarkan rumor kelaparan agar masyarakat panik.',
          'Berbelanja secara bijak (tidak panic buying), menghemat pangan, dan mendukung diversifikasi pangan lokal.',
          'Menolak seluruh bantuan logistik dari daerah lain.',
          'Menjarah gudang penyimpanan bahan pokok.'
        ],
        answer: 2,
        explanation: 'Ketahanan pangan adalah bagian dari ketahanan nasional (ancaman non-militer ekonomi); tidak panic buying dan mendukung pangan lokal menjaga stabilitas nasional.',
        whyWrong: 'Opsi A, B, E justru memperparah instabilitas sosial dan ekonomi.'
      }
    ]
  },
  {
    id: 'twk-pancasila',
    subtes: 'TWK',
    group: 'Empat Konsensus',
    title: 'Pancasila',
    shortDesc: 'Sejarah perumusan BPUPKI/PPKI, dimensi ideologi terbuka, dan pemetaan kasus Sila 1–5.',
    readMin: 3,
    keywords: ['pancasila', 'bpupki', 'ppki', 'piagam jakarta', 'ideologi terbuka', 'sila 1', 'sila 2', 'sila 3', 'sila 4', 'sila 5'],
    concept: {
      points: [
        '<strong>Tanggal Krusial Sejarah Pancasila:</strong><br>• Sidang BPUPKI I: <strong>29 Mei – 1 Juni 1945</strong> (usul dasar negara: Moh. Yamin, Soepomo, Soekarno → <strong>1 Juni 1945</strong> Hari Lahir Pancasila).<br>• <strong>22 Juni 1945:</strong> Panitia Sembilan merumuskan <strong>Piagam Jakarta</strong>.<br>• <strong>18 Agustus 1945:</strong> PPKI mengesahkan UUD 1945 & Pancasila resmi (7 kata Sila 1 di Piagam Jakarta diubah menjadi <em>"Ketuhanan Yang Maha Esa"</em> demi persatuan).',
        '<strong>3 Dimensi Ideologi Terbuka (Alfian):</strong><br>• <strong>Idealisme:</strong> cita-cita luhur yang memberi harapan masa depan.<br>• <strong>Normatif:</strong> nilai dijabarkan dalam aturan/perundang-undangan.<br>• <strong>Realitas:</strong> nilai hidup nyata dan berakar dari budaya masyarakat Indonesia.',
        '<strong>3 Tingkatan Nilai Pancasila:</strong> <strong>Nilai Dasar</strong> (5 sila, tetap/tidak berubah), <strong>Nilai Instrumental</strong> (UUD, UU, PP — bisa disesuaikan zaman), <strong>Nilai Praksis</strong> (pelaksanaan nyata sehari-hari).'
      ],
      table: {
        title: 'Kunci Cepat Bedakan Kasus Sila 1–5 (Paling Sering Keluar)',
        headers: ['Sila', 'Kata Kunci Utama di Soal', 'Contoh Konkret'],
        rows: [
          ['<strong>Sila 1</strong>', 'Toleransi agama, kebebasan ibadah, tidak memaksakan keyakinan.', 'Menghormati rekan berbeda agama saat waktu ibadah.'],
          ['<strong>Sila 2</strong>', 'HAM, kesetaraan martabat manusia, empati/kemanusiaan lintas negara, anti-bullying/diskriminasi personal.', 'Bantuan kemanusiaan bencana, antre tanpa pandang kasta, menghargai HAM.'],
          ['<strong>Sila 3</strong>', 'Persatuan bangsa, cinta tanah air, kepentingan negara di atas golongan, bangga produk RI.', 'Memilih produk lokal, menjaga keutuhan NKRI dari separatisme.'],
          ['<strong>Sila 4</strong>', 'Musyawarah mufakat, pemilu/demokrasi, menghargai pendapat & keputusan rapat, tidak memaksakan kehendak.', 'Menerima hasil voting/rapat meski usulan sendiri tidak terpilih.'],
          ['<strong>Sila 5</strong>', 'Keadilan sosial, keseimbangan hak & kewajiban, fasilitas publik merata, tidak boros/hedon, menghargai karya orang lain.', 'Pembangunan merata 3T, patuh pajak, menghargai hak cipta, hemat energi.']
        ]
      },
      traps: [
        '<strong>Sila 2 vs Sila 5 (Jebakan Terbesar!):</strong> Jika fokusnya <em>empati/martabat manusia/HAM/menolong korban secara personal</em> → <strong>Sila 2</strong>. Jika fokusnya <em>distribusi keadilan ekonomi/sosial, keseimbangan hak-kewajiban, tidak bergaya hidup mewah, menghargai karya orang lain</em> → <strong>Sila 5</strong>.',
        '<strong>Sila 1 vs Sila 2:</strong> Tidak memaksakan agama → Sila 1; tidak merendahkan derajat manusia karena status ekonomi/ras → Sila 2.'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Pemerintah menerapkan kebijakan BBM Satu Harga di wilayah 3T (Terdepan, Terluar, Tertinggal) agar masyarakat Papua dan pulau terpencil membayar tarif yang sama dengan masyarakat di Pulau Jawa. Kebijakan ini paling tepat mencerminkan pengamalan Pancasila terutama...',
        options: [
          'Sila Pertama',
          'Sila Kedua',
          'Sila Ketiga',
          'Sila Keempat',
          'Sila Kelima'
        ],
        answer: 4,
        explanation: 'Pemerataan akses ekonomi dan distribusi kesejahteraan bagi seluruh rakyat tanpa ketimpangan wilayah merupakan esensi Keadilan Sosial bagi Seluruh Rakyat Indonesia (Sila ke-5).',
        whyWrong: 'Meskipun berdampak positif pada persatuan (Sila 3), substansi kebijakan tarif merata adalah pemerataan keadilan sosial-ekonomi (Sila 5).'
      },
      {
        level: 'Standar',
        prompt: 'Undang-Undang, Peraturan Pemerintah, dan Peraturan Daerah yang menjabarkan nilai-nilai Pancasila agar dapat dilaksanakan secara konkret disebut...',
        options: [
          'Nilai Dasar',
          'Nilai Instrumental',
          'Nilai Praksis',
          'Nilai Historis',
          'Nilai Subjektif'
        ],
        answer: 1,
        explanation: 'Nilai Instrumental adalah penjabaran Nilai Dasar (5 sila) ke dalam bentuk norma hukum/kebijakan (UUD, UU, PP, Perda) yang bersifat dinamis.',
        whyWrong: 'Nilai Dasar = 5 sila itu sendiri; Nilai Praksis = perilaku sehari-hari di masyarakat.'
      }
    ],
    drills: [
      {
        id: 'twk-pan-1',
        prompt: 'Perubahan rumusan sila pertama dari Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa" pada 18 Agustus 1945 dilatarbelakangi oleh...',
        options: [
          'Tekanan dari pemerintah militer Jepang.',
          'Keinginan menjaga persatuan dan keutuhan seluruh wilayah Indonesia, termasuk aspirasi dari Indonesia bagian timur.',
          'Usulan dari negara-negara Sekutu.',
          'Penolakan terhadap seluruh nilai keagamaan di Indonesia.',
          'Keputusan sepihak tanpa musyawarah PPKI.'
        ],
        answer: 1,
        explanation: 'Para pendiri bangsa (dipimpin Moh. Hatta bermusyawarah dengan tokoh Islam) menyepakati perubahan tersebut demi menjaga persatuan bangsa Indonesia yang majemuk.',
        whyWrong: 'Perubahan dilakukan lewat musyawarah para tokoh nasional sendiri, bukan tekanan asing (A/C).'
      },
      {
        id: 'twk-pan-2',
        prompt: 'Dalam rapat penyusunan program kerja, usulan Anda ditolak mayoritas peserta. Anda tetap menerima dan melaksanakan hasil keputusan rapat dengan penuh tanggung jawab. Sikap tersebut sesuai dengan...',
        options: [
          'Sila Pertama',
          'Sila Kedua',
          'Sila Ketiga',
          'Sila Keempat',
          'Sila Kelima'
        ],
        answer: 3,
        explanation: 'Menghormati hasil musyawarah dan melaksanakannya dengan itikad baik merupakan butir pengamalan Sila ke-4.',
        whyWrong: 'Fokus utamanya proses demokrasi & keputusan rapat, bukan keadilan sosial (Sila 5) atau toleransi agama (Sila 1).'
      },
      {
        id: 'twk-pan-3',
        prompt: 'Indonesia mengirimkan tim SAR dan bantuan logistik bagi korban gempa bumi di negara sahabat. Tindakan ini mencerminkan pengamalan...',
        options: [
          'Sila Pertama',
          'Sila Kedua',
          'Sila Ketiga',
          'Sila Keempat',
          'Sila Kelima'
        ],
        answer: 1,
        explanation: 'Kepedulian kemanusiaan lintas negara dan mengakui bahwa bangsa Indonesia bagian dari seluruh umat manusia adalah butir pengamalan Sila ke-2.',
        whyWrong: 'Bantuan internasional berlandaskan kemanusiaan universal (Sila 2), bukan keadilan sosial domestik (Sila 5).'
      },
      {
        id: 'twk-pan-4',
        prompt: 'Seorang ASN selalu mencantumkan sumber kutipan saat menyusun naskah kebijakan dan menolak menggunakan perangkat lunak bajakan. Dalam butir pengamalan Pancasila, menghargai hasil karya orang lain termasuk...',
        options: [
          'Sila Pertama',
          'Sila Kedua',
          'Sila Ketiga',
          'Sila Keempat',
          'Sila Kelima'
        ],
        answer: 4,
        explanation: 'Salah satu butir resmi Sila ke-5 adalah "Suka menghargai hasil karya orang lain yang bermanfaat bagi kemajuan dan kesejahteraan bersama".',
        whyWrong: 'Ini butir hafalan klasik SKD: menghargai karya orang lain + tidak bergaya hidup mewah + hemat = Sila ke-5.'
      },
      {
        id: 'twk-pan-5',
        prompt: 'Pancasila memiliki dimensi REALITAS sebagai ideologi terbuka, artinya...',
        options: [
          'Nilai-nilai Pancasila diimpor dari sistem filsafat negara Barat.',
          'Nilai-nilai dasar Pancasila benar-benar bersumber dan hidup dalam realitas sosial budaya masyarakat Indonesia sendiri.',
          'Pancasila dapat diubah sila-silanya kapan saja mengikuti tren politik.',
          'Pancasila hanya berisi cita-cita abstrak tanpa wujud.',
          'Pancasila hanya berlaku bagi aparat negara.'
        ],
        answer: 1,
        explanation: 'Dimensi realitas berarti nilai-nilai Pancasila digali dari budaya, adat, dan kehidupan nyata bangsa Indonesia (bukan ciptaan penguasa atau impor luar).',
        whyWrong: 'Opsi D menggambarkan idealisme yang disalahartikan; sila dasar Pancasila tidak dapat diubah (C salah).'
      },
      {
        id: 'twk-pan-6',
        prompt: 'Kedudukan Pancasila sebagai "Sumber dari segala sumber hukum negara" (Pasal 2 UU No. 12 Tahun 2011) bermakna bahwa...',
        options: [
          'Pancasila berada di bawah Undang-Undang Dasar 1945.',
          'Setiap peraturan perundang-undangan dari UUD hingga Perda tidak boleh bertentangan dengan nilai-nilai Pancasila.',
          'Hakim tidak perlu merujuk undang-undang dalam memutus perkara.',
          'Pancasila hanya menjadi pedoman moral tanpa konsekuensi hukum.',
          'Peraturan daerah boleh menyimpangi Pancasila demi kearifan lokal.'
        ],
        answer: 1,
        explanation: 'Sebagai grundnorm / sumber segala sumber hukum, Pancasila menjadi tolok ukur sahnya seluruh norma hukum di Indonesia.',
        whyWrong: 'Pancasila adalah dasar filosofis tertinggi di atas seluruh peraturan, termasuk Perda (E salah).'
      },
      {
        id: 'twk-pan-7',
        prompt: 'Pihak kantor menyediakan ruang dan waktu yang setara bagi pegawai dari berbagai agama untuk menjalankan ibadah tanpa mengganggu jam pelayanan publik. Hal ini paling tepat mencerminkan...',
        options: [
          'Sila Pertama',
          'Sila Kedua',
          'Sila Ketiga',
          'Sila Keempat',
          'Sila Kelima'
        ],
        answer: 0,
        explanation: 'Menjamin kebebasan menjalankan ibadah sesuai agama dan kepercayaan masing-masing secara rukun adalah inti Sila ke-1.',
        whyWrong: 'Konteks langsungnya kebebasan dan toleransi beribadah → Sila ke-1.'
      },
      {
        id: 'twk-pan-8',
        prompt: 'Perilaku menjaga keseimbangan antara menuntut hak (gaji/tunjangan) dan menunaikan kewajiban (target kinerja & pelayanan prima) mencerminkan pengamalan...',
        options: [
          'Sila Pertama',
          'Sila Kedua',
          'Sila Ketiga',
          'Sila Keempat',
          'Sila Kelima'
        ],
        answer: 4,
        explanation: 'Menjaga keseimbangan antara hak dan kewajiban merupakan butir inti Sila ke-5 (Keadilan Sosial).',
        whyWrong: 'Butir keseimbangan hak & kewajiban secara spesifik berada di Sila ke-5.'
      }
    ]
  }
]);

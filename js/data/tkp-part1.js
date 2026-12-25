window.CPNS.registerTopics([
  {
    id: 'tkp-pelayanan',
    subtes: 'TKP',
    group: 'TKP Inti',
    title: 'Pelayanan Publik',
    shortDesc: 'Kompas skor 5: cepat, ramah, solutif, adil (non-diskriminatif), dan tetap taat SOP.',
    readMin: 2,
    keywords: ['pelayanan publik', 'loket', 'komplain', 'sop', 'ramah', 'solutif', 'skor 5', 'antrean'],
    concept: {
      points: [
        '<strong>Kompas Utama Skor 5 Pelayanan Publik:</strong> Pilih jawaban yang memuat <strong>4 unsur serentak</strong>: (1) Tetap tenang & ramah/empatik, (2) <strong>Proaktif memberi solusi nyata</strong>, (3) <strong>Adil/tidak pilih kasih</strong>, dan (4) <strong>Tetap sesuai SOP/aturan</strong>.',
        '<strong>Menghadapi Warga Marah/Komplain:</strong> Dengarkan dulu dengan tenang tanpa memotong → minta maaf atas ketidaknyamanan → cek masalah & beri solusi konkret/estimasi waktu jelas.',
        '<strong>Kelompok Rentan (Lansia/Disabilitas/Ibu Hamil):</strong> Berikan prioritas akses/pendampingan sesuai standar layanan inklusif tanpa melanggar hak antrean umum secara sewenang-wenang.'
      ],
      table: {
        title: 'Beda Tipis Skor 5 vs Skor 4 (Pelayanan Publik)',
        headers: ['Situasi', 'Skor 4 (Bagus, tapi Kurang 1 Langkah)', 'Skor 5 (Paling Tepat)'],
        rows: [
          ['Warga salah loket / berkas kurang', 'Menjelaskan dengan ramah bahwa berkas kurang lalu menyuruh pulang.', 'Menjelaskan dengan ramah, menuliskan daftar kekurangan, dan mengarahkan cara termudah melengkapinya.'],
          ['Kerabat minta didahulukan', 'Menolak dengan singkat agar antrean tetap tertib.', 'Menolak dengan santun sambil menjelaskan aturan antrean yang adil, lalu membantunya mengambil nomor antrean sesuai prosedur.'],
          ['Sistem eror saat antrean ramai', 'Meminta warga menunggu sampai sistem normal.', 'Menginformasikan kendala secara transparan, mencatat antrean manual/kontak warga, dan mengabari begitu sistem pulih.']
        ]
      },
      traps: [
        '<strong>Menolong dengan melanggar SOP = Skor rendah!</strong> Mempercepat berkas kerabat atau menerima syarat tidak lengkap demi "cepat selesai" justru menjatuhkan skor.',
        '<strong>Melempar tanggung jawab ke bagian lain:</strong> Mengatakan "bukan tugas saya" tanpa membantu mengarahkan selalu berskor rendah (1–2).'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Saat jam pelayanan hampir tutup, seorang warga lansia datang dari desa terpencil untuk mengurus surat keterangan. Berkasnya kurang satu fotokopi KTP dan ia tampak kebingungan. Sikap Anda adalah...',
        options: [
          'Menolak berkasnya karena waktu pelayanan tinggal 10 menit dan menyuruhnya kembali besok.',
          'Menerima berkas tanpa fotokopi KTP agar ia tidak perlu jauh-jauh datang lagi.',
          'Menyambutnya dengan ramah, membantu memfotokopikan/memindai KTP-nya jika fasilitas kantor memungkinkan, lalu memproses berkasnya sesuai SOP.',
          'Menjelaskan dengan sopan bahwa fotokopi KTP wajib ada dan menunjuk lokasi tempat fotokopi di luar kantor.',
          'Meminta rekan lain menanganinya karena Anda sudah bersiap pulang.'
        ],
        scores: [2, 1, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) menggabungkan empati pada kelompok rentan (lansia dari jauh), solusi aktif (membantu pemindaian/fotokopi), dan tetap taat SOP (berkas lengkap).',
        whyWrong: 'Beda Skor 5 (C) vs Skor 4 (D): Opsi D sudah sopan & taat SOP, tetapi C lebih solutif dan ramah lansia. Opsi B melanggar SOP (Skor 1).'
      },
      {
        level: 'Standar',
        prompt: 'Seorang pemohon marah-marah dengan suara keras di ruang tunggu karena pengajuan izinnya belum terbit melebihi estimasi 3 hari kerja. Tindakan Anda sebagai petugas informasi adalah...',
        options: [
          'Meminta satpam segera mengeluarkannya karena mengganggu ketertiban.',
          'Menjelaskan dengan nada tinggi bahwa keterlambatan bukan salah loket informasi.',
          'Mendengarkan keluhannya dengan tenang, meminta maaf atas keterlambatan, segera melacak status berkas di sistem, dan memberikan kepastian tindak lanjut.',
          'Memintanya mengisi kotak saran agar nanti dibaca pimpinan.',
          'Menenangkannya dan menyuruhnya menunggu kabar lewat WhatsApp tanpa mengecek sistem dulu.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) meredam emosi dengan empati sekaligus langsung mengambil tindakan konkret mengecek status berkas dan memberi kepastian.',
        whyWrong: 'Opsi E (Skor 4) menenangkan namun pasif karena tidak segera melacak akar keterlambatan.'
      }
    ],
    drills: [
      {
        id: 'tkp-pel-1',
        prompt: 'Saat antrean loket sedang padat, seorang sahabat lama menghampiri Anda dan meminta berkasnya diproses lebih dulu karena terburu-buru ke bandara. Sikap Anda adalah...',
        options: [
          'Langsung memproses berkasnya diam-diam di sela antrean.',
          'Menolak secara tegas di depan umum agar warga lain melihat integritas Anda.',
          'Menolak dengan sopan, menjelaskan bahwa semua pemohon wajib antre secara adil, lalu membantu mengecek kelengkapan berkasnya agar prosesnya lancar saat gilirannya tiba.',
          'Meminta warga di antrean paling depan mengalah untuk sahabat Anda.',
          'Menyuruh sahabat Anda menitipkan berkasnya untuk diurus setelah jam kantor.'
        ],
        scores: [1, 4, 5, 2, 3],
        explanation: 'Opsi C (Skor 5) menjaga asas keadilan & SOP tanpa bersikap kasar, sekaligus tetap membantu sesuai batas kewajaran (cek kelengkapan berkas).',
        whyWrong: 'Skor 4 (B) sudah adil tetapi kurang ramah/diplomatis; Skor 1 (A) melanggar prinsip non-diskriminatif.'
      },
      {
        id: 'tkp-pel-2',
        prompt: 'Jaringan internet kantor tiba-tiba terputus sehingga aplikasi pendaftaran tidak bisa diakses, sementara 30 warga sedang menunggu. Langkah terbaik Anda adalah...',
        options: [
          'Menutup loket sementara dan meminta seluruh warga pulang.',
          'Tetap diam di balik meja sambil menunggu tim IT memperbaiki jaringan.',
          'Mengumumkan gangguan secara terbuka beserta estimasi perbaikan, berkoordinasi cepat dengan tim IT, dan mencatat data awal warga secara manual agar langsung diinput saat normal.',
          'Menyalahkan penyedia layanan internet agar warga tidak memarahi petugas.',
          'Meminta warga yang tidak sabar untuk pindah ke kantor kecamatan lain.'
        ],
        scores: [2, 3, 5, 1, 4],
        explanation: 'Opsi C (Skor 5) transparan, proaktif berkoordinasi dengan IT, dan menyiapkan solusi cadangan (pencatatan manual) agar waktu warga tidak terbuang.',
        whyWrong: 'Skor 4 (E) memberi alternatif namun cenderung mengalihkan tanggung jawab daripada menyelesaikan kendala di tempat.'
      },
      {
        id: 'tkp-pel-3',
        prompt: 'Seorang penyandang disabilitas tunanetra datang seorang diri untuk mengurus layanan administrasi kependudukan. Tindakan Anda yang paling tepat adalah...',
        options: [
          'Menyuruhnya pulang dan kembali bersama anggota keluarga yang bisa melihat.',
          'Memintanya menunggu sampai seluruh antrean selesai baru dibantu.',
          'Menyambutnya dengan ramah, menanyakan bentuk bantuan yang dibutuhkan, mendampinginya mengisi formulir, dan memprioritaskan akses layanan inklusif sesuai standar.',
          'Menyerahkan formulir biasa dan memintanya mencari orang lain untuk membacakan.',
          'Membantunya mengisi formulir dengan cepat tanpa menjelaskan isi yang dituliskan.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) menghormati martabat penyandang disabilitas (menanyakan kebutuhan bantuannya), mendampingi penuh, dan tetap transparan.',
        whyWrong: 'Opsi E (Skor 4) membantu tetapi kurang transparan karena tidak menjelaskan isi formulir yang diisikan.'
      },
      {
        id: 'tkp-pel-4',
        prompt: 'Anda melihat banyak pemohon yang selalu bingung memahami alur pengurusan surat di kantor Anda karena papan informasi kurang jelas. Inisiatif Anda adalah...',
        options: [
          'Membiarkannya karena sudah ada petugas informasi yang bisa ditanya.',
          'Menjawab setiap warga yang bertanya dengan sabar meski berulang-ulang.',
          'Mengusulkan kepada atasan pembuatan infografis alur layanan yang sederhana (cetak & QR Code) serta membantu menyusun drafnya.',
          'Mengeluh di grup kantor bahwa masyarakat malas membaca.',
          'Membuat catatan kecil di meja Anda sendiri saja.'
        ],
        scores: [2, 4, 5, 1, 3],
        explanation: 'Opsi C (Skor 5) menyelesaikan akar masalah secara sistemik dan berkelanjutan lewat inovasi layanan publik.',
        whyWrong: 'Opsi B (Skor 4) sabar melayani tetapi tidak memperbaiki akar penyebab kebingungan.'
      },
      {
        id: 'tkp-pel-5',
        prompt: 'Waktu istirahat siang tinggal 5 menit lagi, tetapi masih ada 2 warga yang sudah lama mengantre dan berkasnya sudah di tangan Anda. Sikap Anda adalah...',
        options: [
          'Langsung menutup loket tepat pukul 12.00 karena hak istirahat pegawai.',
          'Menyelesaikan layanan kedua warga tersebut terlebih dahulu dengan tetap ramah, baru kemudian beristirahat bergantian.',
          'Memprosesnya tergesa-gesa tanpa memeriksa ketelitian data agar cepat makan siang.',
          'Meminta mereka datang kembali pukul 13.00.',
          'Meminta salah satu saja yang diproses dan satunya setelah istirahat.'
        ],
        scores: [2, 5, 3, 4, 1],
        explanation: 'Opsi B (Skor 5) mengutamakan kepuasan masyarakat yang sudah menunggu dengan tetap menjaga ketelitian dan keramahan.',
        whyWrong: 'Opsi D (Skor 4) sesuai jadwal formal namun kurang empatik terhadap warga yang tinggal selangkah lagi selesai.'
      },
      {
        id: 'tkp-pel-6',
        prompt: 'Seorang warga bertanya tentang layanan yang sebenarnya berada di lantai 3 (bidang lain), bukan di loket Anda. Respons terbaik Anda adalah...',
        options: [
          'Mengatakan singkat, "Bukan di sini, Pak."',
          'Menunjuk ke arah tangga tanpa penjelasan lebih lanjut.',
          'Menjelaskan dengan ramah bahwa layanan tersebut berada di lantai 3 Bidang X, menyebutkan persyaratan umumnya jika tahu, serta menunjukkan arah lift/tangganya.',
          'Menelepon petugas lantai 3 untuk turun menemui warga tersebut.',
          'Meminta warga bertanya kepada satpam di pintu depan.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) informatif, ramah, dan memastikan warga mendapat arahan yang jelas sampai tujuan.',
        whyWrong: 'Opsi D (Skor 4) berniat baik tetapi kurang efisien bagi operasional lantai 3 jika warga sendiri bisa menuju ke sana.'
      },
      {
        id: 'tkp-pel-7',
        prompt: 'Anda baru menyadari ada salah ketik nama pada surat keterangan yang baru saja diserahkan kepada warga 5 menit lalu. Warga tersebut kemungkinan masih di area parkir. Langkah Anda adalah...',
        options: [
          'Membiarkannya sampai warga tersebut sadar dan datang kembali sendiri.',
          'Berharap kesalahan ketik satu huruf tersebut tidak dipermasalahkan instansi tujuan.',
          'Segera mencetak ulang surat yang benar, bergegas menyusul warga ke area parkir (atau menghubunginya via nomor kontak berkas), meminta maaf, dan menukarnya.',
          'Mencetak ulang surat yang benar lalu menunggu jika warga datang kembali untuk menukarnya.',
          'Menyalahkan warga karena tidak memeriksa ulang sebelum pergi.'
        ],
        scores: [3, 2, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) menunjukkan tanggung jawab penuh dan inisiatif cepat mencegah warga dirugikan akibat kesalahan petugas.',
        whyWrong: 'Opsi D (Skor 4) sudah mencetak ulang tetapi pasif menunggu warga kembali; opsi E (Skor 1) justru menyalahkan masyarakat atas kesalahan petugas.'
      },
      {
        id: 'tkp-pel-8',
        prompt: 'Hasil survei kepuasan masyarakat menunjukkan nilai terendah unit Anda ada pada indikator "kecepatan waktu layanan". Respons Anda dalam rapat evaluasi adalah...',
        options: [
          'Membela diri bahwa beban kerja tim terlalu banyak dibanding jumlah pegawai.',
          'Meragukan validitas survei karena responden mungkin tidak paham prosedur.',
          'Menerima hasil survei secara terbuka, memetakan tahapan proses yang paling menghambat, dan mengusulkan penyederhanaan alur kerja.',
          'Menyetujui hasil survei dan menunggu arahan pimpinan untuk langkah perbaikan.',
          'Meminta tim survei mengganti pertanyaan agar skor bulan depan naik.'
        ],
        scores: [2, 1, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) terbuka terhadap kritik publik, analitis mencari bottleneck, dan aktif mengusulkan perbaikan.',
        whyWrong: 'Opsi D (Skor 4) menerima kritik dengan baik tetapi masih pasif menunggu arahan.'
      },
      {
        id: 'tkp-pel-9',
        prompt: 'Seorang warga dari daerah pedalaman kesulitan mengisi formulir layanan karena kurang lancar berbahasa Indonesia formal. Sikap Anda adalah...',
        options: [
          'Memintanya mencari calo di luar untuk membantu mengisi formulir.',
          'Menegurnya agar belajar Bahasa Indonesia dengan baik.',
          'Berbicara pelan dengan bahasa sederhana yang mudah dipahami (atau memakai bahasa daerah jika dikuasai) sambil memandunya mengisi formulir sampai selesai.',
          'Meminta warga di belakang antrean untuk membantunya.',
          'Memberikan contoh formulir terisi lalu menyuruhnya menyalin sendiri di bangku tunggu.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) adaptif secara komunikasi, empatik, bebas pungli/calo, dan menyelesaikan kebutuhan warga secara langsung.',
        whyWrong: 'Opsi E (Skor 4) membantu dengan contoh namun belum memastikan warga benar-benar paham pengisiannya.'
      }
    ]
  },
  {
    id: 'tkp-jejaring',
    subtes: 'TKP',
    group: 'TKP Inti',
    title: 'Jejaring Kerja',
    shortDesc: 'Kompas skor 5: kolaboratif lintas unit/instansi, komunikasi terbuka, saling mendukung, dan jaga relasi profesional.',
    readMin: 2,
    keywords: ['jejaring kerja', 'kolaborasi', 'sinergi', 'komunikasi', 'relasi', 'rekan kerja', 'tim'],
    concept: {
      points: [
        '<strong>Kompas Utama Skor 5 Jejaring Kerja:</strong> Pilih tindakan yang <strong>membangun sinergi lintas pihak</strong>, <strong>terbuka berbagi informasi/keahlian</strong>, <strong>aktif menyambung komunikasi</strong>, dan <strong>tidak ego sektoral</strong>.',
        '<strong>Jika Ditempatkan di Unit/Lingkungan Baru:</strong> Jangan menunggu disapa! Proaktif memperkenalkan diri, memahami alur kerja tim, dan mencari peluang kolaborasi.',
        '<strong>Jika Ada Konflik Antar-Rekan/Divisi:</strong> Jangan memihak atau memutus komunikasi — fasilitasi dialog konstruktif berorientasi pada tujuan bersama organisasi.'
      ],
      table: {
        title: 'Beda Tipis Skor 5 vs Skor 4 (Jejaring Kerja)',
        headers: ['Situasi', 'Skor 4 (Cukup Baik)', 'Skor 5 (Kolaboratif Penuh)'],
        rows: [
          ['Rekan divisi lain butuh data yang Anda miliki', 'Memberikan data saat diminta sesuai standar.', 'Segera membagikan data sesuai prosedur, menjelaskan konteksnya, dan membuka komunikasi jika ada lanjutan.'],
          ['Menghadiri pelatihan nasional antar-instansi', 'Fokus menyimak materi dan kenalan dengan teman semeja.', 'Aktif berdiskusi, bertukar kontak profesional dengan peserta lintas instansi, dan membawa jejaring kerja sama untuk unit.'],
          ['Rekan kesulitan mengerjakan proyek tim', 'Menyemangatinya agar segera selesai.', 'Menawarkan bantuan konkret sesuai kapasitas tanpa mengabaikan tugas utama sendiri.']
        ]
      },
      traps: [
        '<strong>Ego sektoral ("yang penting tugas divisi saya beres"):</strong> Menutup akses informasi atau enggan membantu tim lain saat koordinasi lintas bidang = Skor rendah (1–2).',
        '<strong>Relasi tidak profesional:</strong> Membangun jaringan untuk tujuan KKN/titip proyek justru melanggar integritas (Skor 1).'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Anda baru saja dimutasi ke unit kerja baru yang belum Anda kenal pegawainya. Pada minggu pertama, langkah yang paling efektif membangun jejaring kerja adalah...',
        options: [
          'Fokus mengerjakan tugas di meja sendiri sampai rekan lain mengajak bicara.',
          'Hanya bergaul dengan pegawai yang seangkatan atau berasal dari unit lama.',
          'Proaktif memperkenalkan diri kepada rekan dan atasan, mempelajari budaya kerja unit, serta terbuka berdiskusi untuk menyelaraskan pekerjaan.',
          'Langsung mengkritik alur kerja lama agar dianggap paling berpengalaman.',
          'Menunggu rapat bulanan untuk mengenal seluruh rekan kerja.'
        ],
        scores: [3, 2, 5, 1, 4],
        explanation: 'Opsi C (Skor 5) inisiatif, terbuka, rendah hati mempelajari ritme tim, dan cepat membangun koneksi kerja yang sehat.',
        whyWrong: 'Opsi E (Skor 4) berniat mengenal tim tetapi terlalu pasif menunggu rapat bulanan.'
      },
      {
        level: 'HOTS',
        prompt: 'Program kerja lintas dinas terhambat karena Dinas A dan Dinas B saling lempar tanggung jawab soal pembaruan data penerima bantuan. Anda ditunjuk sebagai perwakilan tim koordinasi. Sikap Anda adalah...',
        options: [
          'Membela dinas Anda sendiri agar tidak disalahkan pimpinan daerah.',
          'Melaporkan langsung ke kepala daerah bahwa dinas lain tidak kooperatif.',
          'Menginisiasi pertemuan teknis bersama kedua dinas untuk menyepakati pembagian peran data yang jelas, tenggat waktu, dan kanal komunikasi rutin.',
          'Menunggu dinas lain menyelesaikan bagiannya terlebih dahulu baru bekerja.',
          'Mengerjakan seluruh data sendiri tanpa melibatkan dinas lain.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) mematahkan ego sektoral melalui koordinasi konkret, kejelasan peran, dan komunikasi berkelanjutan.',
        whyWrong: 'Opsi E (Skor 4) rajin tetapi bekerja sendiri (silo), tidak membangun kolaborasi lintas instansi.'
      }
    ],
    drills: [
      {
        id: 'tkp-jej-1',
        prompt: 'Anda diutus mengikuti lokakarya tingkat nasional bersama ASN dari 30 kabupaten/kota lain. Agar manfaat kegiatan maksimal bagi instansi Anda, sikap Anda adalah...',
        options: [
          'Duduk di barisan belakang dan fokus mencatat materi untuk diri sendiri.',
          'Hanya berkumpul dengan sesama utusan dari provinsi yang sama.',
          'Aktif berdiskusi, bertukar praktik baik (best practices) dan kontak kerja dengan peserta lintas daerah untuk peluang kolaborasi ke depan.',
          'Mengikuti sesi wajib saja lalu langsung kembali ke hotel.',
          'Mengumpulkan kartu nama sebanyak mungkin tanpa mengikuti materi.'
        ],
        scores: [4, 3, 5, 2, 1],
        explanation: 'Opsi C (Skor 5) memadukan pembelajaran substansi dengan perluasan jejaring profesional yang bermanfaat bagi organisasi.',
        whyWrong: 'Opsi A (Skor 4) tekun belajar tetapi melewatkan potensi jejaring antar-instansi.'
      },
      {
        id: 'tkp-jej-2',
        prompt: 'Rekan dari subbagian lain meminta bantuan Anda memahami penggunaan fitur pivot table Excel untuk laporan mendesak mereka, sementara pekerjaan rutin Anda masih longgar. Sikap Anda adalah...',
        options: [
          'Menolaknya karena bukan uraian tugas Anda.',
          'Menyuruhnya menonton tutorial di internet sendiri.',
          'Meluangkan waktu mengajarinya langkah demi langkah agar ia bisa mandiri mengerjakan laporan tersebut dan ke depan makin lancar.',
          'Langsung mengambil alih dan mengerjakan seluruh laporannya sampai selesai.',
          'Berjanji membantu minggu depan saja.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) kolaboratif sekaligus memberdayakan rekan kerja agar memiliki keterampilan baru tanpa melalaikan tugas sendiri.',
        whyWrong: 'Opsi D (Skor 4) membantu, namun tidak mentransfer pengetahuan kepada rekan tersebut.'
      },
      {
        id: 'tkp-jej-3',
        prompt: 'Dua anggota tim Anda sedang berselisih paham soal metode survei sehingga komunikasi di grup tim menjadi dingin dan menghambat progres. Sebagai rekan satu tim, tindakan Anda adalah...',
        options: [
          'Diam saja supaya tidak ikut terbawa masalah.',
          'Memihak teman yang lebih dekat secara pribadi.',
          'Mengajak keduanya berdiskusi santai secara objektif dengan fokus membandingkan kelebihan masing-masing metode demi target tim.',
          'Menyindir keduanya di grup agar segera berdamai.',
          'Langsung meminta ketua tim mengeluarkan salah satu dari mereka.'
        ],
        scores: [3, 1, 5, 2, 4],
        explanation: 'Opsi C (Skor 5) menjadi jembatan komunikasi yang objektif dan berfokus pada solusi kerja, bukan personal.',
        whyWrong: 'Memperbaiki komunikasi lewat dialog netral (C) jauh lebih konstruktif daripada eskalasi/memihak.'
      },
      {
        id: 'tkp-jej-4',
        prompt: 'Instansi Anda hendak meluncurkan program desa digital yang membutuhkan dukungan komunitas pemuda lokal dan UMKM. Langkah awal jejaring kerja yang paling tepat adalah...',
        options: [
          'Menjalankan program secara sepihak lalu mewajibkan warga ikut.',
          'Mengundang perwakilan komunitas pemuda dan UMKM sejak tahap perencanaan untuk menyerap aspirasi dan merancang peran bersama.',
          'Hanya bekerja sama dengan konsultan dari luar kota.',
          'Menyerahkan seluruh pelaksanaan kepada desa tanpa pendampingan.',
          'Mengumumkan program lewat spanduk saja.'
        ],
        scores: [2, 5, 3, 1, 4],
        explanation: 'Opsi B (Skor 5) menerapkan kolaborasi partisipatif sejak awal sehingga pemangku kepentingan merasa memiliki program.',
        whyWrong: 'Sosialisasi satu arah (E) kurang efektif dibanding pelibatan mitra sejak perencanaan (B).'
      },
      {
        id: 'tkp-jej-5',
        prompt: 'Setelah pindah tugas ke instansi baru, seorang rekan dari kantor lama menghubungi Anda menanyakan arsip lama yang dulu Anda kelola. Sikap Anda adalah...',
        options: [
          'Mengabaikan pesannya karena Anda sudah bukan pegawai di sana.',
          'Menjawab singkat bahwa Anda sudah lupa.',
          'Membantu menjelaskan lokasi penyimpanan/alur arsip tersebut dengan ramah melalui jalur resmi agar transisi kerja berjalan lancar.',
          'Mengirimkan seluruh dokumen rahasia instansi lama lewat pesan pribadi.',
          'Memintanya tidak menghubungi Anda lagi terkait pekerjaan lama.'
        ],
        scores: [2, 3, 5, 1, 4],
        explanation: 'Opsi C (Skor 5) menjaga hubungan baik lintas instansi dan tanggung jawab serah terima tanpa melanggar keamanan informasi.',
        whyWrong: 'Opsi D (Skor 1) berbahaya karena membocorkan dokumen rahasia melalui jalur tidak resmi.'
      },
      {
        id: 'tkp-jej-6',
        prompt: 'Dalam sebuah proyek gabungan, ide Anda diterima tetapi rekan dari bagian anggaran menyampaikan keterbatasan dana. Respons kolaboratif terbaik adalah...',
        options: [
          'Memaksa ide dijalankan penuh dan menganggap bagian anggaran tidak mendukung inovasi.',
          'Membatalkan seluruh ide Anda karena kecewa.',
          'Mengajak bagian anggaran berdiskusi bersama untuk menyesuaikan skala/tahapan kegiatan agar tujuan utama tetap tercapai sesuai anggaran.',
          'Mencari dana sponsor tak resmi tanpa sepengetahuan bagian keuangan.',
          'Menyerahkan keputusan sepenuhnya tanpa memberi alternatif.'
        ],
        scores: [2, 3, 5, 1, 4],
        explanation: 'Opsi C (Skor 5) menghargai perspektif unit lain dan mencari titik temu solusi realistis secara bersama.',
        whyWrong: 'Opsi E (Skor 4) tidak memaksa tetapi kurang aktif berkolaborasi mencari jalan tengah.'
      },
      {
        id: 'tkp-jej-7',
        prompt: 'Seorang rekan kerja baru terlihat canggung dan belum memiliki teman saat jam makan siang bersama tim. Sikap Anda adalah...',
        options: [
          'Membiarkannya karena ia sendiri yang harus beradaptasi.',
          'Menyapanya sambil lalu saja.',
          'Mengajaknya makan siang bersama, memperkenalkannya kepada rekan lain, dan menawarkan bantuan jika ada kendala adaptasi kerja.',
          'Membicarakannya dengan rekan lama karena terlihat pendiam.',
          'Menunggu atasan memperkenalkannya di rapat resmi.'
        ],
        scores: [2, 4, 5, 1, 3],
        explanation: 'Opsi C (Skor 5) inklusif, hangat, dan aktif merangkul anggota baru agar segera terintegrasi dalam jejaring tim.',
        whyWrong: 'Opsi B (Skor 4) sopan tetapi belum membangun inklusivitas tim secara aktif.'
      },
      {
        id: 'tkp-jej-8',
        prompt: 'Anda menemukan artikel/template kerja yang sangat mempercepat penyusunan laporan bulanan di bidang Anda. Apa yang Anda lakukan?',
        options: [
          'Menyimpannya sendiri agar kinerja Anda terlihat paling menonjol dibanding rekan lain.',
          'Hanya membagikannya kepada sahabat dekat di kantor.',
          'Membagikannya di forum/grup tim kerja beserta panduan singkat penggunaannya agar produktivitas seluruh unit meningkat.',
          'Menunggu sampai ada rekan yang bertanya baru dibagikan.',
          'Menjual template tersebut kepada rekan kerja.'
        ],
        scores: [2, 3, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) menumbuhkan budaya berbagi pengetahuan (knowledge sharing) demi keberhasilan kolektif organisasi.',
        whyWrong: 'Opsi D (Skor 4) tidak pelit namun kurang proaktif mendorong kinerja tim.'
      },
      {
        id: 'tkp-jej-9',
        prompt: 'Unit Anda diminta berkolaborasi dengan lembaga akademisi/kampus untuk mengevaluasi kebijakan publik. Sikap Anda sebagai anggota tim adalah...',
        options: [
          'Menolak karena merasa akademisi hanya paham teori.',
          'Membatasi data yang dibutuhkan agar kelemahan program tidak terlihat.',
          'Terbuka berdiskusi, menyiapkan data objektif sesuai ketentuan, dan memanfaatkan masukan ilmiah kampus untuk perbaikan kebijakan.',
          'Menyerahkan seluruh evaluasi kepada pihak kampus tanpa ikut terlibat.',
          'Hadir di rapat pembukaan saja lalu tidak mengikuti progresnya.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) mencerminkan sinergi pentahelix yang sehat: terbuka, objektif, dan saling melengkapi untuk kualitas kebijakan.',
        whyWrong: 'Opsi D (Skor 4) kooperatif memberi ruang namun pasif tidak mengawal kolaborasi.'
      }
    ]
  },
  {
    id: 'tkp-sosbud',
    subtes: 'TKP',
    group: 'TKP Inti',
    title: 'Sosial Budaya',
    shortDesc: 'Kompas skor 5: toleransi SARA, cepat adaptasi adat lokal, empatik, dan menjaga keharmonisan keberagaman.',
    readMin: 2,
    keywords: ['sosial budaya', 'toleransi', 'adat', 'keberagaman', 'sara', 'adaptasi budaya', 'gotong royong'],
    concept: {
      points: [
        '<strong>Kompas Utama Skor 5 Sosial Budaya:</strong> Pilih jawaban yang <strong>menghormati keberagaman agama/suku/adat</strong>, <strong>aktif beradaptasi di lingkungan baru</strong>, <strong>menolak diskriminasi/stereotip</strong>, dan <strong>meredam konflik SARA dengan bijak</strong>.',
        '<strong>Penempatan di Daerah Baru:</strong> Pelajari bahasa/adat setempat, ikuti norma kesopanan lokal, dan tetap jaga profesionalitas ASN.',
        '<strong>Jika Ada Candaan/Komentar Berbau SARA:</strong> Jangan ikut tertawa atau diam membiarkan — ingatkan secara santun bahwa keberagaman wajib dihormati demi suasana kerja yang nyaman.'
      ],
      table: {
        title: 'Beda Tipis Skor 5 vs Skor 4 (Sosial Budaya)',
        headers: ['Situasi', 'Skor 4 (Toleran Pasif)', 'Skor 5 (Harmonis Aktif)'],
        rows: [
          ['Ditugaskan di daerah dengan adat berbeda', 'Menghormati adat mereka tanpa ikut terlibat.', 'Mempelajari adat & sopan santun lokal, berbaur dengan warga, dan menyesuaikan pendekatan layanan.'],
          ['Rekan melontarkan candaan soal logat suku rekan lain', 'Tidak ikut tertawa dan mengalihkan topik.', 'Menegur dengan santun dan mengajak saling menghormati latar belakang budaya setiap pegawai.'],
          ['Rapat tim bertepatan waktu ibadah rekan berbeda agama', 'Mempersilakannya izin keluar sebentar.', 'Menyesuaikan jeda rapat secara adil agar semua pegawai bisa beribadah dengan tenang.']
        ]
      },
      traps: [
        '<strong>Adaptasi budaya ≠ melanggar prinsip/hukum:</strong> Menghormati tradisi lokal sangat baik, namun jika ada praktik yang bertentangan dengan hukum/integritas (misal pungutan tidak resmi berkedok adat), tetap tolak secara santun!',
        '<strong>Menghindar dari rekan beda latar belakang:</strong> Memilih bekerja hanya dengan kelompok yang sama budaya/agama selalu berskor rendah.'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Anda ditempatkan sebagai CPNS di sebuah kabupaten yang memiliki adat istiadat dan bahasa daerah yang sangat berbeda dari daerah asal Anda. Langkah adaptasi terbaik Anda adalah...',
        options: [
          'Tetap bergaul hanya dengan sesama perantau agar merasa nyaman.',
          'Meminta masyarakat setempat selalu menyesuaikan dengan kebiasaan daerah asal Anda.',
          'Aktif mempelajari adat, tata krama, serta kosakata dasar bahasa daerah setempat sambil menjalin interaksi ramah dengan warga dan rekan kerja.',
          'Fokus bekerja di kantor saja tanpa perlu berinteraksi dengan masyarakat sekitar.',
          'Mengajukan mutasi secepatnya agar kembali ke kampung halaman.'
        ],
        scores: [2, 1, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) menunjukkan kepekaan budaya tinggi dan inisiatif adaptasi aktif di lingkungan sosial baru.',
        whyWrong: 'Opsi D (Skor 4) profesional di kantor tetapi menutup diri dari lingkungan sosial budaya setempat.'
      },
      {
        level: 'HOTS',
        prompt: 'Saat makan siang bersama di kantin kantor, seorang rekan senior melontarkan candaan yang menyinggung logat daerah seorang pegawai baru hingga pegawai tersebut tampak tidak nyaman. Sikap Anda adalah...',
        options: [
          'Ikut tertawa agar tidak canggung dengan senior.',
          'Diam saja karena bukan Anda yang disindir.',
          'Mengingatkan dengan nada santai namun tegas bahwa setiap logat daerah adalah kekayaan bersama dan sebaiknya tidak dijadikan bahan ejekan, lalu menenangkan rekan baru tersebut.',
          'Memarahi senior dengan keras di depan seluruh kantin.',
          'Mengajak rekan baru itu pindah meja tanpa mengatakan apa pun.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) berani menjaga iklim kerja bebas diskriminasi secara santun dan elegan tanpa menciptakan keributan baru.',
        whyWrong: 'Opsi E (Skor 4) melindungi rekan baru tetapi tidak mengedukasi pelaku agar tidak mengulanginya.'
      }
    ],
    drills: [
      {
        id: 'tkp-sos-1',
        prompt: 'Di lingkungan tempat tinggal dinas Anda, warga mengadakan kerja bakti membersihkan saluran air pada Minggu pagi. Sebagai pendatang baru, sikap Anda adalah...',
        options: [
          'Tetap di dalam rumah karena lelah bekerja selama seminggu.',
          'Hanya memberi sumbangan uang atau minuman tanpa keluar rumah.',
          'Turut hadir berpartisipasi dalam kerja bakti sambil berkenalan dan membaur hangat bersama warga sekitar.',
          'Menunggu undangan resmi tertulis dari ketua RT baru ikut.',
          'Memprotes kegiatan karena mengganggu waktu istirahat akhir pekan.'
        ],
        scores: [2, 4, 5, 3, 1],
        explanation: 'Opsi C (Skor 5) menunjukkan kepekaan sosial, semangat gotong royong, dan kemampuan berbaur dengan masyarakat.',
        whyWrong: 'Opsi B (Skor 4) peduli tetapi belum membangun interaksi sosial langsung dengan warga.'
      },
      {
        id: 'tkp-sos-2',
        prompt: 'Anda memimpin rapat proyek yang dijadwalkan pukul 11.30–13.30 pada hari Jumat, sementara sebagian anggota tim perlu melaksanakan ibadah Salat Jumat. Keputusan terbaik Anda adalah...',
        options: [
          'Tetap melanjutkan rapat tanpa jeda demi mengejar tenggat waktu.',
          'Menyusun agenda rapat agar selesai sebelum waktu ibadah atau memberi jeda istirahat ibadah yang cukup lalu melanjutkan sesi kedua.',
          'Meminta anggota yang beribadah membaca notulen saja nanti.',
          'Membatalkan rapat tanpa jadwal pengganti.',
          'Hanya mengundang anggota yang tidak menjalankan ibadah Jumat.'
        ],
        scores: [2, 5, 4, 3, 1],
        explanation: 'Opsi B (Skor 5) menghormati hak beribadah sekaligus menjaga efektivitas kerja dan partisipasi penuh seluruh anggota tim.',
        whyWrong: 'Opsi C (Skor 4) memberi ruang ibadah tetapi mengurangi hak partisipasi diskusi mereka; opsi E diskriminatif (Skor 1).'
      },
      {
        id: 'tkp-sos-3',
        prompt: 'Seorang rekan kerja yang berbeda agama merayakan hari besar keagamaannya dan membagikan makanan khas daerah kepada tim kantor. Sikap Anda yang mencerminkan keharmonisan sosial budaya adalah...',
        options: [
          'Menolaknya secara kasar karena berbeda keyakinan.',
          'Menerimanya dengan ramah, mengucapkan terima kasih/selamat hari raya sesuai koridor toleransi, dan menghormati kebersamaan tim.',
          'Mengambilnya lalu membuangnya diam-diam.',
          'Mengkritik tradisi hari besar tersebut di depan rekan lain.',
          'Menghindar dari ruangan kantor hari itu.'
        ],
        scores: [1, 5, 2, 3, 4],
        explanation: 'Opsi B (Skor 5) menghargai keramahan rekan lintas agama dengan penuh sopan santun dan menjaga kerukunan lingkungan kerja.',
        whyWrong: 'Sikap hormat dan hangat dalam batas keyakinan masing-masing memperkuat kohesi sosial tim.'
      },
      {
        id: 'tkp-sos-4',
        prompt: 'Masyarakat di sebuah desa menolak program sosialisasi kesehatan karena pendekatan petugas sebelumnya dianggap kurang menghormati tokoh adat setempat. Ketika Anda ditugaskan melanjutkan program tersebut, langkah pertama Anda adalah...',
        options: [
          'Memaksa warga hadir dengan membawa aparat keamanan.',
          'Langsung membagikan brosur tanpa melibatkan tokoh adat.',
          'Bersilaturahmi dan berdialog lebih dulu dengan tokoh adat/masyarakat setempat untuk menyelaraskan cara penyampaian program agar diterima dengan baik.',
          'Melaporkan bahwa desa tersebut tidak bisa dibina dan memindahkan lokasi program.',
          'Menyelenggarakan sosialisasi secara daring saja.'
        ],
        scores: [1, 3, 5, 2, 4],
        explanation: 'Opsi C (Skor 5) peka terhadap kearifan lokal dan struktur sosial masyarakat sehingga program pemerintah berjalan efektif tanpa resistensi.',
        whyWrong: 'Opsi E (Skor 4) mencari alternatif tetapi tidak menyelesaikan akar ketidakpercayaan budaya setempat.'
      },
      {
        id: 'tkp-sos-5',
        prompt: 'Di grup WhatsApp alumni, seseorang menyebarkan artikel provokatif yang menyudutkan suku tertentu. Sikap Anda adalah...',
        options: [
          'Meneruskannya ke grup lain agar ramai dibahas.',
          'Ikut berkomentar menyetujui stereotip tersebut.',
          'Menyampaikan secara sejuk bahwa informasi tersebut berpotensi memecah belah, mengajak cek fakta, dan mengingatkan pentingnya saling menghargai keberagaman.',
          'Langsung keluar dari grup tanpa berkata apa pun.',
          'Diam saja dan tidak membacanya.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) aktif menjadi penyejuk dan perekat persatuan di ruang sosial tanpa memicu keributan.',
        whyWrong: 'Opsi E (Skor 4) tidak ikut menyebarkan provokasi, namun C lebih baik karena aktif mencegah polarisasi.'
      },
      {
        id: 'tkp-sos-6',
        prompt: 'Anda ditugaskan menjadi panitia acara makan malam resmi yang dihadiri tamu dari berbagai latar belakang agama dan preferensi pantangan makanan. Langkah terbaik Anda adalah...',
        options: [
          'Memesan satu jenis menu favorit Anda sendiri untuk semua tamu.',
          'Memastikan ketersediaan menu yang inklusif (halal, pilihan vegetarian/non-alergen) lengkap dengan label yang jelas agar semua tamu merasa dihargai.',
          'Meminta tamu yang punya pantangan membawa bekal sendiri.',
          'Menyediakan makanan standar tanpa menanyakan kebutuhan tamu.',
          'Menghapus sesi makan malam agar tidak repot.'
        ],
        scores: [1, 5, 2, 4, 3],
        explanation: 'Opsi B (Skor 5) sangat peka terhadap keberagaman kebutuhan budaya dan agama sehingga seluruh tamu merasa dihormati.',
        whyWrong: 'Opsi D (Skor 4) aman secara umum tetapi belum inklusif terhadap tamu dengan pantangan khusus.'
      },
      {
        id: 'tkp-sos-7',
        prompt: 'Dalam tim kerja terdapat rekan dari generasi senior dan generasi muda yang memiliki gaya komunikasi berbeda (formal vs santai). Sebagai anggota tim, sikap Anda adalah...',
        options: [
          'Hanya berkomunikasi dengan rekan yang seusia saja.',
          'Menganggap gaya komunikasi generasi lain kuno atau tidak sopan.',
          'Menyesuaikan gaya komunikasi dengan penuh hormat kepada senior sekaligus terbuka pada ide cepat generasi muda agar kolaborasi lintas generasi harmonis.',
          'Meminta atasan memisahkan tim berdasarkan kelompok usia.',
          'Mengurangi komunikasi agar tidak terjadi salah paham.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) adaptif terhadap keragaman generasi dan mampu menjembatani perbedaan gaya komunikasi secara harmonis.',
        whyWrong: 'Opsi E (Skor 4) menghindari konflik tetapi justru menurunkan efektivitas kerja sama.'
      },
      {
        id: 'tkp-sos-8',
        prompt: 'Salah satu rekan kerja Anda mengalami musibah banjir di rumahnya, padahal selama ini Anda jarang berinteraksi karena beda bidang. Sikap Anda adalah...',
        options: [
          'Menganggap hal itu urusan bidangnya masing-masing.',
          'Hanya mengucapkan turut prihatin di grup kantor.',
          'Menghubunginya untuk menanyakan kondisi, turut berpartisipasi dalam penggalangan bantuan rekan kantor, dan menawarkan bantuan sesuai kemampuan.',
          'Menunggu atasan menginstruksikan iuran wajib baru ikut.',
          'Tidak peduli karena Anda juga punya kesibukan sendiri.'
        ],
        scores: [2, 4, 5, 3, 1],
        explanation: 'Opsi C (Skor 5) menampilkan empati tinggi dan solidaritas sosial tanpa memandang sekat bidang kerja.',
        whyWrong: 'Opsi B (Skor 4) sudah empatik secara lisan tetapi belum sampai pada aksi solidaritas nyata.'
      },
      {
        id: 'tkp-sos-9',
        prompt: 'Saat bertugas melayani warga di daerah wisata yang juga banyak dikunjungi wisatawan mancanegara, beberapa warga lokal terlihat kurang nyaman dengan perbedaan kebiasaan berpakaian wisatawan. Sikap Anda sebagai aparatur daerah adalah...',
        options: [
          'Mengusir seluruh wisatawan asing dari wilayah tersebut.',
          'Membiarkan gesekan terjadi karena sudah biasa di daerah wisata.',
          'Mengusulkan pemasangan panduan etika budaya lokal yang ramah dan multibahasa bagi wisatawan serta mengajak pelaku wisata saling menjaga penghormatan budaya.',
          'Menyuruh warga lokal meniru seluruh gaya wisatawan.',
          'Melarang warga lokal berinteraksi dengan wisatawan.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) menjembatani pertemuan dua budaya secara edukatif dan saling menghormati tanpa merugikan pariwisata maupun adat lokal.',
        whyWrong: 'Solusi edukasi timbal balik (C) menjaga harmoni sosial budaya secara berkelanjutan.'
      }
    ]
  }
]);

window.CPNS.registerTopics([
  {
    id: 'twk-uud1945',
    subtes: 'TWK',
    group: 'Empat Konsensus',
    title: 'UUD 1945',
    shortDesc: 'Pembukaan alinea 1–4, amandemen, lembaga negara (DPR/MK/MA/KY/BPK), dan pasal langganan SKD.',
    readMin: 3,
    keywords: ['uud 1945', 'amandemen', 'pembukaan', 'alinea', 'mk', 'ma', 'dpr', 'dpd', 'mpr', 'bpk', 'pasal 37', 'pasal 28'],
    concept: {
      points: [
        '<strong>Pembukaan UUD 1945 (tidak boleh diubah):</strong><br>• <strong>Alinea 1:</strong> Anti-penjajahan, kemerdekaan hak segala bangsa.<br>• <strong>Alinea 2:</strong> Perjuangan sampai pintu gerbang kemerdekaan (merdeka, bersatu, berdaulat, adil, makmur).<br>• <strong>Alinea 3:</strong> Motivasi spiritual ("Atas berkat rahmat Allah YME").<br>• <strong>Alinea 4:</strong> <strong>4 Tujuan Negara</strong> (melindungi segenap bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, ikut ketertiban dunia) + bentuk negara + Pancasila.',
        '<strong>Amandemen UUD 1945 (4 kali: 1999, 2000, 2001, 2002):</strong> Menghapus lembaga tertinggi MPR (kini sejajar), membatasi masa jabatan Presiden (maks 2 periode × 5 thn, Pasal 7), melahirkan MK, DPD, dan KY.',
        '<strong>Pasal 37 (Perubahan UUD):</strong> Diusulkan min. <strong>1/3</strong> anggota MPR; sidang dihadiri min. <strong>2/3</strong> anggota MPR; disetujui <strong>50%+1</strong> dari seluruh anggota MPR. <strong>Bentuk NKRI tidak dapat diubah</strong> (Pasal 37 ayat 5).',
        '<strong>Hierarki Peraturan (UU 12/2011):</strong> UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.'
      ],
      table: {
        title: 'Kewenangan Lembaga Negara (Wajib Hafal)',
        headers: ['Lembaga', 'Kewenangan Kunci (Pasal UUD 1945)'],
        rows: [
          ['<strong>MPR</strong>', 'Mengubah & menetapkan UUD, melantik Presiden/Wapres, memberhentikan Presiden/Wapres sesuai UUD (Ps. 3).'],
          ['<strong>DPR</strong>', 'Legislasi (membentuk UU bersama Presiden), Anggaran (APBN), Pengawasan. Hak: Interpelasi, Angket, Menyatakan Pendapat.'],
          ['<strong>DPD</strong>', 'Mengajukan & ikut membahas RUU terkait otonomi daerah, pusat-daerah, pemekaran, SDA (Ps. 22D).'],
          ['<strong>MA</strong>', 'Kasasi, menguji peraturan <strong>di bawah UU terhadap UU</strong> (PP/Perpres/Perda vs UU) (Ps. 24A).'],
          ['<strong>MK</strong>', 'Menguji <strong>UU terhadap UUD 1945</strong>, sengketa kewenangan lembaga negara, pembubaran parpol, sengketa hasil Pemilu, memutus pendapat DPR soal pemakzulan Presiden (Ps. 24C).'],
          ['<strong>KY</strong>', 'Mengusulkan pengangkatan Hakim Agung & menjaga kehormatan/kode etik hakim (Ps. 24B).'],
          ['<strong>BPK</strong>', 'Memeriksa pengelolaan & tanggung jawab keuangan negara; hasil diserahkan ke DPR, DPD, DPRD (Ps. 23E).']
        ]
      },
      traps: [
        '<strong>Uji Materi MA vs MK:</strong> <strong>UU vs UUD → MK</strong>; <strong>Peraturan di bawah UU (PP/Perpres/Perda) vs UU → MA</strong>.',
        '<strong>Grasi & Rehabilitasi vs Amnesti & Abolisi (Pasal 14):</strong> Presiden memberi <strong>Grasi & Rehabilitasi</strong> dengan pertimbangan <strong>MA</strong> (ingat: G-R → MA); memberi <strong>Amnesti & Abolisi</strong> dengan pertimbangan <strong>DPR</strong> (ingat: A-A → DPR).'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Sekelompok warga menilai sebuah Peraturan Menteri bertentangan dengan Undang-Undang yang berlaku di atasnya. Lembaga yang berwenang melakukan uji materi (judicial review) terhadap Peraturan Menteri tersebut adalah...',
        options: [
          'Mahkamah Konstitusi (MK)',
          'Mahkamah Agung (MA)',
          'Komisi Yudisial (KY)',
          'Dewan Perwakilan Rakyat (DPR)',
          'Majelis Permusyawaratan Rakyat (MPR)'
        ],
        answer: 1,
        explanation: 'Berdasarkan Pasal 24A ayat (1) UUD 1945, pengujian peraturan perundang-undangan di bawah UU terhadap UU adalah kewenangan Mahkamah Agung (MA).',
        whyWrong: 'MK (A) hanya menguji UU terhadap UUD 1945, bukan peraturan di bawah UU.'
      },
      {
        level: 'Standar',
        prompt: 'Menurut Pasal 14 UUD 1945, dalam memberikan amnesti dan abolisi, Presiden wajib memperhatikan pertimbangan dari...',
        options: [
          'Mahkamah Agung (MA)',
          'Mahkamah Konstitusi (MK)',
          'Dewan Perwakilan Rakyat (DPR)',
          'Dewan Perwakilan Daerah (DPD)',
          'Badan Pemeriksa Keuangan (BPK)'
        ],
        answer: 2,
        explanation: 'Pasal 14 ayat (2): Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR. (Sedangkan grasi & rehabilitasi dengan pertimbangan MA).',
        whyWrong: 'MA (A) adalah pemberi pertimbangan untuk grasi dan rehabilitasi (Pasal 14 ayat 1).'
      }
    ],
    drills: [
      {
        id: 'twk-uud-1',
        prompt: 'Tujuan negara Indonesia berupa "mencerdaskan kehidupan bangsa" dan "ikut melaksanakan ketertiban dunia" tercantum dalam Pembukaan UUD 1945 pada...',
        options: [
          'Alinea Pertama',
          'Alinea Kedua',
          'Alinea Ketiga',
          'Alinea Keempat',
          'Penjelasan UUD 1945'
        ],
        answer: 3,
        explanation: 'Alinea ke-4 Pembukaan UUD 1945 memuat 4 tujuan negara, ketentuan penyusunan UUD, bentuk negara Republik, dan dasar negara Pancasila.',
        whyWrong: 'Alinea 1 anti-penjajahan; Alinea 2 cita-cita kemerdekaan; Alinea 3 pengakuan rahmat Tuhan.'
      },
      {
        id: 'twk-uud-2',
        prompt: 'Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang/kebijakan pemerintah yang diduga bertentangan dengan peraturan perundang-undangan disebut...',
        options: [
          'Hak Interpelasi',
          'Hak Angket',
          'Hak Menyatakan Pendapat',
          'Hak Imunitas',
          'Hak Inisiatif'
        ],
        answer: 1,
        explanation: 'Hak Angket = hak menyelidiki kebijakan penting/strategis yang diduga melanggar UU. Hak Interpelasi = hak meminta keterangan kepada pemerintah.',
        whyWrong: 'Interpelasi (A) hanya meminta keterangan; Menyatakan Pendapat (C) tindak lanjut dari angket/interpelasi.'
      },
      {
        id: 'twk-uud-3',
        prompt: 'Syarat pengusulan perubahan pasal-pasal UUD 1945 menurut Pasal 37 ayat (1) adalah diajukan secara tertulis oleh sekurang-kurangnya...',
        options: [
          '1/4 dari jumlah anggota MPR',
          '1/3 dari jumlah anggota MPR',
          '1/2 dari jumlah anggota MPR',
          '2/3 dari jumlah anggota MPR',
          '3/4 dari jumlah anggota MPR'
        ],
        answer: 1,
        explanation: 'Pasal 37: Usul = min. 1/3 anggota MPR; Kuorum sidang = min. 2/3 anggota MPR; Putusan = disetujui 50% + 1 dari seluruh anggota MPR.',
        whyWrong: '2/3 (D) adalah syarat kuorum kehadiran sidang, bukan syarat pengusulan.'
      },
      {
        id: 'twk-uud-4',
        prompt: 'Hal yang secara tegas dinyatakan TIDAK DAPAT dilakukan perubahan menurut Pasal 37 ayat (5) UUD 1945 adalah...',
        options: [
          'Sistem pemilihan kepala daerah',
          'Jumlah kementerian negara',
          'Bentuk Negara Kesatuan Republik Indonesia',
          'Masa jabatan anggota DPR',
          'Batas usia calon presiden'
        ],
        answer: 2,
        explanation: 'Pasal 37 ayat (5) berbunyi: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan."',
        whyWrong: 'Opsi A, B, D, E diatur dalam UU atau pasal lain yang dapat disesuaikan.'
      },
      {
        id: 'twk-uud-5',
        prompt: 'Apabila dalam sidang perselisihan hasil Pemilu terdapat sengketa perolehan suara nasional, lembaga peradilan yang putusannya bersifat final dan mengikat adalah...',
        options: [
          'Mahkamah Agung',
          'Mahkamah Konstitusi',
          'Pengadilan Tata Usaha Negara',
          'Komisi Yudisial',
          'Badan Pengawas Pemilu'
        ],
        answer: 1,
        explanation: 'Pasal 24C ayat (1): MK berwenang mengadili pada tingkat pertama dan terakhir (final) memutus perselisihan tentang hasil pemilihan umum.',
        whyWrong: 'MA (A) tidak memutus sengketa hasil Pemilu; Bawaslu (E) lembaga pengawas pemilu.'
      },
      {
        id: 'twk-uud-6',
        prompt: 'Dalam tata urutan peraturan perundang-undangan menurut UU No. 12 Tahun 2011, posisi Peraturan Pemerintah Pengganti Undang-Undang (Perppu) adalah...',
        options: [
          'Di atas UUD 1945',
          'Setara dengan Undang-Undang',
          'Di bawah Peraturan Pemerintah (PP)',
          'Setara dengan Peraturan Presiden',
          'Di bawah Peraturan Daerah Provinsi'
        ],
        answer: 1,
        explanation: 'Urutan Pasal 7 UU 12/2011: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota. Jadi Perppu setara UU.',
        whyWrong: 'Perppu ditetapkan Presiden dalam hal ihwal kegentingan memaksa dan sejajar dengan UU (harus mendapat persetujuan DPR di masa sidang berikutnya).'
      },
      {
        id: 'twk-uud-7',
        prompt: 'Hasil pemeriksaan pengelolaan keuangan negara oleh BPK menurut Pasal 23E ayat (2) UUD 1945 diserahkan kepada...',
        options: [
          'Presiden dan Mahkamah Agung saja',
          'DPR, DPD, dan DPRD sesuai dengan kewenangannya',
          'Kementerian Keuangan dan Bank Indonesia',
          'KPK dan Kejaksaan Agung saja',
          'MPR dan Komisi Yudisial'
        ],
        answer: 1,
        explanation: 'Pasal 23E ayat (2): Hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya.',
        whyWrong: 'BPK tidak hanya melapor ke Presiden atau aparat penegak hukum, melainkan lembaga perwakilan.'
      },
      {
        id: 'twk-uud-8',
        prompt: 'Pasal 33 ayat (3) UUD 1945 menyatakan bahwa bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk...',
        options: [
          'Kepentingan investor asing sepenuhnya',
          'Sebesar-besar kemakmuran rakyat',
          'Pendapatan asli pemerintah pusat semata',
          'Keuntungan badan usaha swasta',
          'Cadangan devisa tanpa batas waktu'
        ],
        answer: 1,
        explanation: 'Pasal 33 ayat (3) menjadi landasan demokrasi ekonomi Indonesia: penguasaan negara atas SDA ditujukan untuk sebesar-besar kemakmuran rakyat.',
        whyWrong: 'Opsi lain menyimpang dari asas kesejahteraan rakyat Pasal 33.'
      }
    ]
  },
  {
    id: 'twk-nkri',
    subtes: 'TWK',
    group: 'Empat Konsensus',
    title: 'NKRI',
    shortDesc: 'Otonomi daerah, 6 urusan absolut pemerintah pusat, Wawasan Nusantara, dan politik bebas aktif.',
    readMin: 2,
    keywords: ['nkri', 'otonomi daerah', 'desentralisasi', 'dekonsentrasi', 'tugas pembantuan', 'urusan absolut', 'wawasan nusantara', 'bebas aktif', 'deklarsi djuanda'],
    concept: {
      points: [
        '<strong>Bentuk Negara & Pemerintahan (Pasal 1 ayat 1 UUD 1945):</strong> Negara Kesatuan (NKRI) berbentuk Republik dengan sistem pemerintahan Presidensial.',
        '<strong>6 Urusan Pemerintahan Absolut (Hanya Pusat, UU 23/2014 — ingat <em>PO-HAN-KAM-YUS-MON-AG</em>):</strong> <strong>Po</strong>litik luar negeri, Perta<strong>han</strong>an, Kea<strong>man</strong>an, <strong>Yus</strong>tisi, <strong>Mon</strong>eter & fiskal nasional, <strong>Ag</strong>ama. Di luar 6 ini dibagi antara pusat & daerah (urusan konkuren: pendidikan, kesehatan, PU, dll.).',
        '<strong>Deklarasi Djuanda (13 Des 1957):</strong> Menegaskan laut di antara pulau-pulau Indonesia adalah <em>penghubung</em>, bukan pemisah → melahirkan konsep <strong>Negara Kepulauan (Archipelagic State)</strong> yang diakui UNCLOS 1982 dan <strong>Wawasan Nusantara</strong>.',
        '<strong>Politik Luar Negeri Bebas Aktif:</strong> <em>Bebas</em> = tidak terikat blok kekuatan mana pun; <em>Aktif</em> = berperan nyata memperjuangkan perdamaian dunia (KAA, GNB, ASEAN, Pasukan Garuda PBB).'
      ],
      table: {
        title: '3 Asas Otonomi Daerah (UU 23/2014)',
        headers: ['Asas', 'Kata Kunci', 'Contoh'],
        rows: [
          ['<strong>Desentralisasi</strong>', '<strong>Penyerahan</strong> urusan dari pusat ke daerah otonom.', 'Pemkab mengelola dinas pendidikan & RSUD.'],
          ['<strong>Dekonsentrasi</strong>', '<strong>Pelimpahan</strong> sebagian urusan pusat ke Gubernur sebagai wakil pemerintah pusat.', 'Gubernur mengoordinasikan program pusat di wilayah provinsi.'],
          ['<strong>Tugas Pembantuan</strong>', '<strong>Penugasan</strong> pusat/provinsi ke daerah/desa dengan anggaran dari pemberi tugas.', 'Pusat menugaskan desa menyalurkan bantuan tertentu dengan dana APBN.']
        ]
      },
      traps: [
        '<strong>Hafal 6 Urusan Absolut:</strong> Jika soal menanyakan urusan yang <em>TIDAK boleh</em> diotonomikan ke Pemda (misal cetak uang, peradilan, kebijakan agama nasional, perjanjian antarnegara, pertahanan) → pasti masuk 6 urusan absolut!',
        '<strong>Beda Desentralisasi vs Dekonsentrasi:</strong> Desentralisasi = <em>penyerahan</em> (jadi milik daerah); Dekonsentrasi = <em>pelimpahan</em> ke wakil pusat di daerah (tanggung jawab tetap di pusat).'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, manakah urusan pemerintahan berikut yang menjadi kewenangan absolut Pemerintah Pusat dan tidak dapat diserahkan kepada daerah otonom?',
        options: [
          'Pengelolaan pendidikan dasar dan menengah.',
          'Pelayanan kesehatan masyarakat dan puskesmas.',
          'Kebijakan moneter, fiskal nasional, dan pertahanan.',
          'Penataan ruang wilayah kabupaten/kota.',
          'Pengelolaan pariwisata daerah.'
        ],
        answer: 2,
        explanation: '6 urusan absolut Pemerintah Pusat adalah Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & fiskal nasional, dan Agama.',
        whyWrong: 'Opsi A, B, D, dan E adalah urusan pemerintahan konkuren yang sebagian diserahkan kepada pemerintah daerah.'
      },
      {
        level: 'HOTS',
        prompt: 'Pemerintah Indonesia menolak bergabung dalam pakta pertahanan blok militer negara adidaya, namun aktif mengirim kontingen pasukan penjaga perdamaian PBB (Kontingen Garuda) ke wilayah konflik. Hal ini merupakan implementasi dari...',
        options: [
          'Politik isolasionisme',
          'Politik luar negeri bebas aktif',
          'Politik ekspansionisme',
          'Asas dekonsentrasi internasional',
          'Doktrin pertahanan sepihak'
        ],
        answer: 1,
        explanation: 'Menolak masuk blok militer = Bebas; mengirim pasukan perdamaian PBB = Aktif ikut melaksanakan ketertiban dunia.',
        whyWrong: 'Isolasionisme (A) berarti menutup diri sama sekali, bertentangan dengan peran aktif Indonesia di PBB.'
      }
    ],
    drills: [
      {
        id: 'twk-nkri-1',
        prompt: 'Penyerahan urusan pemerintahan oleh Pemerintah Pusat kepada daerah otonom berdasarkan asas otonomi disebut...',
        options: [
          'Sentralisasi',
          'Dekonsentrasi',
          'Desentralisasi',
          'Tugas Pembantuan',
          'Medebewind'
        ],
        answer: 2,
        explanation: 'Desentralisasi = penyerahan wewenang kepada daerah otonom. (Medebewind adalah istilah Belanda untuk Tugas Pembantuan).',
        whyWrong: 'Dekonsentrasi = pelimpahan ke wakil pusat; Tugas Pembantuan = penugasan.'
      },
      {
        id: 'twk-nkri-2',
        prompt: 'Arti penting Deklarasi Djuanda tanggal 13 Desember 1957 bagi keutuhan NKRI adalah...',
        options: [
          'Membubarkan sistem pemerintahan parlementer.',
          'Menyatukan wilayah daratan dan lautan Indonesia sebagai satu kesatuan utuh negara kepulauan.',
          'Menetapkan batas darat Indonesia dengan Malaysia.',
          'Menjadikan seluruh laut Indonesia sebagai perairan internasional bebas.',
          'Membentuk organisasi ASEAN.'
        ],
        answer: 1,
        explanation: 'Deklarasi Djuanda mengubah konsep laut dari pemisah pulau menjadi penghubung sehingga wilayah Indonesia menjadi satu kesatuan utuh (Wawasan Nusantara).',
        whyWrong: 'Justru sebaliknya dari opsi D: laut antarpulau menjadi perairan pedalaman/kedaulatan Indonesia.'
      },
      {
        id: 'twk-nkri-3',
        prompt: 'Pemerintah Provinsi mengusulkan pembentukan mata uang khusus daerah guna meningkatkan transaksi wisata lokal. Ditinjau dari UU Pemerintahan Daerah, usulan tersebut...',
        options: [
          'Diperbolehkan atas persetujuan DPRD Provinsi.',
          'Diperbolehkan selama hanya berlaku di kawasan wisata.',
          'Bertentangan dengan hukum karena kebijakan moneter adalah urusan absolut Pemerintah Pusat.',
          'Diperbolehkan melalui asas tugas pembantuan.',
          'Sah apabila didukung oleh Bank Pembangunan Daerah.'
        ],
        answer: 2,
        explanation: 'Moneter dan fiskal nasional (termasuk pencetakan dan pengendalian mata uang) termasuk 6 urusan absolut Pemerintah Pusat.',
        whyWrong: 'Daerah tidak memiliki kewenangan menerbitkan mata uang sendiri.'
      },
      {
        id: 'twk-nkri-4',
        prompt: 'Tujuan utama pelaksanaan otonomi daerah dalam kerangka NKRI adalah...',
        options: [
          'Membentuk negara bagian yang merdeka dari pusat.',
          'Mempercepat terwujudnya kesejahteraan masyarakat melalui peningkatan pelayanan, pemberdayaan, dan daya saing daerah.',
          'Mengurangi seluruh kewenangan pemerintah pusat di bidang hukum.',
          'Membatasi mobilitas penduduk antarprovinsi.',
          'Menghilangkan peran DPR dalam pengawasan APBN.'
        ],
        answer: 1,
        explanation: 'Otonomi daerah memperpendek rentang kendali agar pelayanan publik dan pembangunan lebih cepat sesuai kebutuhan lokal dalam koridor NKRI.',
        whyWrong: 'Indonesia adalah negara kesatuan, bukan negara serikat/negara bagian (A salah).'
      },
      {
        id: 'twk-nkri-5',
        prompt: 'Konsep Wawasan Nusantara memandang kepulauan Indonesia sebagai satu kesatuan di bidang...',
        options: [
          'Pertahanan militer saja.',
          'Politik, ekonomi, sosial budaya, serta pertahanan dan keamanan (Ipoleksosbudhankam).',
          'Ekonomi dan perdagangan internasional saja.',
          'Bahasa dan hukum adat saja.',
          'Geografi tanpa aspek sosial.'
        ],
        answer: 1,
        explanation: 'Wawasan Nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan.',
        whyWrong: 'Opsi lain terlalu parsial.'
      },
      {
        id: 'twk-nkri-6',
        prompt: 'Pemerintah Pusat menugaskan Pemerintah Kabupaten melaksanakan program padat karya irigasi dengan pembiayaan dari APBN dan wajib dipertanggungjawabkan ke pusat. Pola ini menerapkan asas...',
        options: [
          'Desentralisasi penuh',
          'Tugas Pembantuan',
          'Sentralisasi mutlak',
          'Privatisasi daerah',
          'Federalisme fiskal'
        ],
        answer: 1,
        explanation: 'Ciri khas Tugas Pembantuan: ada penugasan dari tingkat pemerintahan lebih tinggi kepada daerah/desa beserta sumber pembiayaan dan kewajiban pelaporan kepada pemberi tugas.',
        whyWrong: 'Bukan desentralisasi karena bukan penyerahan urusan permanen milik daerah.'
      },
      {
        id: 'twk-nkri-7',
        prompt: 'Menurut Pasal 18B ayat (1) UUD 1945, negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau istimewa yang diatur dengan UU. Contoh daerah dengan status tersebut di Indonesia antara lain...',
        options: [
          'Jawa Tengah dan Lampung',
          'Aceh, DI Yogyakarta, DKI Jakarta, dan Papua',
          'Bali dan Nusa Tenggara Barat',
          'Kalimantan Selatan dan Riau',
          'Banten dan Gorontalo'
        ],
        answer: 1,
        explanation: 'Daerah bersifat khusus/istimewa di Indonesia berdasarkan UU adalah Aceh, DIY, DKI Jakarta, dan provinsi-provinsi di tanah Papua.',
        whyWrong: 'Provinsi pada opsi lain berstatus daerah otonom biasa.'
      },
      {
        id: 'twk-nkri-8',
        prompt: 'Salah satu peran aktif Indonesia dalam menjaga perdamaian kawasan Asia Tenggara sesuai prinsip bebas aktif adalah...',
        options: [
          'Menjadi salah satu negara pendiri ASEAN (Deklarasi Bangkok 1967) dan mendorong penyelesaian sengketa secara damai.',
          'Membentuk pangkalan militer asing di perairan Natuna.',
          'Memutus hubungan diplomatik dengan seluruh negara di luar Asia.',
          'Menguasai wilayah perairan negara tetangga secara sepihak.',
          'Menolak partisipasi dalam forum kerja sama multilateral.'
        ],
        answer: 0,
        explanation: 'Indonesia memprakarsai berdirinya ASEAN (1967) dan konsisten mengedepankan dialog damai serta stabilitas kawasan.',
        whyWrong: 'Opsi B–E bertentangan dengan kedaulatan dan prinsip bebas aktif.'
      }
    ]
  },
  {
    id: 'twk-bhinneka',
    subtes: 'TWK',
    group: 'Empat Konsensus',
    title: 'Bhinneka Tunggal Ika',
    shortDesc: 'Makna kitab Sutasoma, prinsip inklusif & toleransi, serta cara mengatasi konflik keberagaman.',
    readMin: 2,
    keywords: ['bhinneka tunggal ika', 'sutasoma', 'mpu tantular', 'toleransi', 'pluralisme', 'multikulturalisme', 'stereotip', 'prasangka'],
    concept: {
      points: [
        '<strong>Asal Semboyan:</strong> Dari <strong>Kitab Sutasoma</strong> karya <strong>Mpu Tantular</strong> (masa Kerajaan Majapahit, Raja Hayam Wuruk) — kalimat asli <em>"Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa"</em> (berbeda-beda tetapi tetap satu, tidak ada kebenaran yang mendua).',
        '<strong>Dasar Hukum:</strong> Pasal 36A UUD 1945 (Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika).',
        '<strong>4 Prinsip Inti Bhinneka Tunggal Ika:</strong><br>1. <strong>Common Denominator:</strong> mencari titik temu/persamaan di tengah perbedaan.<br>2. <strong>Tidak Sektarian & Eksklusif:</strong> tidak merasa kelompok sendiri paling benar.<br>3. <strong>Tidak Formalistis:</strong> dilandasi sikap saling percaya & hormat nyata, bukan basa-basi.<br>4. <strong>Konvergen (bukan divergen):</strong> perbedaan diarahkan menuju persatuan, bukan dibesar-besarkan untuk perpecahan.',
        '<strong>Penghambat Kebinekaan yang Harus Ditolak:</strong> Etnosentrisme, stereotip negatif, diskriminasi, intoleransi, dan politik identitas.'
      ],
      table: {
        title: 'Respons Tepat vs Keliru Menghadapi Keberagaman',
        headers: ['Situasi', 'Sikap Keliru', 'Sikap Sesuai Bhinneka Tunggal Ika'],
        rows: [
          ['Perbedaan adat/bahasa di kantor', 'Menyeragamkan atau mengejek logat/adat lain.', 'Saling menghargai adat dan tetap memakai bahasa persatuan saat dinas.'],
          ['Konflik antarwarga beda kelompok', 'Membela kelompok sendiri tanpa fakta.', 'Mediasi netral, cari titik temu (common denominator), tegakkan hukum adil.'],
          ['Layanan publik masyarakat majemuk', 'Memprioritaskan warga sesuku/seagama.', 'Layanan setara, non-diskriminatif, sensitif budaya lokal.']
        ]
      },
      traps: [
        '<strong>Bhinneka ≠ Penyeragaman (Asimilasi paksa):</strong> Menjaga persatuan bukan berarti menghapus budaya lokal; justru budaya daerah dilindungi sebagai kekayaan nasional (Pasal 32 UUD 1945).',
        '<strong>Prinsip Konvergen vs Divergen:</strong> Ingat: <strong>Konvergen = menyatu</strong> (benar); <strong>Divergen = memisah/menjauh</strong> (salah).'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Di sebuah kecamatan transmigran, muncul gesekan kecil antara penduduk asli dan pendatang terkait jadwal kegiatan adat di lapangan desa. Sebagai camat, langkah yang paling sesuai dengan prinsip Bhinneka Tunggal Ika adalah...',
        options: [
          'Melarang seluruh kegiatan adat agar lapangan hanya dipakai untuk upacara resmi.',
          'Memberi hak penuh kepada penduduk asli dan melarang pendatang memakai lapangan.',
          'Memfasilitasi dialog tokoh kedua belah pihak untuk menyusun jadwal bersama yang saling menghormati serta mengadakan festival budaya kolaboratif.',
          'Membiarkan kedua kelompok menyelesaikannya sendiri tanpa kehadiran pemerintah.',
          'Memindahkan warga pendatang ke kecamatan lain.'
        ],
        answer: 2,
        explanation: 'Dialog terbuka mencari titik temu (common denominator) dan mendorong kegiatan konvergen (kolaborasi budaya) menjaga persatuan tanpa menghilangkan identitas masing-masing kelompok.',
        whyWrong: 'Opsi A menyeragamkan/menghapus budaya; opsi B & E diskriminatif; opsi D abai.'
      },
      {
        level: 'Standar',
        prompt: 'Semboyan "Bhinneka Tunggal Ika" yang dikutip dari Kitab Sutasoma karya Mpu Tantular awalnya menggambarkan kerukunan antara...',
        options: [
          'Kerajaan Majapahit dan Sriwijaya.',
          'Pemeluk agama Hindu (Siwa) dan Buddha pada masa Majapahit.',
          'Suku-suku di Pulau Jawa dan Kalimantan.',
          'Kaum bangsawan dan rakyat jelata.',
          'Pedagang lokal dan pedagang Eropa.'
        ],
        answer: 1,
        explanation: 'Dalam Kitab Sutasoma, Mpu Tantular menekankan bahwa ajaran Siwa (Hindu) dan Buddha walau berbeda tetap menuju kebenaran/persatuan yang sama.',
        whyWrong: 'Konteks historis Kitab Sutasoma secara spesifik membahas kerukunan umat Hindu-Siwa dan Buddha di Majapahit.'
      }
    ],
    drills: [
      {
        id: 'twk-bti-1',
        prompt: 'Ketentuan konstitusional yang menetapkan Garuda Pancasila sebagai lambang negara dengan semboyan Bhinneka Tunggal Ika terdapat dalam...',
        options: [
          'Pasal 35 UUD 1945',
          'Pasal 36 UUD 1945',
          'Pasal 36A UUD 1945',
          'Pasal 36B UUD 1945',
          'Pasal 37 UUD 1945'
        ],
        answer: 2,
        explanation: 'Hafalan cepat Bab XV UUD 1945: Ps 35 = Bendera (Sang Merah Putih), Ps 36 = Bahasa (Indonesia), Ps 36A = Lambang (Garuda Pancasila & Bhinneka Tunggal Ika), Ps 36B = Lagu Kebangsaan (Indonesia Raya).',
        whyWrong: 'Jangan tertukar antara 35 (bendera), 36 (bahasa), 36A (lambang), dan 36B (lagu).'
      },
      {
        id: 'twk-bti-2',
        prompt: 'Prinsip Bhinneka Tunggal Ika bersifat "konvergen, tidak divergen". Maksud pernyataan tersebut adalah...',
        options: [
          'Perbedaan harus dihilangkan agar seluruh warga memiliki budaya identik.',
          'Perbedaan yang ada tidak untuk dibesar-besarkan menjadi perpecahan, melainkan diarahkan pada titik temu persatuan.',
          'Setiap daerah wajib memisahkan sistem pemerintahannya.',
          'Kelompok mayoritas menentukan seluruh aturan adat minoritas.',
          'Perbedaan pendapat dilarang dalam musyawarah.'
        ],
        answer: 1,
        explanation: 'Konvergen berarti mengerucut/menyatukan berbagai keberagaman menuju kesepakatan dan persatuan bersama, bukan saling menjauh (divergen).',
        whyWrong: 'Opsi A keliru karena Bhinneka Tunggal Ika menghargai keberagaman, bukan penyeragaman.'
      },
      {
        id: 'twk-bti-3',
        prompt: 'Menilai kemampuan kerja seorang rekan ASN semata-mata berdasarkan anggapan umum terhadap suku asalnya (misalnya "orang daerah X pasti lamban/keras") disebut...',
        options: [
          'Multikulturalisme',
          'Stereotip dan prasangka sosial',
          'Integrasi nasional',
          'Pluralisme positif',
          'Akulturasi budaya'
        ],
        answer: 1,
        explanation: 'Menggeneralisasi sifat individu berdasarkan label kelompok/sukunya adalah stereotip, yang berisiko memicu diskriminasi dan merusak kebinekaan.',
        whyWrong: 'Multikulturalisme (A) dan akulturasi (E) justru bersifat positif terhadap keberagaman.'
      },
      {
        id: 'twk-bti-4',
        prompt: 'Seorang petugas loket pelayanan di daerah wisata melayani wisatawan lokal dari daerah pedalaman dengan ramah dan prosedur yang sama seperti pejabat daerah. Tindakan ini mencerminkan...',
        options: [
          'Sikap sektarian',
          'Sikap inklusif dan non-diskriminatif',
          'Sikap eksklusif birokrasi',
          'Etnosentrisme daerah',
          'Primordialisme layanan'
        ],
        answer: 1,
        explanation: 'Inklusif dan non-diskriminatif berarti memperlakukan setiap warga setara tanpa membedakan latar belakang sosial, budaya, atau jabatan.',
        whyWrong: 'Sektarian (A), eksklusif (C), etnosentrisme (D), dan primordialisme (E) semuanya bersifat negatif.'
      },
      {
        id: 'twk-bti-5',
        prompt: 'Sikap yang tepat dalam mewujudkan prinsip "common denominator" di lingkungan kerja yang beragam latar belakang adalah...',
        options: [
          'Membentuk kelompok makan siang eksklusif berdasarkan asal daerah saja.',
          'Mencari nilai bersama seperti profesionalisme, gotong royong, dan pelayanan publik sebagai perekat tim.',
          'Menghindari kerja tim dengan rekan yang berbeda keyakinan.',
          'Mewajibkan seluruh pegawai mengikuti adat daerah pimpinan.',
          'Menutup ruang diskusi lintas divisi.'
        ],
        answer: 1,
        explanation: 'Common denominator artinya mengangkat nilai-nilai persamaan (tujuan kerja, gotong royong, integritas) sebagai pemersatu di tengah perbedaan.',
        whyWrong: 'Opsi A, C, D, E bersifat eksklusif/sektarian.'
      },
      {
        id: 'twk-bti-6',
        prompt: 'Salah satu upaya pelestarian budaya daerah yang sejalan dengan Pasal 32 ayat (1) UUD 1945 dan Bhinneka Tunggal Ika adalah...',
        options: [
          'Melarang pertunjukan seni daerah di acara kenegaraan.',
          'Mengajarkan muatan lokal bahasa dan seni daerah di sekolah sekaligus tetap menguasai Bahasa Indonesia.',
          'Menganggap budaya daerah sendiri lebih tinggi dari budaya daerah lain.',
          'Menolak akulturasi budaya yang positif.',
          'Menghapus nama-nama tempat berbahasa daerah.'
        ],
        answer: 1,
        explanation: 'Pasal 32 UUD 1945 menjamin kebebasan masyarakat memelihara dan mengembangkan nilai-nilai budaya serta menghormati bahasa daerah sebagai kekayaan budaya nasional.',
        whyWrong: 'Opsi A & E melanggar Pasal 32; opsi C etnosentrisme.'
      },
      {
        id: 'twk-bti-7',
        prompt: 'Perbedaan antara integrasi nasional dengan asimilasi paksa dalam konteks kebinekaan Indonesia adalah...',
        options: [
          'Integrasi menyatukan bangsa dengan tetap menghormati keragaman budaya, sedangkan asimilasi paksa menghilangkan identitas kelompok minoritas.',
          'Integrasi hanya berlaku di bidang ekonomi, asimilasi di bidang politik.',
          'Asimilasi paksa merupakan tujuan resmi Bhinneka Tunggal Ika.',
          'Integrasi menolak masuknya budaya daerah ke budaya nasional.',
          'Tidak ada perbedaan antara keduanya.'
        ],
        answer: 0,
        explanation: 'Integrasi dalam Bhinneka Tunggal Ika adalah persatuan dalam keberagaman (unity in diversity), bukan melebur paksa identitas asli masyarakat.',
        whyWrong: 'Asimilasi paksa justru bertentangan dengan semangat Bhinneka Tunggal Ika.'
      },
      {
        id: 'twk-bti-8',
        prompt: 'Ketika menghadapi perayaan hari besar keagamaan yang berbeda dengan keyakinannya, wujud toleransi pasif maupun aktif yang bijak bagi seorang warga negara adalah...',
        options: [
          'Memprotes kegiatan ibadah warga lain karena berbeda tradisi.',
          'Menghormati pelaksanaan ibadah, menjaga ketertiban lingkungan, dan tidak menyebarkan ujaran kebencian.',
          'Memaksa semua pihak menjalankan ritual yang sama.',
          'Menutup akses jalan umum menuju tempat ibadah.',
          'Membuat candaan yang merendahkan simbol agama lain.'
        ],
        answer: 1,
        explanation: 'Toleransi berarti memberi ruang aman bagi pemeluk agama lain beribadah sesuai keyakinannya tanpa paksaan dan menjaga kerukunan sosial.',
        whyWrong: 'Opsi A, C, D, E merupakan tindakan intoleran.'
      }
    ]
  },
  {
    id: 'twk-bahasa',
    subtes: 'TWK',
    group: 'TWK Inti',
    title: 'Bahasa Indonesia',
    shortDesc: 'Ide pokok, kalimat efektif, EYD V (kapital, koma, di-/ke-), dan kata baku langganan SKD.',
    readMin: 3,
    keywords: ['bahasa indonesia', 'eyd', 'puebi', 'kata baku', 'kalimat efektif', 'ide pokok', 'huruf kapital', 'tanda baca', 'di'],
    concept: {
      points: [
        '<strong>Kalimat Efektif (Syarat Wajib):</strong> (1) Minimal punya <strong>Subjek + Predikat</strong> jelas (hindari kata depan <em>bagi/dalam/untuk</em> di awal sebelum subjek!); (2) <strong>Hemat/tidak pleonasme</strong> (jangan <em>agar supaya, para hadirin sekalian, sangat sekali, naik ke atas</em>); (3) <strong>Paralel/sejajar</strong> bentuk imbuhannya (<em>menulis, membaca, dan menyunting</em> — bukan <em>dan penyuntingan</em>).',
        '<strong>Beda <em>di</em> dipisah vs digabung:</strong> Dipisah jika kata depan tempat (<em>di rumah, di atas, di kantor</em> — bisa diganti <em>ke/dari</em>). Digabung jika awalan kata kerja pasif (<em>dibaca, ditulis, diubah</em> — bukan <em>dirubah</em>!).',
        '<strong>Huruf Kapital (EYD V):</strong><br>• Nama geografi khas/diri → <strong>Kapital</strong> (<em>Sungai Musi, Selat Sunda, Batik Pekalongan</em> jika khas geografis? Hati-hati: <strong>jenis/produk</strong> bukan kapital → <em>gula jawa, jeruk bali, kacang bogor, kunci inggris</em>!).<br>• Jabatan/gelar diikuti nama orang/instansi → <strong>Kapital</strong> (<em>Presiden Soekarno, Gubernur Jawa Barat</em>). Tanpa nama → kecil (<em>Ia bertemu gubernur</em>).',
        '<strong>Ide Pokok Paragraf:</strong> Selalu cari <strong>kalimat utama</strong> (umumnya di awal/deduktif atau akhir/induktif). Buang kalimat penjelas/contoh/angka rincian.'
      ],
      table: {
        title: 'Kata Baku vs Tidak Baku (Paling Sering Muncul di CPNS)',
        headers: ['Baku (BENAR)', 'Tidak Baku (SALAH)', 'Baku (BENAR)', 'Tidak Baku (SALAH)'],
        rows: [
          ['<strong>analisis</strong>', 'analisa', '<strong>praktik</strong>', 'praktek'],
          ['<strong>apotek</strong>', 'apotik', '<strong>risiko</strong>', 'resiko'],
          ['<strong>atlet</strong>', 'atlit', '<strong>sistem</strong>', 'sistim'],
          ['<strong>diagnosis</strong>', 'diagnosa', '<strong>teknik</strong>', 'tehnik'],
          ['<strong>hakikat</strong>', 'hakekat', '<strong>mengubah</strong>', 'merubah'],
          ['<strong>izin</strong>', 'ijin', '<strong>karier</strong>', 'karir'],
          ['<strong>kualitas</strong>', 'kwalitas', '<strong>nasihat</strong>', 'nasehat'],
          ['<strong>objek</strong>', 'obyek', '<strong>sekadar</strong>', 'sekedar']
        ]
      },
      traps: [
        '<strong>Kalimat tanpa Subjek:</strong> <em>"Bagi peserta yang terlambat tidak diperkenankan masuk."</em> → SALAH (kata <em>Bagi</em> mengubah subjek jadi keterangan). Perbaikan: hapus kata <em>Bagi</em>.',
        '<strong>Konjungsi Intrakalimat vs Antarkalimat:</strong> <em>Sedangkan</em> dan <em>sehingga</em> tidak boleh di awal kalimat (intrakalimat). <em>Oleh karena itu, Namun, Akan tetapi, Selain itu</em> di awal kalimat wajib diikuti <strong>tanda koma (,)</strong>.'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Manakah di antara kalimat berikut yang merupakan KALIMAT EFEKTIF dan sesuai EYD V?',
        options: [
          'Bagi para pelamar CPNS wajib mengunggah dokumen asli pada portal resmi.',
          'Penelitian ini bertujuan untuk menganalisa resiko banjir di wilayah pesisir.',
          'Pemerintah terus meningkatkan kualitas layanan publik melalui digitalisasi sistem administrasi.',
          'Karena cuaca sangat ekstrem sekali, sehingga jadwal penerbangan ditunda.',
          'Kegiatan tersebut meliputi perencanaan, pelaksanaan, dan mengevaluasi anggaran.'
        ],
        answer: 2,
        explanation: 'Opsi C memiliki Subjek ("Pemerintah") dan Predikat ("terus meningkatkan") yang jelas, hemat kata, serta seluruh ejaan baku ("kualitas", "sistem").',
        whyWrong: 'A: kehilangan subjek karena "Bagi" + pleonasme "para"; B: tidak baku ("menganalisa", "resiko"); D: pleonasme ("sangat... sekali") & konjungsi ganda ("Karena... sehingga"); E: tidak paralel ("perencanaan, pelaksanaan, dan mengevaluasi" seharusnya "evaluasi").'
      },
      {
        level: 'Standar',
        prompt: 'Penggunaan huruf kapital yang TEPAT sesuai EYD V terdapat pada kalimat...',
        options: [
          'Ibu membeli Pisang Ambon dan Gula Jawa di pasar tradisional.',
          'Ayah mengunjungi paman yang bertugas sebagai Gubernur di Kalimantan.',
          'Kapal nelayan itu berlayar melintasi Selat Bali menuju Pelabuhan Gilimanuk.',
          'Setiap Tahun Baru, kami sekeluarga berkunjung ke rumah Nenek di Bandung.',
          'Ia gemar membaca Majalah ekonomi berbahasa Inggris.'
        ],
        answer: 2,
        explanation: 'Nama geografi spesifik ("Selat Bali", "Pelabuhan Gilimanuk") ditulis dengan huruf kapital.',
        whyWrong: 'A: jenis makanan bukan kapital ("pisang ambon", "gula jawa"); B: jabatan tanpa nama orang/wilayah spesifik ("gubernur"); D: "tahun baru" & "nenek" bukan sapaan langsung → huruf kecil; E: "majalah" bukan bagian nama resmi → huruf kecil.'
      }
    ],
    drills: [
      {
        id: 'twk-bhs-1',
        prompt: 'Manakah pasangan kata yang KEDUANYA merupakan kata baku menurut KBBI?',
        options: [
          'apotik — praktek',
          'nasihat — sekadar',
          'analisa — karier',
          'ijin — risiko',
          'atlit — sistem'
        ],
        answer: 1,
        explanation: 'Bentuk baku di KBBI adalah "nasihat" (bukan nasehat) dan "sekadar" (bukan sekedar).',
        whyWrong: 'Yang benar: apotek, praktik, analisis, izin, atlet.'
      },
      {
        id: 'twk-bhs-2',
        prompt: 'Bacalah paragraf berikut:\n"Transisi energi terbarukan di Indonesia menghadapi tantangan besar pada sisi pembiayaan dan infrastruktur jaringan. Banyak pembangkit surya dan bayu berada jauh dari pusat beban listrik sehingga membutuhkan investasi transmisi yang tinggi. Selain itu, skema pendanaan hijau masih memerlukan kepastian regulasi jangka panjang."\n\nIde pokok paragraf tersebut adalah...',
        options: [
          'Lokasi pembangkit surya berada jauh dari kota.',
          'Tantangan pembiayaan dan infrastruktur dalam transisi energi terbarukan di Indonesia.',
          'Regulasi pendanaan hijau sudah sangat lengkap.',
          'Indonesia menghentikan seluruh penggunaan energi listrik.',
          'Pembangkit bayu lebih murah dibanding pembangkit surya.'
        ],
        answer: 1,
        explanation: 'Paragraf bersifat deduktif: kalimat pertama memuat gagasan utama (tantangan pembiayaan & infrastruktur transisi energi), sedangkan kalimat 2 dan 3 adalah penjelas.',
        whyWrong: 'Opsi A hanya rincian penjelas; opsi C, D, E tidak sesuai isi bacaan.'
      },
      {
        id: 'twk-bhs-3',
        prompt: 'Penulisan bentuk "di" yang SELURUHNYA BENAR terdapat pada kalimat...',
        options: [
          'Surat keputusan itu telah di tanda tangani di ruang kepala dinas.',
          'Berkas lamaran harus diserahkan di loket dua sebelum pukul 15.00.',
          'Buku pedoman tersebut di simpan diatas meja kerja.',
          'Peraturan baru itu akan di ubah di tahun depan.',
          'Peserta ujian diminta duduk dikursi yang telah di tentukan.'
        ],
        answer: 1,
        explanation: '"diserahkan" = kata kerja pasif (digabung); "di loket dua" = kata depan penunjuk tempat (dipisah).',
        whyWrong: 'A: seharusnya "ditandatangani"; C: "disimpan", "di atas"; D: "diubah"; E: "di kursi", "ditentukan".'
      },
      {
        id: 'twk-bhs-4',
        prompt: 'Perbaikan kalimat tidak efektif berikut agar menjadi efektif adalah:\n"Dalam rapat koordinasi kemarin membahas mengenai percepatan layanan perizinan."',
        options: [
          'Dalam rapat koordinasi kemarin telah membahas mengenai percepatan layanan perizinan.',
          'Rapat koordinasi kemarin membahas percepatan layanan perizinan.',
          'Di dalam rapat koordinasi kemarin membahas percepatan layanan perizinan.',
          'Rapat koordinasi kemarin membahas tentang mengenai percepatan layanan perizinan.',
          'Pada rapat koordinasi kemarin dibahas mengenai tentang percepatan layanan perizinan.'
        ],
        answer: 1,
        explanation: 'Menghapus preposisi "Dalam" mengembalikan subjek ("Rapat koordinasi kemarin"), dan menghapus "mengenai" setelah kata kerja transitif "membahas" membuat kalimat hemat dan tepat.',
        whyWrong: 'Opsi A & C tetap kehilangan subjek; D & E mubazir ("tentang mengenai").'
      },
      {
        id: 'twk-bhs-5',
        prompt: 'Penggunaan tanda koma (,) yang TEPAT sesuai EYD V terdapat pada kalimat...',
        options: [
          'Ia tetap berangkat ke kantor, meskipun hujan deras.',
          'Anggaran daerah terbatas; namun pelayanan dasar tetap diprioritaskan.',
          'Oleh karena itu, setiap unit kerja wajib menyusun rencana mitigasi risiko.',
          'Dia membeli kertas, pena dan map di koperasi.',
          'Saya tidak datang, karena sedang dinas luar.'
        ],
        answer: 2,
        explanation: 'Ungkapan penghubung antarkalimat di awal kalimat ("Oleh karena itu", "Namun", "Selain itu") wajib diikuti tanda koma.',
        whyWrong: 'A & E: sebelum "meskipun/karena" tidak pakai koma jika induk kalimat di depan; B: "namun" di awal kalimat + diikuti koma; D: perincian ≥3 unsur memakai koma sebelum "dan" (koma Oxford wajib di EYD V: kertas, pena, dan map).'
      },
      {
        id: 'twk-bhs-6',
        prompt: 'Kata berimbuhan yang pembentukannya BENAR sesuai kaidah peluluhan fonem K-T-S-P dalam Bahasa Indonesia adalah...',
        options: [
          'mempengaruhi dan mengkritik',
          'memengaruhi dan mengkritik',
          'menterjemahkan dan menyukseskan',
          'mensosialisasikan dan memproduksi',
          'mengkonsumsi dan memproses'
        ],
        answer: 1,
        explanation: 'Kaidah KPTS: huruf awal K/P/T/S yang diikuti huruf vokal LULUH saat diberi awalan meN- (pengaruh → memengaruhi, terjemah → menerjemahkan, konsumsi → mengonsumsi, sosialisasi → menyosialisasikan). Jika diikuti gugus konsonan (kr-, pr-, tr-), TIDAK luluh (kritik → mengkritik, produksi → memproduksi).',
        whyWrong: 'A salah di "mempengaruhi"; C salah di "menterjemahkan"; D salah di "mensosialisasikan"; E salah di "mengkonsumsi".'
      },
      {
        id: 'twk-bhs-7',
        prompt: 'Penulisan gelar akademik dan nama orang yang TEPAT sesuai EYD V adalah...',
        options: [
          'Dr. Hendra Wijaya M.Si.',
          'Dr. Hendra Wijaya, M.Si.',
          'Dr, Hendra Wijaya, M.Si',
          'DR. Hendra Wijaya, M.Si.',
          'Dr Hendra Wijaya, MSi.'
        ],
        answer: 1,
        explanation: 'Gelar di depan nama diakhiri titik tanpa koma ("Dr."); gelar di belakang nama dipisahkan tanda koma dari nama dan memakai titik yang tepat ("M.Si.").',
        whyWrong: 'A lupa koma sebelum M.Si.; C salah koma setelah Dr; D "DR." bukan baku untuk Doktor (yang benar "Dr."); E kurang titik.'
      },
      {
        id: 'twk-bhs-8',
        prompt: 'Kalimat berikut yang mengandung kesejajaran (paralelisme) bentuk kata yang BENAR adalah...',
        options: [
          'Tugas panitia adalah mendata peserta, verifikasi berkas, dan mengumumkan hasil.',
          'Tugas panitia adalah mendata peserta, memverifikasi berkas, dan mengumumkan hasil.',
          'Tugas panitia adalah pendataan peserta, memverifikasi berkas, dan pengumuman hasil.',
          'Tugas panitia adalah mendata peserta, diverifikasi berkasnya, dan mengumumkan hasil.',
          'Tugas panitia adalah didata pesertanya, memverifikasi berkas, dan pengumuman hasil.'
        ],
        answer: 1,
        explanation: 'Ketiga perincian menggunakan bentuk kata kerja aktif berawalan meN- yang sejajar: "mendata", "memverifikasi", dan "mengumumkan".',
        whyWrong: 'Opsi lain mencampurkan kata benda (verifikasi/pendataan/pengumuman), kata kerja aktif (meN-), dan pasif (di-).'
      }
    ]
  }
]);

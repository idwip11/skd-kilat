window.CPNS.registerTopics([
  {
    id: 'tkp-tik',
    subtes: 'TKP',
    group: 'TKP Inti',
    title: 'Adaptasi Perkembangan TIK',
    shortDesc: 'Kompas skor 5: antusias belajar sistem baru, bantu rekan melek digital, jaga keamanan siber/data, dan anti-hoaks.',
    readMin: 2,
    keywords: ['tik', 'teknologi', 'digital', 'aplikasi', 'phishing', 'keamanan data', 'password', 'hoaks', 'ai'],
    concept: {
      points: [
        '<strong>Kompas Utama Skor 5 TIK:</strong> Pilih jawaban yang (1) <strong>Antusias & cepat belajar</strong> teknologi/aplikasi kantor baru, (2) <strong>Mengajak/membantu rekan</strong> ikut beradaptasi, (3) <strong>Memanfaatkan TIK untuk efisiensi kerja</strong>, dan (4) <strong>Disiplin keamanan informasi</strong> (anti-phishing, jaga password/OTP, cek fakta sebelum share).',
        '<strong>Keamanan Siber ASN (Sering Keluar HOTS):</strong> Jangan pernah klik tautan mencurigakan (<em>phishing</em>), jangan bagikan password/OTP atau unggah data rahasia negara ke layanan publik/AI tak resmi, aktifkan 2FA, dan segera lapor tim IT jika ada indikasi kebocoran.',
        '<strong>Menghadapi Rekan Senior yang Gagap Teknologi:</strong> Jangan menggurui atau mengambil alih semua kerjanya secara permanen → <strong>dampingi pelan-pelan</strong> hingga bisa mandiri.'
      ],
      table: {
        title: 'Beda Tipis Skor 5 vs Skor 4 (Adaptasi TIK)',
        headers: ['Situasi', 'Skor 4 (Adaptif Sendiri)', 'Skor 5 (Adaptif + Menggerakkan/Aman)'],
        rows: [
          ['Kantor meluncurkan aplikasi presensi/laporan baru', 'Segera mempelajarinya sendiri sampai mahir.', 'Segera mempelajari, mempraktikkannya konsisten, dan membantu rekan yang masih kesulitan.'],
          ['Menerima email mencurigakan berkedok "Reset Akun BKN"', 'Mengabaikan dan menghapus email tersebut.', 'Tidak mengklik tautan, memverifikasi ke tim IT, dan mengingatkan rekan kerja agar tidak terjebak phishing.'],
          ['Pekerjaan rekap manual memakan waktu 3 hari', 'Bekerja lembur agar selesai dengan cara manual biasa.', 'Mengusulkan & membuat otomatisasi spreadsheet/dashboard sederhana sesuai standar keamanan kantor.']
        ]
      },
      traps: [
        '<strong>"Yang penting selesai pakai cara lama":</strong> Menolak sistem digital baru karena alasan "lebih ribet di awal" selalu berskor 1–2.',
        '<strong>Kecepatan tanpa keamanan data:</strong> Mengunggah dokumen rahasia instansi ke situs web/AI publik gratisan demi cepat selesai = pelanggaran keamanan data (Skor rendah!).'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Anda menerima pesan WhatsApp dari nomor tak dikenal berfoto profil kepala dinas yang berisi file APK bertajuk "Undangan Rapat Kenaikan Tunjangan.apk" dan meminta Anda segera membukanya. Tindakan terbaik Anda adalah...',
        options: [
          'Segera mengunduh dan memasang file APK tersebut karena mengira perintah pimpinan.',
          'Meneruskannya ke grup kantor agar rekan lain ikut membaca undangan.',
          'Tidak mengunduh file APK, memverifikasi langsung melalui kanal resmi/sekretaris pimpinan, melaporkan ke tim IT/keamanan siber, dan memperingatkan grup kantor agar waspada modus penipuan.',
          'Langsung menghapus pesan tanpa memberi tahu siapa pun.',
          'Membalas pesan tersebut dengan menanyakan identitas pengirim dan mengirimkan NIP Anda.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) sigap mengenali modus malware/phishing APK, memverifikasi lewat jalur resmi, melapor IT, sekaligus melindungi rekan sekantor.',
        whyWrong: 'Opsi D (Skor 4) melindungi diri sendiri, tetapi C melindungi seluruh organisasi dari ancaman siber yang sama.'
      },
      {
        level: 'Standar',
        prompt: 'Instansi Anda mulai menerapkan sistem persuratan elektronik (e-Office) menggantikan surat kertas. Beberapa pegawai senior mengeluh kesulitan mengoperasikannya. Sikap Anda adalah...',
        options: [
          'Mengusulkan kembali ke sistem kertas agar semua nyaman.',
          'Membiarkan mereka belajar sendiri karena sudah ada buku panduan.',
          'Mempelajari e-Office hingga mahir lalu berinisiatif membuat panduan langkah ringkas dan mendampingi rekan senior secara sabar saat ada waktu luang.',
          'Mengambil alih seluruh tugas surat rekan senior setiap hari selamanya.',
          'Menyindir bahwa mereka harusnya cepat menyesuaikan diri di era digital.'
        ],
        scores: [1, 3, 5, 4, 2],
        explanation: 'Opsi C (Skor 5) memadukan adaptasi pribadi dengan pemberdayaan tim sehingga transformasi digital instansi benar-benar berhasil.',
        whyWrong: 'Opsi D (Skor 4) membantu, namun membuat rekan senior bergantung dan menambah beban permanen tanpa alih keterampilan.'
      }
    ],
    drills: [
      {
        id: 'tkp-tik-1',
        prompt: 'Atasan meminta Anda membuat ringkasan dari dokumen rahasia hasil audit internal dalam waktu singkat. Anda terbiasa memakai layanan AI publik gratis di internet. Tindakan yang paling tepat adalah...',
        options: [
          'Langsung mengunggah seluruh dokumen rahasia tersebut ke AI publik gratis agar selesai dalam 2 menit.',
          'Menyusun ringkasan secara mandiri/menggunakan perangkat internal yang diizinkan tanpa mengunggah data rahasia negara ke layanan eksternal tak tersertifikasi.',
          'Menghapus nama instansi saja lalu tetap mengunggah seluruh angka rahasia ke AI publik.',
          'Menolak tugas karena tidak boleh memakai AI publik.',
          'Mengirim dokumen rahasia tersebut ke teman di luar kantor untuk diringkaskan.'
        ],
        scores: [1, 5, 3, 4, 2],
        explanation: 'Opsi B (Skor 5) menjaga kerahasiaan data instansi/negara sambil tetap menuntaskan tugas secara profesional.',
        whyWrong: 'Memakai AI publik untuk dokumen rahasia berisiko kebocoran data negara (Skor 1).'
      },
      {
        id: 'tkp-tik-2',
        prompt: 'Di unit Anda, pencatatan peminjaman ruang rapat masih memakai buku tulis sehingga sering terjadi jadwal bentrok. Inisiatif berbasis TIK yang paling tepat adalah...',
        options: [
          'Membeli buku tulis yang lebih tebal agar rapi.',
          'Menyalahkan pegawai yang lupa mencatat di buku.',
          'Mengusulkan dan menyiapkan kalender peminjaman bersama (seperti kalender daring/formulir terintegrasi) yang mudah diakses seluruh pegawai.',
          'Mewajibkan peminjaman hanya boleh dilakukan lewat tatap muka dengan Anda.',
          'Membiarkannya karena bentrok jadwal jarang terjadi.'
        ],
        scores: [3, 1, 5, 4, 2],
        explanation: 'Opsi C (Skor 5) memanfaatkan teknologi sederhana dan tepat guna untuk menyelesaikan masalah operasional sehari-hari.',
        whyWrong: 'Digitalisasi penjadwalan bersama langsung menghilangkan risiko bentrok dan hemat waktu.'
      },
      {
        id: 'tkp-tik-3',
        prompt: 'Saat sedang menggunakan komputer kantor untuk mengolah data layanan, Anda hendak meninggalkan meja menuju toilet selama 5 menit. Kebiasaan keamanan digital terbaik adalah...',
        options: [
          'Membiarkan layar terbuka agar nanti tidak repot mengetik kata sandi lagi.',
          'Mengunci layar (Win+L / Lock Screen) setiap kali meninggalkan meja kerja.',
          'Mematikan monitor saja tanpa mengunci akun Windows.',
          'Menempelkan catatan password di pinggir monitor supaya rekan bisa memakai jika perlu.',
          'Meminta warga yang lewat menjaga meja Anda.'
        ],
        scores: [2, 5, 4, 1, 3],
        explanation: 'Opsi B (Skor 5) adalah standar dasar keamanan informasi untuk mencegah akses tidak sah ke data dan akun kedinasan.',
        whyWrong: 'Opsi C (Skor 4) hanya mematikan tampilan monitor tanpa mengamankan sesi login; opsi D sangat berbahaya (Skor 1).'
      },
      {
        id: 'tkp-tik-4',
        prompt: 'Aplikasi layanan baru di instansi Anda baru saja dirilis, namun Anda menemukan sebuah bug yang menyebabkan data tanggal lahir pemohon tidak tersimpan dengan benar. Tindakan Anda adalah...',
        options: [
          'Mengabaikannya dan tetap memakainya karena bukan tugas Anda memperbaiki aplikasi.',
          'Mengeluh di media sosial pribadi bahwa aplikasi instansi buruk.',
          'Mendokumentasikan kronologi error (tangkapan layar & langkah kejadian) lalu segera melaporkannya ke tim pengembang/IT beserta saran perbaikan.',
          'Berhenti total menggunakan aplikasi baru tersebut dan kembali ke cara manual tanpa melapor.',
          'Memberi tahu teman dekat saja agar berhati-hati.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) proaktif melaporkan bug secara teknis dan konstruktif ke pihak berwenang sehingga sistem cepat disempurnakan.',
        whyWrong: 'Opsi E (Skor 4) peduli pada teman tetapi tidak membuat bug diperbaiki.'
      },
      {
        id: 'tkp-tik-5',
        prompt: 'Anda melihat ada pelatihan daring (MOOC) gratis tentang analisis data dan visualisasi dashboard yang relevan dengan pekerjaan Anda, namun waktunya di luar jam kerja. Sikap Anda adalah...',
        options: [
          'Tidak ikut karena di luar jam kerja dan tidak ada uang saku.',
          'Mendaftar saja demi mendapatkan sertifikat tanpa menyimak materi.',
          'Mengikuti pelatihan dengan sungguh-sungguh untuk meningkatkan kompetensi digital dan menerapkan ilmunya dalam pelaporan unit kerja.',
          'Menunggu kantor menyelenggarakan diklat tatap muka berbayar.',
          'Menyuruh staf lain saja yang ikut.'
        ],
        scores: [2, 3, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) mencerminkan kemauan belajar berkelanjutan (self-directed learning) dan orientasi penerapan nyata di pekerjaan.',
        whyWrong: 'Opsi D (Skor 4) mau belajar tetapi pasif menunggu fasilitas formal.'
      },
      {
        id: 'tkp-tik-6',
        prompt: 'Beredar infografis viral di media sosial tentang "pendaftaran bantuan sosial baru" yang mencatut logo instansi Anda, padahal program tersebut tidak pernah ada. Sebagai pegawai humas/ASN yang melihatnya, sikap Anda adalah...',
        options: [
          'Ikut membagikannya karena logonya terlihat resmi.',
          'Membiarkannya karena masyarakat seharusnya pintar menyaring sendiri.',
          'Segera melaporkannya ke unit humas/PPID instansi agar diterbitkan klarifikasi resmi dan ikut menyebarkan tautan klarifikasi benar kepada lingkungan sekitar.',
          'Berdebat kasar dengan akun penyebar menggunakan akun pribadi.',
          'Menghapus aplikasinya dari ponsel Anda.'
        ],
        scores: [1, 2, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) tanggap terhadap disinformasi digital dengan kanal resmi (humas/PPID) dan edukasi publik yang terverifikasi.',
        whyWrong: 'Opsi D (Skor 3) berniat meluruskan tetapi berisiko memperkeruh suasana tanpa pernyataan resmi.'
      },
      {
        id: 'tkp-tik-7',
        prompt: 'Anda diminta berkolaborasi menyusun laporan tahunan bersama 4 rekan dari bidang berbeda. Cara kerja digital yang paling efektif dan minim kesalahan versi dokumen adalah...',
        options: [
          'Saling mengirim file Word "Final_Revisi_Fix2.docx" berulang kali lewat chat pribadi.',
          'Mencetak seluruh draf lalu mengoreksinya dengan pulpen merah secara bergantian.',
          'Menggunakan dokumen kolaboratif daring (cloud workspace resmi) dengan pengaturan hak akses dan riwayat versi yang rapi.',
          'Menunggu 4 rekan selesai semua lalu Anda mengetik ulang semuanya dari awal.',
          'Mengerjakan bagian masing-masing tanpa pernah menyatukan format.'
        ],
        scores: [3, 2, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) memanfaatkan teknologi kolaborasi cloud secara aman dan efisien sehingga menghindari konflik versi file.',
        whyWrong: 'Opsi D (Skor 4) rapi pada akhirnya tetapi memboroskan waktu kerja ulang.'
      },
      {
        id: 'tkp-tik-8',
        prompt: 'Seorang rekan kerja meminta Anda memberitahukan kode OTP akun sistem kepegawaian Anda karena ia ingin membantu menginput data saat Anda sedang cuti. Sikap Anda adalah...',
        options: [
          'Memberikan kode OTP karena ia teman akrab yang bisa dipercaya.',
          'Menolak secara santun dengan menjelaskan bahwa OTP/akun bersifat pribadi dan rahasia, lalu menyelesaikannya sendiri sesuai kewenangan atau melalui mekanisme pendelegasian resmi.',
          'Memberikan password sekalian agar ia tidak perlu tanya lagi.',
          'Memarahinya karena mencurigai ia berniat jahat.',
          'Mengabaikan pesannya tanpa penjelasan.'
        ],
        scores: [2, 5, 1, 3, 4],
        explanation: 'Opsi B (Skor 5) tegas menjaga prinsip keamanan akun (OTP tidak pernah boleh dibagikan ke siapa pun) secara santun dan sesuai prosedur delegasi resmi.',
        whyWrong: 'Opsi E (Skor 4) menjaga keamanan akun tetapi kurang komunikatif terhadap rekan kerja.'
      },
      {
        id: 'tkp-tik-9',
        prompt: 'Rapat koordinasi rutin dengan unit daerah selama ini menghabiskan banyak anggaran perjalanan dinas dan waktu tempuh. Usulan Anda berbasis TIK adalah...',
        options: [
          'Menghapus rapat koordinasi sama sekali agar hemat anggaran.',
          'Tetap mengadakan seluruh rapat tatap muka agar bisa sekalian jalan-jalan.',
          'Mengusulkan format hibrida/rapat daring terjadwal dengan agenda padat dan notulen digital untuk koordinasi rutin, sementara tatap muka difokuskan pada keputusan strategis.',
          'Mengganti rapat dengan pesan singkat searah tanpa diskusi.',
          'Mengikuti kebiasaan lama tanpa memberi usulan.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) memanfaatkan teknologi secara proporsional dan efisien untuk menghemat anggaran sekaligus mempertahankan kualitas koordinasi.',
        whyWrong: 'Opsi E (Skor 4) tidak merusak tetapi pasif tidak memanfaatkan efisiensi TIK.'
      }
    ]
  },
  {
    id: 'tkp-profesionalisme',
    subtes: 'TKP',
    group: 'TKP Inti',
    title: 'Profesionalisme',
    shortDesc: 'Kompas skor 5: tuntas sesuai target & kualitas, pisahkan urusan pribadi vs kerja, taat aturan, dan bertanggung jawab.',
    readMin: 2,
    keywords: ['profesionalisme', 'deadline', 'tanggung jawab', 'prioritas', 'target', 'urusan pribadi', 'kualitas'],
    concept: {
      points: [
        '<strong>Kompas Utama Skor 5 Profesionalisme:</strong> Pilih jawaban yang (1) <strong>Menyelesaikan tugas tuntas, teliti, & tepat waktu</strong>, (2) <strong>Memisahkan masalah pribadi dari pekerjaan</strong>, (3) <strong>Berani mengakui & memperbaiki kesalahan</strong> (tidak lempar batu), dan (4) <strong>Tetap fokus saat ada tekanan/perubahan mendadak</strong>.',
        '<strong>Dilema Tugas Mendesak vs Urusan Pribadi (misal acara keluarga non-darurat):</strong> Prioritaskan penyelesaian tanggung jawab kerja dulu secara profesional, lalu komunikasikan baik-baik dengan keluarga. (Jika <em>darurat medis/kemanusiaan</em>, izin resmi ke atasan + delegasikan/serah terima tugas dengan rapi agar kerja tidak terbengkalai!).',
        '<strong>Beban Kerja Bertumpuk:</strong> Jangan panik atau menolak mentah-mentah → buat <strong>skala prioritas (penting & mendesak)</strong> dan komunikasikan progres realistis kepada atasan.'
      ],
      table: {
        title: 'Beda Tipis Skor 5 vs Skor 4 (Profesionalisme)',
        headers: ['Situasi', 'Skor 4 (Bertanggung Jawab Sebagian)', 'Skor 5 (Profesional Utuh)'],
        rows: [
          ['Diberi tugas mendadak saat tugas lain menumpuk', 'Langsung mengerjakan semuanya sampai larut tanpa rencana.', 'Menyusun skala prioritas, mengomunikasikan estimasi dengan atasan, dan menuntaskan keduanya sesuai mutu.'],
          ['Melakukan kesalahan hitung pada laporan', 'Diam-diam memperbaikinya tanpa memberi tahu.', 'Segera mengakui kesalahan secara terbuka, memperbaikinya dengan teliti, dan menyiapkan cek ganda agar tidak terulang.'],
          ['Menghadapi masalah keluarga di rumah', 'Bekerja sekadarnya yang penting hadir di kantor.', 'Mengelola emosi secara profesional agar kualitas layanan/kerja tetap terjaga sesuai target.']
        ]
      },
      traps: [
        '<strong>Asal cepat selesai tapi kualitas buruk:</strong> Menyelesaikan laporan terburu-buru tanpa memeriksa ulang bukan profesionalisme.',
        '<strong>Memprioritaskan hobi/nongkrong di atas deadline kantor:</strong> Selalu berskor 1.'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Anda sudah merencanakan liburan akhir pekan bersama teman-teman jauh-jauh hari. Pada Jumat sore, atasan meminta Anda segera menuntaskan revisi laporan audit penting yang harus dikirim Sabtu siang karena pejabat penanggung jawab mendadak dirawat di rumah sakit. Sikap Anda adalah...',
        options: [
          'Menolak keras karena hari Sabtu bukan jam kerja reguler dan tiket sudah dibeli.',
          'Menyetujui tugasnya lalu mengerjakannya asal-asalan dari lokasi liburan.',
          'Menunda atau menyesuaikan rencana pribadi, memprioritaskan penyelesaian revisi laporan audit secara teliti tepat waktu, dan berkoordinasi dengan tim agar kualitas laporan terjaga.',
          'Meminta rekan lain yang tidak punya acara menggantikan Anda sepenuhnya.',
          'Mematikan ponsel sejak Jumat sore agar tidak bisa dihubungi.'
        ],
        scores: [2, 3, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) menunjukkan dedikasi tinggi dalam kondisi mendesak organisasi, tanggung jawab penuh, dan menjaga mutu hasil kerja.',
        whyWrong: 'Opsi D (Skor 4) mencari solusi cadangan tetapi kurang menunjukkan kesiapan pribadi saat organisasi butuh dalam situasi darurat.'
      },
      {
        level: 'Standar',
        prompt: 'Saat melakukan pengecekan ulang, Anda menemukan bahwa Anda salah memasukkan satu angka anggaran pada laporan yang sudah telanjur Anda kirim ke atasan 1 jam lalu. Tindakan profesional Anda adalah...',
        options: [
          'Berharap atasan tidak menyadari angka tersebut.',
          'Menyalahkan staf pengumpul data bahwa sumber angkanya tidak jelas.',
          'Segera menghubungi atasan, mengakui kekeliruan secara jujur, langsung mengirim versi perbaikan yang telah dicek ulang, dan memperketat verifikasi ke depan.',
          'Menunggu atasan menegur terlebih dahulu baru memperbaikinya.',
          'Mengubah angka pada file lokal Anda saja tanpa melapor.'
        ],
        scores: [2, 1, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) menggabungkan akuntabilitas, kejujuran, kecepatan koreksi, dan perbaikan sistem kerja pribadi.',
        whyWrong: 'Opsi D (Skor 4) bersedia memperbaiki tetapi pasif dan berisiko atasan telanjur memakai data keliru.'
      }
    ],
    drills: [
      {
        id: 'tkp-pro-1',
        prompt: 'Anda sedang menghadapi konflik pribadi di rumah yang membuat pikiran terganggu, sementara hari itu Anda harus mempresentasikan laporan kinerja di hadapan pimpinan. Sikap Anda adalah...',
        options: [
          'Membatalkan presentasi mendadak tanpa persiapan pengganti.',
          'Tetap hadir namun menyampaikan presentasi tanpa semangat sambil curhat masalah pribadi.',
          'Mengendalikan emosi, memisahkan urusan pribadi dari pekerjaan, dan tetap menyampaikan presentasi dengan persiapan serta performa terbaik.',
          'Meminta rekan mempresentasikan tanpa diberi penjelasan materi.',
          'Mengambil cuti mendadak tanpa izin resmi.'
        ],
        scores: [3, 2, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) mencerminkan kematangan emosi dan kemampuan memisahkan urusan personal dari kewajiban profesional.',
        whyWrong: 'Opsi D (Skor 4) menjaga acara berjalan namun belum optimal karena delegasi mendadak tanpa briefing.'
      },
      {
        id: 'tkp-pro-2',
        prompt: 'Pada Senin pagi, Anda mendapat tiga tugas sekaligus dengan tenggat waktu berdekatan di minggu yang sama. Langkah profesional pertama yang Anda lakukan adalah...',
        options: [
          'Mengerjakan tugas yang paling mudah dulu sambil mengabaikan yang sulit.',
          'Mengeluh kepada rekan bahwa pembagian kerja tidak adil.',
          'Memetakan urgensi dan tenggat tiap tugas (skala prioritas), menyusun jadwal pengerjaan terukur, dan mengonfirmasi prioritas utama kepada atasan jika perlu.',
          'Langsung bekerja lembur tanpa perencanaan jelas.',
          'Mengembalikan dua tugas kepada atasan.'
        ],
        scores: [3, 1, 5, 4, 2],
        explanation: 'Opsi C (Skor 5) terstruktur, efektif mengelola waktu lewat skala prioritas, dan menjaga komunikasi kinerja dengan pimpinan.',
        whyWrong: 'Opsi D (Skor 4) pekerja keras tetapi berisiko salah prioritas karena bekerja tanpa pemetaan.'
      },
      {
        id: 'tkp-pro-3',
        prompt: 'Pekerjaan utama Anda hari ini selesai 2 jam lebih cepat dari jadwal biasanya. Apa yang paling profesional untuk Anda lakukan pada sisa waktu kerja tersebut?',
        options: [
          'Bermain gim atau menonton video hiburan di komputer kantor.',
          'Pulang lebih awal diam-diam sebelum jam pulang resmi.',
          'Memeriksa ulang kualitas hasil kerja, menyiapkan bahan tugas hari berikutnya, atau menawarkan bantuan pada rekan tim yang bebannya sedang tinggi.',
          'Duduk santai mengobrol keras di ruang kerja hingga jam pulang.',
          'Pura-pura sibuk membuka layar kosong.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) memanfaatkan jam kerja secara produktif untuk penjaminan mutu, antisipasi tugas berikutnya, dan kontribusi tim.',
        whyWrong: 'Opsi A, B, D menyia-nyiakan jam kerja resmi ASN.'
      },
      {
        id: 'tkp-pro-4',
        prompt: 'Atasan memberikan kritik cukup tajam terhadap draf kebijakan yang telah Anda susun berhari-hari. Reaksi profesional Anda adalah...',
        options: [
          'Tersinggung dan mempertahankan seluruh isi draf tanpa mau diubah.',
          'Menerima kritik secara terbuka, mencatat poin-poin perbaikan secara objektif, menanyakan ekspektasi yang belum jelas, lalu menyempurnakan draf tersebut.',
          'Merasa gagal dan kehilangan motivasi bekerja sepanjang minggu.',
          'Membicarakan sikap atasan di belakang dengan rekan kerja.',
          'Mengubah sedikit saja agar terlihat sudah revisi.'
        ],
        scores: [2, 5, 3, 1, 4],
        explanation: 'Opsi B (Skor 5) bermental bertumbuh (growth mindset), objektif menerima umpan balik, dan fokus pada peningkatan kualitas produk kerja.',
        whyWrong: 'Opsi E (Skor 4) menindaklanjuti namun tidak sungguh-sungguh memperbaiki substansi.'
      },
      {
        id: 'tkp-pro-5',
        prompt: 'Saat bertugas di lapangan untuk verifikasi penerima bantuan, cuaca hujan deras dan akses jalan berlumpur. Sikap profesional Anda adalah...',
        options: [
          'Membuat data verifikasi perkiraan dari kantor saja tanpa turun ke lokasi.',
          'Menunda verifikasi tanpa batas waktu sampai musim kemarau.',
          'Tetap melaksanakan verifikasi dengan perlengkapan keselamatan yang memadai, atau menjadwalkan ulang secara terukur bersama koordinator jika kondisi membahayakan keselamatan agar data tetap akurat.',
          'Meminta warga mengirim foto rumah saja lewat chat tanpa verifikasi standar.',
          'Mengerjakan separuh lokasi saja lalu melaporkan semua sudah dicek.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) tetap menjaga akurasi data lapangan dan ketuntasan tugas sambil memperhatikan prosedur keselamatan kerja secara bertanggung jawab.',
        whyWrong: 'Opsi A & E memalsukan laporan lapangan (melanggar integritas & profesionalisme).'
      },
      {
        id: 'tkp-pro-6',
        prompt: 'Anda melihat standar operasional lama di unit Anda memiliki satu langkah duplikasi yang memperlambat pekerjaan hingga 2 hari tanpa nilai tambah. Sikap Anda adalah...',
        options: [
          'Langsung melompati langkah tersebut diam-diam tanpa izin.',
          'Tetap menjalankannya terus tanpa pernah menyampaikan masukan.',
          'Tetap mematuhi SOP yang berlaku sambil menyusun usulan tertulis berbasis data kepada atasan agar SOP dievaluasi dan disederhanakan secara resmi.',
          'Mengeluh kepada pemohon layanan bahwa aturan kantor memang lamban.',
          'Menyuruh rekan lain yang melanggar langkah tersebut.'
        ],
        scores: [2, 4, 5, 1, 3],
        explanation: 'Opsi C (Skor 5) disiplin mematuhi aturan yang masih berlaku sekaligus proaktif mendorong perbaikan sistem melalui jalur resmi.',
        whyWrong: 'Opsi B (Skor 4) taat aturan tetapi pasif terhadap inefisiensi; opsi A melanggar SOP sepihak.'
      },
      {
        id: 'tkp-pro-7',
        prompt: 'Anda dipercaya mewakili instansi menjadi narasumber pada forum daerah, padahal topik tersebut baru sebagian Anda kuasai. Persiapan profesional Anda adalah...',
        options: [
          'Berbicara secara improvisasi saja di panggung berdasarkan pengalaman umum.',
          'Menolak penugasan langsung tanpa berupaya mempelajari materi.',
          'Mempelajari regulasi dan data terbaru secara mendalam, berkonsultasi dengan ahli/unit terkait di kantor, dan menyiapkan materi paparan yang terstruktur serta akurat.',
          'Memakai slide presentasi lama tahun sebelumnya tanpa memperbarui data.',
          'Meminta panitia mengurangi sesi tanya jawab agar tidak ketahuan.'
        ],
        scores: [2, 3, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) bertanggung jawab menjaga kredibilitas instansi lewat persiapan serius, verifikasi data terkini, dan konsultasi lintas unit.',
        whyWrong: 'Opsi D (Skor 4) menyiapkan materi tetapi tidak memperbarui akurasi data.'
      },
      {
        id: 'tkp-pro-8',
        prompt: 'Ketika orang tua Anda mendadak harus dibawa ke IGD rumah sakit pada jam kerja, sementara Anda sedang memegang jadwal pelayanan/rapat penting, tindakan profesional yang tepat adalah...',
        options: [
          'Langsung meninggalkan kantor tanpa memberi tahu atasan maupun rekan.',
          'Mengabaikan kondisi darurat orang tua dan tidak memberi kabar keluarga.',
          'Segera melapor/meminta izin darurat kepada atasan, menyerahkan tugas mendesak kepada rekan pengganti dengan penjelasan singkat yang jelas, lalu mendampingi orang tua.',
          'Menunggu jam pulang pukul 16.00 baru ke IGD.',
          'Meninggalkan catatan kecil di meja tanpa memastikan ada yang membacanya.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) seimbang secara manusiawi dan profesional: menangani kondisi darurat keluarga dengan tetap menjaga kelangsungan tugas lewat izin resmi dan serah terima rapi.',
        whyWrong: 'Opsi E (Skor 4) berniat memberi tahu tetapi tidak memastikan ada yang mengambil alih tugas.'
      },
      {
        id: 'tkp-pro-9',
        prompt: 'Dalam tim proyek yang Anda ikuti, beberapa rekan mulai mengendurkan kualitas kerja karena merasa atasan jarang memeriksa detail laporan. Sikap Anda adalah...',
        options: [
          'Ikut bekerja sekadarnya agar tidak dianggap terlalu rajin sendiri.',
          'Tetap mengerjakan bagian Anda dengan standar mutu tinggi dan mengajak rekan tim menjaga kualitas bersama karena laporan menyangkut kepentingan publik.',
          'Diam-diam mengerjakan bagian Anda dengan baik tanpa peduli bagian tim lain yang salah.',
          'Melaporkan seluruh rekan ke inspektorat tanpa pernah berdiskusi di tim.',
          'Menunda pengumpulan laporan sampai atasan menanyakan.'
        ],
        scores: [1, 5, 4, 3, 2],
        explanation: 'Opsi B (Skor 5) menjaga integritas mutu meski tanpa pengawasan ketat sekaligus mendorong budaya profesionalisme kolektif di tim.',
        whyWrong: 'Opsi C (Skor 4) menjaga mutu pribadi tetapi membiarkan kualitas keseluruhan produk tim rendah.'
      }
    ]
  },
  {
    id: 'tkp-antiradikalisme',
    subtes: 'TKP',
    group: 'TKP Inti',
    title: 'Anti Radikalisme',
    shortDesc: 'Kompas skor 5: peka indikasi intoleransi/ekstremisme, dialog damai/edukasi, tolak kekerasan, dan lapor sesuai prosedur.',
    readMin: 2,
    keywords: ['anti radikalisme', 'radikalisme', 'ekstremisme', 'intoleransi', 'pancasila', 'nkri', 'ujaran kebencian', 'deradikalisasi'],
    concept: {
      points: [
        '<strong>Kompas Utama Skor 5 Anti Radikalisme:</strong> Pilih jawaban yang (1) <strong>Tegas menolak paham kekerasan/anti-Pancasila/anti-NKRI</strong>, (2) <strong>Mengedepankan dialog, tabayyun/klarifikasi, & edukasi sejuk</strong> terlebih dahulu pada indikasi awal, (3) <strong>Tidak main hakim sendiri / tidak membalas kekerasan</strong>, dan (4) <strong>Melaporkan ke pimpinan/aparat berwenang</strong> jika mengarah pada ancaman keamanan atau penyebaran sistematis.',
        '<strong>4 Indikator Utama Paham Radikal (BNPT):</strong> (1) Intoleran (tidak menghargai keyakinan/pendapat lain), (2) Fanatik ekstrem (merasa paling benar & menyalahkan yang lain), (3) Eksklusif (menutup diri dari masyarakat majemuk), (4) Revolusioner dengan kekerasan (membenarkan cara kekerasan untuk mengganti sistem/ideologi negara).',
        '<strong>Bedakan Tahap Respons:</strong><br>• <em>Indikasi awal (status medsos/ucapan eksklusif rekan):</em> klarifikasi persuasif + dialog wawasan kebangsaan + koordinasi atasan bila berlanjut.<br>• <em>Ancaman nyata (ajakan kekerasan/teror/perekrutan):</em> tolak tegas + dokumentasikan bukti + <strong>segera lapor pimpinan & aparat berwenang</strong>.'
      ],
      table: {
        title: 'Beda Tipis Skor 5 vs Skor 4 (Anti Radikalisme)',
        headers: ['Situasi', 'Skor 4 (Cukup Tepat)', 'Skor 5 (Paling Tepat & Terukur)'],
        rows: [
          ['Rekan kerja mulai menyebarkan narasi anti-Pancasila di grup kecil', 'Menegurnya langsung dengan nada keras di grup.', 'Mengajak berdialog secara persuasif tentang komitmen ASN pada Pancasila/NKRI dan melapor ke atasan sesuai prosedur bila terus menyebarkan paham tersebut.'],
          ['Menemukan akun penyebar ajakan kekerasan atas nama golongan', 'Memblokir akun tersebut agar tidak terlihat lagi.', 'Tidak menyebarkan ulang, melaporkan akun ke platform & kanal resmi aparat/Komdigi, serta mengedukasi lingkungan agar tidak terprovokasi.'],
          ['Melihat tetangga bersikap sangat tertutup dan eksklusif', 'Langsung menuduhnya teroris kepada warga lain.', 'Tetap waspada tanpa menghakimi, menjalin komunikasi sosial yang wajar bersama pengurus RT, dan melapor aparat jika ada aktivitas mencurigakan nyata.']
        ]
      },
      traps: [
        '<strong>Jangan main hakim sendiri / menuduh tanpa bukti!</strong> Mengucilkan atau menyebarkan tuduhan sepihak terhadap orang yang baru sebatas berbeda penampilan/pendiam = bukan anti-radikalisme yang sehat (Skor rendah).',
        '<strong>Jangan membiarkan paham anti-NKRI di lingkungan ASN:</strong> Sikap "bukan urusan saya" saat rekan ASN menyebarkan kebencian/anti-Pancasila = Skor rendah (1–2).'
      ]
    },
    examples: [
      {
        level: 'HOTS',
        prompt: 'Anda mengetahui seorang rekan ASN di unit Anda belakangan sering mengunggah konten di media sosial yang merendahkan kelompok agama lain dan mempertanyakan Pancasila sebagai dasar negara. Langkah Anda yang paling tepat adalah...',
        options: [
          'Membiarkannya karena itu adalah kebebasan berekspresi di akun pribadinya.',
          'Menyebarkan tangkapan layar unggahannya ke media sosial publik agar viral dan dihujat.',
          'Mengajaknya berbicara secara pribadi dengan tenang untuk mengingatkan sumpah ASN setia pada Pancasila & NKRI, serta melaporkannya melalui jalur resmi atasan/pembinaan kepegawaian jika tidak berubah.',
          'Langsung memutus komunikasi dan mengajak pegawai lain memboikotnya.',
          'Ikut berdebat keras di kolom komentar menggunakan kata-kata kasar.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) seimbang: persuasif & edukatif terlebih dahulu, tegas pada sumpah setia ASN terhadap Pancasila/NKRI, dan menggunakan mekanisme pembinaan resmi bukan persekusi.',
        whyWrong: 'Opsi A abai pada pelanggaran kode etik ASN; opsi B & E memperkeruh ruang publik; opsi D mengucilkan tanpa solusi pembinaan.'
      },
      {
        level: 'Standar',
        prompt: 'Di lingkungan tempat tinggal Anda, terdapat selebaran tak resmi yang mengajak warga menolak seluruh aturan pemerintah dengan alasan tidak sesuai keyakinan kelompok tertentu dan memprovokasi tindakan anarkis. Tindakan Anda adalah...',
        options: [
          'Menyimpan selebaran itu dan tidak memberi tahu siapa pun karena takut.',
          'Memfoto lalu menyebarkannya ke banyak grup WhatsApp tanpa penjelasan.',
          'Menolak isinya secara tegas, berkoordinasi dengan ketua RT/RW untuk melaporkan temuan beserta bukti kepada aparat berwenang (Polri/Babinsa), dan mengajak warga tetap tenang tidak terprovokasi.',
          'Mencari penyebarnya sendiri bersama warga untuk dihakimi beramai-ramai.',
          'Membakar selebaran itu lalu melupakannya.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) menolak tegas provokasi kekerasan, menempuh jalur hukum/aparat resmi (bukan main hakim sendiri), dan menjaga kondusivitas warga.',
        whyWrong: 'Opsi E (Skor 4) menghentikan peredaran selebaran tetapi tidak melaporkannya kepada aparat untuk pencegahan lebih lanjut.'
      }
    ],
    drills: [
      {
        id: 'tkp-rad-1',
        prompt: 'Anda diajak seorang kenalan menghadiri pertemuan tertutup yang dari brosur materinya secara terang-terangan menolak bentuk NKRI dan menganggap pegawai negara tidak sah. Sikap Anda adalah...',
        options: [
          'Datang saja sekadar ingin tahu tanpa melapor ke mana pun.',
          'Menolak ajakan tersebut secara tegas dan santun dengan menegaskan komitmen pada Pancasila & NKRI, serta mengingatkan kenalan tersebut tentang bahaya paham ekstrem.',
          'Menyetujui isi brosurnya tetapi tidak hadir.',
          'Membagikan brosur tersebut ke grup kantor agar dinilai rekan lain.',
          'Memarahinya dan memviralkan identitas pribadinya di media sosial.'
        ],
        scores: [2, 5, 1, 3, 4],
        explanation: 'Opsi B (Skor 5) menunjukkan sikap tegas menolak ideologi anti-NKRI secara damai dan edukatif.',
        whyWrong: 'Opsi E (Skor 4) menolak tegas tetapi cara memviralkan berisiko melanggar etika/hukum dibanding edukasi atau pelaporan resmi.'
      },
      {
        id: 'tkp-rad-2',
        prompt: 'Sebagai ketua panitia kegiatan pembinaan pegawai baru di kantor, langkah preventif terbaik untuk mencegah masuknya paham radikalisme dan intoleransi di lingkungan kerja adalah...',
        options: [
          'Melarang seluruh kegiatan keagamaan di lingkungan kantor.',
          'Mengisi kegiatan dengan penguatan nilai BerAKHLAK, wawasan kebangsaan, diskusi toleransi inklusif, dan menghadirkan narasumber yang kredibel.',
          'Memeriksa ponsel pribadi setiap pegawai secara paksa setiap minggu.',
          'Hanya menerima pegawai dari latar belakang yang seragam.',
          'Menganggap ASN tidak mungkin terpapar radikalisme sehingga tidak perlu pembinaan.'
        ],
        scores: [2, 5, 3, 1, 4],
        explanation: 'Opsi B (Skor 5) merupakan pencegahan positif, inklusif, konstitusional, dan menyentuh akar penguatan ideologi kebangsaan.',
        whyWrong: 'Opsi A melanggar hak beragama; opsi C melanggar privasi hukum; opsi D diskriminatif.'
      },
      {
        id: 'tkp-rad-3',
        prompt: 'Seorang rekan kerja yang selama ini ramah mendadak berubah sangat eksklusif, menolak bekerja sama dengan rekan berbeda keyakinan, dan kerap menyalahkan pemerintah secara ekstrem. Sikap Anda adalah...',
        options: [
          'Langsung menuduhnya terlibat jaringan terorisme di depan seluruh pegawai.',
          'Mendekatinya secara personal untuk mendengar dan berdialog dengan hangat tentang pentingnya sikap profesional & toleran, lalu berkonsultasi dengan atasan/bagian SDM untuk pembinaan.',
          'Mengucilkannya agar ia merasa tidak nyaman dan pindah kantor.',
          'Membiarkannya bekerja sendiri sesuai keinginannya.',
          'Mengikuti pandangannya karena ia rekan dekat Anda.'
        ],
        scores: [2, 5, 3, 4, 1],
        explanation: 'Opsi B (Skor 5) menerapkan deteksi dini secara humanis (dialog personal tanpa stigma kasar) disertai eskalasi pembinaan yang tepat ke atasan/SDM.',
        whyWrong: 'Opsi A menuduh tanpa bukti; opsi C pengucilan justru dapat mendorong seseorang makin terisolasi ke kelompok ekstrem.'
      },
      {
        id: 'tkp-rad-4',
        prompt: 'Anda menemukan video pendek di media sosial berisi ujaran kebencian yang menghasut kebencian terhadap kelompok minoritas tertentu. Langkah bijak Anda adalah...',
        options: [
          'Membagikannya di status Anda agar orang lain tahu betapa buruknya video itu.',
          'Menontonnya sampai habis lalu berkomentar kasar.',
          'Tidak membagikan ulang, menggunakan fitur lapor (report) pada platform, serta ikut menyebarkan konten literasi toleransi dan persatuan.',
          'Mengunduhnya untuk disimpan di ponsel.',
          'Mengabaikannya saja dan menggulir ke video berikutnya.'
        ],
        scores: [2, 1, 5, 3, 4],
        explanation: 'Opsi C (Skor 5) memutus rantai sebaran konten kebencian (tidak amplify/repost), melaporkannya ke platform, dan mengimbanginya dengan narasi positif.',
        whyWrong: 'Opsi E (Skor 4) tidak menyebarkan ulang tetapi pasif tidak melaporkan konten berbahaya.'
      },
      {
        id: 'tkp-rad-5',
        prompt: 'Dalam diskusi kerohanian rutin di kantor, penceramah tamu yang diundang mulai menyampaikan materi yang menjelek-jelekkan kelompok agama lain dan mendiskreditkan dasar negara. Sebagai panitia pelaksana, sikap Anda adalah...',
        options: [
          'Membiarkannya selesai sampai akhir agar tidak sungkan.',
          'Langsung memutus pengeras suara sambil membentaknya di depan peserta.',
          'Mengingatkan moderator secara sopan untuk mengarahkan kembali materi sesuai tema kebangsaan/kerukunan, segera meluruskan penutupan acara dengan pesan moderasi, dan mengevaluasi kurasi narasumber ke depan.',
          'Keluar dari ruangan dan membiarkan acara berjalan sendiri.',
          'Merekamnya lalu menyebarkannya ke media sosial untuk hiburan.'
        ],
        scores: [2, 3, 5, 4, 1],
        explanation: 'Opsi C (Skor 5) sigap mengendalikan situasi secara elegan, meluruskan pesan moderasi di hadapan peserta, dan memperbaiki sistem seleksi penceramah.',
        whyWrong: 'Opsi B terlalu konfrontatif; opsi A membiarkan penyebaran intoleransi di fasilitas negara.'
      },
      {
        id: 'tkp-rad-6',
        prompt: 'Seorang warga baru di kompleks Anda berpakaian sangat religius dan jarang keluar rumah. Beberapa tetangga mulai bergosip dan mencurigainya sebagai anggota kelompok radikal tanpa bukti apa pun. Sikap Anda adalah...',
        options: [
          'Ikut menyebarkan kecurigaan tersebut di grup RT agar semua waspada.',
          'Melaporkannya ke polisi hari itu juga meski tidak ada tindakan melanggar hukum.',
          'Mengajak tetangga tidak berprasangka hanya dari penampilan, menyarankan pengurus RT menyapa dan bersilaturahmi wajar seperti warga baru umumnya, sambil tetap peka terhadap fakta objektif.',
          'Mengabaikan gosip tersebut tanpa berkomentar.',
          'Meminta warga tersebut mengubah cara berpakaiannya.'
        ],
        scores: [1, 2, 5, 4, 3],
        explanation: 'Opsi C (Skor 5) menolak stereotip/prasangka berdasarkan penampilan semata, mengedepankan silaturahmi inklusif, namun tetap objektif berbasis fakta.',
        whyWrong: 'Anti-radikalisme harus berbasis indikator perilaku intoleran/kekerasan yang nyata, bukan stigma penampilan (A/B/E).'
      },
      {
        id: 'tkp-rad-7',
        prompt: 'Di sebuah forum rapat warga, muncul usulan untuk melarang warga dari golongan agama tertentu tinggal di lingkungan perumahan tersebut. Sebagai ASN yang tinggal di sana, sikap Anda adalah...',
        options: [
          'Menyetujui usulan itu agar lingkungan terasa homogen.',
          'Diam saja karena kalah suara dari pengusul.',
          'Menyampaikan penolakan secara santun dan argumentatif berdasarkan UUD 1945 & Bhinneka Tunggal Ika, serta mengajak warga menjaga lingkungan yang terbuka dan rukun bagi semua WNI.',
          'Langsung meninggalkan rapat dengan marah.',
          'Menyetujui dengan syarat hanya sementara.'
        ],
        scores: [1, 3, 5, 4, 2],
        explanation: 'Opsi C (Skor 5) berani menegakkan prinsip konstitusi dan anti-diskriminasi melalui argumen sejuk yang mempersatukan.',
        whyWrong: 'Opsi D (Skor 4) menolak namun tidak memanfaatkan forum untuk meluruskan diskriminasi.'
      },
      {
        id: 'tkp-rad-8',
        prompt: 'Seorang remaja di lingkungan Anda mulai terpengaruh konten ekstremis daring dan berbicara tentang kebencian terhadap perbedaan. Peran preventif yang paling tepat Anda lakukan adalah...',
        options: [
          'Memarahinya keras dan melarangnya bergaul dengan siapa pun.',
          'Membiarkannya karena bukan anak Anda.',
          'Mengajak berdiskusi terbuka dengan pendekatan ramah, berkomunikasi dengan orang tuanya untuk pendampingan literasi digital, serta melibatkannya dalam kegiatan positif karang taruna.',
          'Memviralkan kisahnya agar ia jera.',
          'Menyuruhnya berhenti sekolah.'
        ],
        scores: [3, 2, 5, 1, 4],
        explanation: 'Opsi C (Skor 5) adalah pendekatan deradikalisasi/pencegahan dini yang paling efektif: dialog empatik, kolaborasi keluarga, dan pengalihan ke aktivitas sosial positif.',
        whyWrong: 'Pendekatan keras atau mempermalukan (A/D) justru sering mendorong remaja semakin masuk ke komunitas ekstrem.'
      },
      {
        id: 'tkp-rad-9',
        prompt: 'Menurut Anda, sikap yang paling tepat dalam menerapkan "moderasi beragama" di lingkungan kerja ASN yang majemuk adalah...',
        options: [
          'Mencampuradukkan seluruh ritual agama menjadi satu.',
          'Menjalankan ajaran agama sendiri secara taat sekaligus menghormati hak rekan lain menjalankan keyakinannya, menolak kekerasan, dan setia pada komitmen kebangsaan NKRI.',
          'Menyembunyikan identitas agama sama sekali di kehidupan pribadi.',
          'Meyakinkan rekan kerja setiap hari bahwa hanya pandangan kelompok sendiri yang sah di kantor.',
          'Membentuk aturan kerja terpisah berdasarkan kelompok agama.'
        ],
        scores: [2, 5, 3, 1, 4],
        explanation: 'Opsi B (Skor 5) merangkum tepat 4 pilar moderasi beragama: komitmen kebangsaan, toleransi, anti-kekerasan, dan ramah terhadap keragaman budaya tanpa mengorbankan keyakinan masing-masing.',
        whyWrong: 'Moderasi bukan mencampur ritual (A) dan bukan memaksakan pandangan (D).'
      }
    ]
  }
]);

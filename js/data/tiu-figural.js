window.CPNS.registerTopics([
  {
    id: 'tiu-figural-serial',
    subtes: 'TIU',
    group: 'Figural',
    title: 'Figural: Serial (Deret Gambar)',
    shortDesc: 'Pola rotasi 45°/90°, pergeseran posisi sudut, penambahan jumlah elemen, dan selang-seling arsiran.',
    readMin: 2,
    keywords: ['figural', 'serial', 'rotasi', 'gambar', 'deret gambar', 'pola sudut', 'searah jarum jam'],
    concept: {
      points: [
        '<strong>Aturan 1 — Lacak SATU Elemen Saja Dulu:</strong> Jangan melihat gambar secara utuh sekaligus. Fokus ke 1 objek (misal panah atau titik hitam), temukan polanya, lalu langsung eliminasi 3–4 opsi yang salah!',
        '<strong>4 Pola Serial Paling Sering Keluar di SKD:</strong><br>1. <strong>Rotasi sudut tetap:</strong> 45°, 90°, atau 180° searah (CW) / berlawanan jarum jam (CCW).<br>2. <strong>Pergeseran posisi:</strong> elemen berpindah sepanjang 4 sudut atau sel grid 3×3.<br>3. <strong>Penambahan/pengurangan sisi atau jumlah:</strong> segitiga (3) → persegi (4) → segilima (5) → segienam (6), atau jumlah titik/garis 1→2→3→4.<br>4. <strong>Perubahan warna/isi bergantian:</strong> kosong → penuh → kosong → penuh.'
      ],
      table: {
        title: 'Checklist Cepat 4 Langkah Serial Figural',
        headers: ['Langkah', 'Yang Dicek', 'Cara Eliminasi'],
        rows: [
          ['1. Arah / Rotasi', 'Putar 45° / 90° CW atau CCW?', 'Coret semua opsi yang arah panah/bentuknya salah.'],
          ['2. Posisi', 'Geser ke sudut berikutnya atau melompat?', 'Tandai koordinat langkah ke-5.'],
          ['3. Jumlah / Sisi', 'Tambah 1 garis, titik, atau sisi poligon?', 'Hitung langsung angka target (misal 5).'],
          ['4. Warna / Arsiran', 'Selang-seling hitam–putih?', 'Tentukan apakah langkah ke-5 hitam atau putih.']
        ]
      },
      traps: [
        '<strong>Dua Elemen Bergerak Berlawanan Arah:</strong> Sering kali bentuk luar berputar 90° CW sementara titik kecil berputar 90° CCW. Selalu cek elemen kedua jika masih tersisa 2 opsi!'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Tentukan gambar yang tepat untuk melanjutkan deret berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'arrow', rot: 0, size: 28 }] },
            { items: [{ shape: 'arrow', rot: 90, size: 28 }] },
            { items: [{ shape: 'arrow', rot: 180, size: 28 }] },
            { items: [{ shape: 'arrow', rot: 270, size: 28 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'arrow', rot: 0, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 45, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 90, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 180, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 225, size: 28 }] }
        ],
        answer: 0,
        explanation: 'Panah berputar 90° searah jarum jam setiap langkah: Atas (0°) → Kanan (90°) → Bawah (180°) → Kiri (270°) → kembali ke Atas (0°/360°), yaitu opsi A.',
        whyWrong: 'Opsi B & E miring 45°; opsi C & D mengulang posisi ke-2 dan ke-3.'
      },
      {
        level: 'HOTS',
        prompt: 'Perhatikan perubahan bentuk dan warna pada deret berikut. Gambar ke-5 yang tepat adalah...',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 0, 1] }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 0, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 0, 1] }] }
        ],
        answer: 1,
        explanation: 'Kotak hitam berpindah 1 kuadran searah jarum jam: Kiri-Atas → Kanan-Atas → Kanan-Bawah → Kiri-Bawah → kembali ke Kiri-Atas (opsi B).',
        whyWrong: 'Opsi C mengisi 2 kuadran; opsi lain berada di kuadran yang salah.'
      }
    ],
    drills: [
      {
        id: 'tiu-fser-1',
        prompt: 'Tentukan lanjutan pola jumlah titik pada deret gambar berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'dotsRow', count: 1 }] },
            { items: [{ shape: 'dotsRow', count: 2 }] },
            { items: [{ shape: 'dotsRow', count: 3 }] },
            { items: [{ shape: 'dotsRow', count: 4 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'dotsRow', count: 3 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 4 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 5 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 6 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 2 }] }
        ],
        answer: 2,
        explanation: 'Jumlah titik bertambah +1 setiap langkah (1 → 2 → 3 → 4 → 5 titik), yaitu opsi C.',
        whyWrong: 'Hitung jumlah titik: opsi C tepat 5 titik.'
      },
      {
        id: 'tiu-fser-2',
        prompt: 'Perhatikan arah jarum berikut dan tentukan gambar selanjutnya:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 0 }] },
            { items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 45 }] },
            { items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 90 }] },
            { items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 135 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 180 }] },
          { type: 'tile', items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 225 }] },
          { type: 'tile', items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 270 }] },
          { type: 'tile', items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 315 }] },
          { type: 'tile', items: [{ shape: 'circle', size: 34 }, { shape: 'hand', size: 26, rot: 0 }] }
        ],
        answer: 0,
        explanation: 'Jarum berputar 45° searah jarum jam setiap langkah: 0° → 45° → 90° → 135° → 180° (lurus ke bawah), yaitu opsi A.',
        whyWrong: 'Opsi B sudah berputar 90° dari 135° (225°).'
      },
      {
        id: 'tiu-fser-3',
        prompt: 'Tentukan gambar yang tepat melengkapi deret bentuk beraturan berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'triangle', size: 28, fill: 'none' }] },
            { items: [{ shape: 'square', size: 24, fill: 'solid' }] },
            { items: [{ shape: 'pentagon', size: 28, fill: 'none' }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'hexagon', size: 28, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'hexagon', size: 28, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'circle', size: 26, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'pentagon', size: 28, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 28, fill: 'solid' }] }
        ],
        answer: 1,
        explanation: 'Ada 2 pola serentak:\n1. Jumlah sisi +1: 3 (segitiga) → 4 (persegi) → 5 (segilima) → 6 (segienam).\n2. Warna selang-seling: kosong → penuh → kosong → penuh.\nJadi segienam PENUH (opsi B).',
        whyWrong: 'Opsi A segienam tapi kosong (melanggar pola warna selang-seling).'
      },
      {
        id: 'tiu-fser-4',
        prompt: 'Perhatikan pergerakan titik hitam di dalam grid 3×3 berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'grid3', style: 'dot', cells: [0] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [4] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [8] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [4] }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [2] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [6] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [0] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [8] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [1] }] }
        ],
        answer: 2,
        explanation: 'Titik memantul bolak-balik di diagonal utama: Kiri-Atas → Tengah → Kanan-Bawah → Tengah → kembali ke Kiri-Atas (opsi C).',
        whyWrong: 'Pola pantulan simetris pada diagonal kiri-atas ke kanan-bawah.'
      },
      {
        id: 'tiu-fser-5',
        prompt: 'Tentukan gambar berikutnya dari rotasi setengah lingkaran berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'halfCircle', size: 28, rot: 0 }] },
            { items: [{ shape: 'halfCircle', size: 28, rot: 270 }] },
            { items: [{ shape: 'halfCircle', size: 28, rot: 180 }] },
            { items: [{ shape: 'halfCircle', size: 28, rot: 90 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'halfCircle', size: 28, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'halfCircle', size: 28, rot: 180 }] },
          { type: 'tile', items: [{ shape: 'halfCircle', size: 28, rot: 270 }] },
          { type: 'tile', items: [{ shape: 'halfCircle', size: 28, rot: 0 }] },
          { type: 'tile', items: [{ shape: 'halfCircle', size: 28, rot: 45 }] }
        ],
        answer: 3,
        explanation: 'Bagian terarsir berputar 90° berlawanan jarum jam (CCW): Atas → Kiri → Bawah → Kanan → kembali ke Atas (opsi D).',
        whyWrong: 'Perhatikan arah putarnya berlawanan jarum jam (Atas → Kiri → Bawah → Kanan → Atas).'
      },
      {
        id: 'tiu-fser-6',
        prompt: 'Amati pola jumlah garis dan rotasinya pada deret berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'bars', count: 1, size: 28, rot: 0 }] },
            { items: [{ shape: 'bars', count: 2, size: 28, rot: 90 }] },
            { items: [{ shape: 'bars', count: 3, size: 28, rot: 0 }] },
            { items: [{ shape: 'bars', count: 4, size: 28, rot: 90 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'bars', count: 5, size: 28, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 5, size: 28, rot: 0 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 4, size: 28, rot: 0 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 3, size: 28, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 2, size: 28, rot: 0 }] }
        ],
        answer: 1,
        explanation: 'Jumlah garis bertambah +1 (1→2→3→4→5) dan orientasi bergantian vertikal → horizontal → vertikal → horizontal → VERTIKAL. Jadi 5 garis vertikal (opsi B).',
        whyWrong: 'Opsi A memiliki 5 garis tetapi horizontal.'
      },
      {
        id: 'tiu-fser-7',
        prompt: 'Perhatikan rotasi huruf L dan pergeseran titik kecil berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'Lshape', size: 22, rot: 0 }, { shape: 'dot', x: 22, y: 22 }] },
            { items: [{ shape: 'Lshape', size: 22, rot: 90 }, { shape: 'dot', x: 78, y: 22 }] },
            { items: [{ shape: 'Lshape', size: 22, rot: 180 }, { shape: 'dot', x: 78, y: 78 }] },
            { items: [{ shape: 'Lshape', size: 22, rot: 270 }, { shape: 'dot', x: 22, y: 78 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'Lshape', size: 22, rot: 0 }, { shape: 'dot', x: 22, y: 22 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 22, rot: 0 }, { shape: 'dot', x: 78, y: 22 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 22, rot: 90 }, { shape: 'dot', x: 22, y: 22 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 22, rot: 180 }, { shape: 'dot', x: 22, y: 78 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 22, rot: 270 }, { shape: 'dot', x: 22, y: 22 }] }
        ],
        answer: 0,
        explanation: 'Baik bentuk L (rotasi +90° CW) maupun titik sudut (TL → TR → BR → BL) menyelesaikan 1 putaran penuh sehingga di langkah ke-5 keduanya kembali ke posisi awal (opsi A).',
        whyWrong: 'Opsi B letak titiknya salah; opsi C–E rotasi L salah.'
      },
      {
        id: 'tiu-fser-8',
        prompt: 'Amati pola penambahan kuadran gelap pada persegi 2×2 berikut:',
        figural: {
          type: 'sequence',
          tiles: [
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 1, 0] }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 0, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 1, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 1, 1] }] }
        ],
        answer: 3,
        explanation: 'Kuadran gelap terisi kumulatif 1 per 1 searah jarum jam: 1 kotak → 2 kotak → 3 kotak → seluruh 4 kotak penuh (opsi D).',
        whyWrong: 'Pola bersifat kumulatif (menambah tanpa menghapus kotak sebelumnya).'
      }
    ]
  },
  {
    id: 'tiu-figural-analogi',
    subtes: 'TIU',
    group: 'Figural',
    title: 'Figural: Analogi Gambar',
    shortDesc: 'Memetakan aturan transformasi A → B lalu menerapkannya persis pada C → D (inversi, rotasi, tukar dalam-luar).',
    readMin: 2,
    keywords: ['figural analogi', 'transformasi', 'inversi warna', 'tukar bentuk', 'rotasi', 'pencerminan'],
    concept: {
      points: [
        '<strong>Formula Kerja 2 Langkah:</strong><br>1. Rumuskan perubahan <strong>A → B</strong> dengan kata singkat (misal: <em>"putar 90° CW + balik warna hitam↔putih"</em> atau <em>"tukar bentuk luar & dalam"</em>).<br>2. Terapkan rumus yang <strong>sama persis</strong> ke <strong>C</strong> untuk menemukan <strong>D</strong>.',
        '<strong>5 Transformasi Langganan CPNS:</strong><br>• <strong>Inversi warna:</strong> kosong ↔ penuh.<br>• <strong>Tukar posisi/ukuran (Inside ↔ Outside):</strong> bentuk kecil di dalam membesar ke luar, bentuk luar mengecil ke dalam.<br>• <strong>Rotasi / Pencerminan (Flip):</strong> 90°/180° atau cermin kiri↔kanan.<br>• <strong>Tambah / Kurang 1 sisi poligon:</strong> segitiga → persegi, maka segilima → segienam.<br>• <strong>Penggandaan / Pembagian:</strong> 1 bentuk → 2 bentuk sejajar.'
      ],
      traps: [
        '<strong>Mengubah sifat yang tidak berubah di A → B:</strong> Jika warna tetap sama di A → B, maka warna di C → D juga harus tetap sama!'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Carilah gambar pengganti tanda tanya (?) yang memiliki hubungan analogis sama:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'square', size: 32, fill: 'none' }, { shape: 'circle', size: 13, fill: 'solid' }] },
          b: { items: [{ shape: 'circle', size: 32, fill: 'none' }, { shape: 'square', size: 13, fill: 'solid' }] },
          c: { items: [{ shape: 'triangle', size: 34, fill: 'none' }, { shape: 'diamond', size: 12, fill: 'solid' }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'diamond', size: 34, fill: 'none' }, { shape: 'triangle', size: 13, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'diamond', size: 34, fill: 'solid' }, { shape: 'triangle', size: 13, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 34, fill: 'solid' }, { shape: 'diamond', size: 12, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'square', size: 32, fill: 'none' }, { shape: 'triangle', size: 13, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'circle', size: 32, fill: 'none' }, { shape: 'diamond', size: 12, fill: 'solid' }] }
        ],
        answer: 0,
        explanation: 'Aturan A → B: bentuk luar dan bentuk dalam bertukar posisi (luar tetap kosong, dalam tetap hitam penuh). Maka segitiga-luar + belah ketupat-dalam → belah ketupat-luar kosong + segitiga-dalam hitam (opsi A).',
        whyWrong: 'Opsi B keliru ikut membalik warna luar-dalam.'
      },
      {
        level: 'Standar',
        prompt: 'Tentukan pasangan gambar yang tepat untuk melengkapi analogi berikut:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'triangle', size: 28, fill: 'none' }] },
          b: { items: [{ shape: 'square', size: 25, fill: 'solid' }] },
          c: { items: [{ shape: 'pentagon', size: 28, fill: 'none' }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'hexagon', size: 28, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'square', size: 25, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'hexagon', size: 28, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'star', size: 28, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'pentagon', size: 28, fill: 'solid' }] }
        ],
        answer: 2,
        explanation: 'Aturan A → B: jumlah sisi +1 (3 → 4) dan warna berubah kosong → penuh. Terapkan pada C (segilima kosong): sisi +1 → segienam (6) penuh (opsi C).',
        whyWrong: 'Opsi A lupa mengisi warna; opsi E lupa menambah sisi.'
      }
    ],
    drills: [
      {
        id: 'tiu-fana-1',
        prompt: 'Tentukan gambar pengganti (?) yang tepat:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'arrow', rot: 0, size: 28 }] },
          b: { items: [{ shape: 'arrow', rot: 180, size: 28 }] },
          c: { items: [{ shape: 'arrow', rot: 90, size: 28 }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'arrow', rot: 0, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 180, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 270, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 45, size: 28 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 90, size: 28 }] }
        ],
        answer: 2,
        explanation: 'Aturan A → B: berbalik arah 180° (Atas → Bawah). Terapkan ke C (Kanan, 90°) → Kiri (270°), yaitu opsi C.',
        whyWrong: 'Rotasi 180° dari kanan selalu mengarah ke kiri.'
      },
      {
        id: 'tiu-fana-2',
        prompt: 'Tentukan gambar pengganti (?) sesuai pola inversi kuadran berikut:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 0] }] },
          b: { items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 0, 1] }] },
          c: { items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] }
        ],
        answer: 0,
        explanation: 'Aturan A → B: inversi total (hitam jadi putih, putih jadi hitam). Maka 2 kotak atas hitam → 2 kotak bawah hitam (opsi A).',
        whyWrong: 'Opsi B & C hanya memutar 90°, bukan inversi warna.'
      },
      {
        id: 'tiu-fana-3',
        prompt: 'Tentukan gambar yang sesuai dengan transformasi A → B berikut:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'plus', size: 28 }] },
          b: { items: [{ shape: 'cross', size: 28 }] },
          c: { items: [{ shape: 'square', size: 24 }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'circle', size: 24 }] },
          { type: 'tile', items: [{ shape: 'diamond', size: 28 }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 28 }] },
          { type: 'tile', items: [{ shape: 'square', size: 24, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'hexagon', size: 26 }] }
        ],
        answer: 1,
        explanation: 'Tanda tambah (+) diputar 45° menjadi silang (×). Persegi diputar 45° menjadi belah ketupat/diamond (opsi B).',
        whyWrong: 'Tidak ada perubahan warna atau jumlah sisi — murni rotasi 45°.'
      },
      {
        id: 'tiu-fana-4',
        prompt: 'Amati perubahan jumlah elemen pada analogi berikut:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'dotsRow', count: 2 }] },
          b: { items: [{ shape: 'dotsRow', count: 4 }] },
          c: { items: [{ shape: 'dotsRow', count: 3 }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'dotsRow', count: 4 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 5 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 6 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 2 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 1 }] }
        ],
        answer: 2,
        explanation: 'Aturan A → B: jumlah titik dikali 2 (2 → 4). Terapkan pada C (3 titik): 3 × 2 = 6 titik (opsi C).',
        whyWrong: 'Perhatikan pola proporsional ×2 (6 titik). Jika ragu antara +2 (5) vs ×2 (6), pola analogi standar mengutamakan operasi skala/penggandaan simetris (2→4, 3→6).'
      },
      {
        id: 'tiu-fana-5',
        prompt: 'Tentukan hasil transformasi gambar C yang sepadan dengan A → B:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'halfCircle', size: 28, rot: 0 }] },
          b: { items: [{ shape: 'halfCircle', size: 28, rot: 90 }] },
          c: { items: [{ shape: 'Lshape', size: 24, rot: 0 }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'Lshape', size: 24, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 24, rot: 180 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 24, rot: 270 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 24, rot: 0 }] },
          { type: 'tile', items: [{ shape: 'Lshape', size: 24, rot: 45 }] }
        ],
        answer: 0,
        explanation: 'Setengah lingkaran berputar 90° searah jarum jam (Atas → Kanan). Maka huruf L diputar 90° searah jarum jam menghasilkan opsi A.',
        whyWrong: 'Opsi C adalah putaran 90° berlawanan jarum jam (270°).'
      },
      {
        id: 'tiu-fana-6',
        prompt: 'Tentukan gambar pengganti (?) berdasarkan pola penambahan lingkaran pembungkus:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'star', size: 22, fill: 'solid' }] },
          b: { items: [{ shape: 'circle', size: 36, fill: 'none' }, { shape: 'star', size: 20, fill: 'none' }] },
          c: { items: [{ shape: 'triangle', size: 22, fill: 'solid' }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'circle', size: 36, fill: 'none' }, { shape: 'triangle', size: 20, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'square', size: 32, fill: 'none' }, { shape: 'triangle', size: 18, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'circle', size: 36, fill: 'none' }, { shape: 'triangle', size: 20, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'circle', size: 36, fill: 'solid' }, { shape: 'triangle', size: 20, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 32, fill: 'none' }] }
        ],
        answer: 2,
        explanation: 'Aturan A → B: bentuk isi berubah dari penuh → kosong, lalu dibungkus lingkaran kosong. Maka segitiga penuh → segitiga kosong di dalam lingkaran kosong (opsi C).',
        whyWrong: 'Opsi A lupa mengosongkan segitiga; opsi B membungkus dengan persegi bukan lingkaran.'
      },
      {
        id: 'tiu-fana-7',
        prompt: 'Perhatikan pola garis berikut dan pilih pasangan C yang tepat:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'bars', count: 2, size: 26, rot: 0 }] },
          b: { items: [{ shape: 'bars', count: 3, size: 26, rot: 90 }] },
          c: { items: [{ shape: 'bars', count: 3, size: 26, rot: 0 }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'bars', count: 4, size: 26, rot: 0 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 4, size: 26, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 3, size: 26, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 2, size: 26, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 5, size: 26, rot: 90 }] }
        ],
        answer: 1,
        explanation: 'Aturan A → B: jumlah garis +1 dan diputar 90° (vertikal → horizontal). Dari 3 garis vertikal → 4 garis horizontal (opsi B).',
        whyWrong: 'Opsi A tidak memutar 90°; opsi C tidak menambah garis.'
      },
      {
        id: 'tiu-fana-8',
        prompt: 'Carilah gambar D yang memiliki hubungan pencerminan vertikal sama dengan A → B:',
        figural: {
          type: 'analogy',
          a: { items: [{ shape: 'grid3', style: 'dot', cells: [0, 1] }] },
          b: { items: [{ shape: 'grid3', style: 'dot', cells: [6, 7] }] },
          c: { items: [{ shape: 'grid3', style: 'dot', cells: [2, 5] }] }
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [0, 3] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [5, 8] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [6, 7] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [3, 6] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [0, 2] }] }
        ],
        answer: 1,
        explanation: 'Aturan A → B: cermin atas ↔ bawah (baris atas pindah ke baris bawah, kolom tetap). Di C titik berada di kanan-atas (2) & kanan-tengah (5); dicerminkan atas-bawah menjadi kanan-bawah (8) & kanan-tengah (5) → opsi B.',
        whyWrong: 'Opsi A adalah pencerminan kiri-kanan, bukan atas-bawah.'
      }
    ]
  },
  {
    id: 'tiu-figural-matriks',
    subtes: 'TIU',
    group: 'Figural',
    title: 'Figural: Penalaran Matriks 3×3',
    shortDesc: '3 pola kunci matriks 3×3: distribusi 3 bentuk (Sudoku), penjumlahan/gabung (OR/XOR), dan rotasi progresif.',
    readMin: 2,
    keywords: ['matriks', '3x3', 'figural matriks', 'distribusi', 'gabung', 'xor', 'baris kolom'],
    concept: {
      points: [
        '<strong>Cara Membaca Matriks 3×3:</strong> Cek pola <strong>per baris (kiri → kanan)</strong> terlebih dahulu. Jika baris 1 dan baris 2 menggunakan aturan yang identik, terapkan langsung ke baris 3! (Bisa juga diverifikasi lewat kolom atas → bawah).',
        '<strong>3 Pola Utama Matriks 3×3 di SKD:</strong><br>1. <strong>Distribusi (Aturan Sudoku):</strong> Setiap baris & kolom wajib memuat 3 bentuk/warna/arah yang lengkap (masing-masing muncul 1×). Cari yang belum ada di baris 3!<br>2. <strong>Gabungan / Penjumlahan (Kolom 1 + Kolom 2 = Kolom 3):</strong> Elemen di kotak 1 digabung dengan kotak 2 membentuk kotak 3 (atau yang tumpang tindih saling menghapus / XOR).<br>3. <strong>Rotasi / Progresi Beruntun:</strong> Setiap geser ke kanan, bentuk berputar +90° atau jumlah elemen bertambah +1.'
      ],
      table: {
        title: 'Deteksi Cepat Jenis Matriks 3×3',
        headers: ['Ciri Baris 1 & 2', 'Jenis Pola', 'Aksi Cepat'],
        rows: [
          ['3 bentuk sama muncul di tiap baris, hanya urutannya beda', 'Distribusi (Sudoku)', 'Cek mana dari 3 bentuk & 3 warna yang belum muncul di baris 3.'],
          ['Kotak kanan tampak gabungan kotak kiri & tengah', 'Penjumlahan / Overlay', 'Gabungkan semua elemen kotak (3,1) dan (3,2).'],
          ['Arah/jumlah berubah teratur kiri → tengah → kanan', 'Progresi / Rotasi', 'Lanjutkan langkah terakhir pada baris 3.']
        ]
      },
      traps: [
        '<strong>Cek 2 Atribut Sekaligus (Bentuk + Warna):</strong> Pada matriks distribusi HOTS, sering kali bentuknya mengikuti Sudoku DAN warnanya juga mengikuti Sudoku — pastikan keduanya cocok!'
      ]
    },
    examples: [
      {
        level: 'Standar',
        prompt: 'Tentukan gambar yang tepat untuk mengisi sel (?) pada matriks 3×3 berikut:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'circle', size: 24, fill: 'none' }] },
            { items: [{ shape: 'square', size: 22, fill: 'solid' }] },
            { items: [{ shape: 'triangle', size: 26, fill: 'accent' }] },

            { items: [{ shape: 'square', size: 22, fill: 'accent' }] },
            { items: [{ shape: 'triangle', size: 26, fill: 'none' }] },
            { items: [{ shape: 'circle', size: 24, fill: 'solid' }] },

            { items: [{ shape: 'triangle', size: 26, fill: 'solid' }] },
            { items: [{ shape: 'circle', size: 24, fill: 'accent' }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'square', size: 22, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'square', size: 22, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'square', size: 22, fill: 'accent' }] },
          { type: 'tile', items: [{ shape: 'circle', size: 24, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 26, fill: 'none' }] }
        ],
        answer: 0,
        explanation: 'Aturan distribusi (Sudoku) untuk BENTUK dan WARNA:\n• Baris 3 sudah punya Segitiga dan Lingkaran → kurang PERSEGI.\n• Baris 3 sudah punya warna Gelap dan Oranye → kurang KOSONG.\nJadi jawabannya Persegi kosong (opsi A).',
        whyWrong: 'Opsi B & C warnanya sudah terpakai di baris 3.'
      },
      {
        level: 'HOTS',
        prompt: 'Amati pola gabungan (Kolom 1 + Kolom 2 = Kolom 3) pada matriks berikut:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] },

            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 0, 1] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 1] }] },

            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 0] }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 0, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 1, 0] }] }
        ],
        answer: 1,
        explanation: 'Kotak kolom 3 adalah gabungan (OR) kotak hitam kolom 1 dan kolom 2. Baris 3: Kiri-Atas + Kanan-Bawah = diagonal Kiri-Atas & Kanan-Bawah (opsi B).',
        whyWrong: 'Opsi D menggabung Kiri-Atas dengan Kiri-Bawah (salah posisi kolom 2).'
      }
    ],
    drills: [
      {
        id: 'tiu-fmat-1',
        prompt: 'Lengkapi sel (?) pada matriks penjumlahan titik berikut:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'dotsRow', count: 1 }] },
            { items: [{ shape: 'dotsRow', count: 2 }] },
            { items: [{ shape: 'dotsRow', count: 3 }] },

            { items: [{ shape: 'dotsRow', count: 2 }] },
            { items: [{ shape: 'dotsRow', count: 3 }] },
            { items: [{ shape: 'dotsRow', count: 5 }] },

            { items: [{ shape: 'dotsRow', count: 2 }] },
            { items: [{ shape: 'dotsRow', count: 4 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'dotsRow', count: 3 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 4 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 5 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 6 }] },
          { type: 'tile', items: [{ shape: 'dotsRow', count: 2 }] }
        ],
        answer: 3,
        explanation: 'Jumlah titik Kolom 1 + Kolom 2 = Kolom 3:\n• Baris 1: 1 + 2 = 3\n• Baris 2: 2 + 3 = 5\n• Baris 3: 2 + 4 = 6 titik (opsi D).',
        whyWrong: 'Cukup jumlahkan titik pada baris 3: 2 + 4 = 6.'
      },
      {
        id: 'tiu-fmat-2',
        prompt: 'Temukan arah panah yang tepat untuk mengisi (?) pada matriks berikut:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'arrow', rot: 0, size: 26 }] },
            { items: [{ shape: 'arrow', rot: 90, size: 26 }] },
            { items: [{ shape: 'arrow', rot: 180, size: 26 }] },

            { items: [{ shape: 'arrow', rot: 90, size: 26 }] },
            { items: [{ shape: 'arrow', rot: 180, size: 26 }] },
            { items: [{ shape: 'arrow', rot: 270, size: 26 }] },

            { items: [{ shape: 'arrow', rot: 180, size: 26 }] },
            { items: [{ shape: 'arrow', rot: 270, size: 26 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'arrow', rot: 0, size: 26 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 90, size: 26 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 180, size: 26 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 270, size: 26 }] },
          { type: 'tile', items: [{ shape: 'arrow', rot: 45, size: 26 }] }
        ],
        answer: 0,
        explanation: 'Setiap geser ke kanan (dan ke bawah), panah berputar +90° searah jarum jam. Baris 3: 180° → 270° → 360°/0° (ke atas), yaitu opsi A.',
        whyWrong: 'Verifikasi dari kolom 3 juga konsisten: 180° → 270° → 0°.'
      },
      {
        id: 'tiu-fmat-3',
        prompt: 'Lengkapi matriks 3×3 distribusi bentuk berikut:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'star', size: 26, fill: 'solid' }] },
            { items: [{ shape: 'plus', size: 24 }] },
            { items: [{ shape: 'diamond', size: 26, fill: 'none' }] },

            { items: [{ shape: 'plus', size: 24 }] },
            { items: [{ shape: 'diamond', size: 26, fill: 'none' }] },
            { items: [{ shape: 'star', size: 26, fill: 'solid' }] },

            { items: [{ shape: 'diamond', size: 26, fill: 'none' }] },
            { items: [{ shape: 'star', size: 26, fill: 'solid' }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'star', size: 26, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'diamond', size: 26, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'plus', size: 24 }] },
          { type: 'tile', items: [{ shape: 'cross', size: 24 }] },
          { type: 'tile', items: [{ shape: 'circle', size: 24, fill: 'none' }] }
        ],
        answer: 2,
        explanation: 'Setiap baris dan kolom memuat tepat satu Bintang, satu Plus (+), dan satu Belah Ketupat. Baris 3 sudah punya Belah Ketupat & Bintang → kurang Plus (+) di opsi C.',
        whyWrong: 'Opsi D adalah silang (×), bukan plus (+).'
      },
      {
        id: 'tiu-fmat-4',
        prompt: 'Amati pola garis di tiap baris lalu pilih gambar pengganti (?):',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'bars', count: 1, size: 24, rot: 0 }] },
            { items: [{ shape: 'bars', count: 2, size: 24, rot: 0 }] },
            { items: [{ shape: 'bars', count: 3, size: 24, rot: 0 }] },

            { items: [{ shape: 'bars', count: 1, size: 24, rot: 90 }] },
            { items: [{ shape: 'bars', count: 2, size: 24, rot: 90 }] },
            { items: [{ shape: 'bars', count: 3, size: 24, rot: 90 }] },

            { items: [{ shape: 'bars', count: 1, size: 24, rot: 45 }] },
            { items: [{ shape: 'bars', count: 2, size: 24, rot: 45 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'bars', count: 3, size: 24, rot: 0 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 3, size: 24, rot: 90 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 3, size: 24, rot: 45 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 3, size: 24, rot: -45 }] },
          { type: 'tile', items: [{ shape: 'bars', count: 4, size: 24, rot: 45 }] }
        ],
        answer: 2,
        explanation: 'Setiap baris menjaga kemiringan yang sama (baris 1 vertikal, baris 2 horizontal, baris 3 miring 45° ke kanan), sementara jumlah garis 1 → 2 → 3. Jadi 3 garis miring 45° (opsi C).',
        whyWrong: 'Opsi D miring ke arah berlawanan (−45°).'
      },
      {
        id: 'tiu-fmat-5',
        prompt: 'Perhatikan matriks kombinasi bentuk luar dan bentuk dalam berikut:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'circle', size: 32, fill: 'none' }, { shape: 'dot', fill: 'solid' }] },
            { items: [{ shape: 'square', size: 28, fill: 'none' }, { shape: 'dot', fill: 'solid' }] },
            { items: [{ shape: 'triangle', size: 32, fill: 'none' }, { shape: 'dot', fill: 'solid' }] },

            { items: [{ shape: 'circle', size: 32, fill: 'none' }, { shape: 'plus', size: 12 }] },
            { items: [{ shape: 'square', size: 28, fill: 'none' }, { shape: 'plus', size: 12 }] },
            { items: [{ shape: 'triangle', size: 32, fill: 'none' }, { shape: 'plus', size: 12 }] },

            { items: [{ shape: 'circle', size: 32, fill: 'none' }, { shape: 'cross', size: 11 }] },
            { items: [{ shape: 'square', size: 28, fill: 'none' }, { shape: 'cross', size: 11 }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'triangle', size: 32, fill: 'none' }, { shape: 'dot', fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 32, fill: 'none' }, { shape: 'plus', size: 12 }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 32, fill: 'none' }, { shape: 'cross', size: 11 }] },
          { type: 'tile', items: [{ shape: 'square', size: 28, fill: 'none' }, { shape: 'cross', size: 11 }] },
          { type: 'tile', items: [{ shape: 'circle', size: 32, fill: 'none' }, { shape: 'cross', size: 11 }] }
        ],
        answer: 2,
        explanation: 'Kolom menentukan bentuk LUAR (Kolom 3 = Segitiga). Baris menentukan isi DALAM (Baris 3 = tanda silang ×). Gabungannya: Segitiga dengan isi × (opsi C).',
        whyWrong: 'Opsi A & B salah isi dalam; opsi D & E salah bentuk luar.'
      },
      {
        id: 'tiu-fmat-6',
        prompt: 'Amati pola gabungan titik pada grid 3×3 (Kolom 1 + Kolom 2 = Kolom 3):',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'grid3', style: 'dot', cells: [0] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [2] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [0, 2] }] },

            { items: [{ shape: 'grid3', style: 'dot', cells: [3, 4] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [5] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [3, 4, 5] }] },

            { items: [{ shape: 'grid3', style: 'dot', cells: [6] }] },
            { items: [{ shape: 'grid3', style: 'dot', cells: [4, 8] }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [6, 8] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [4, 6, 8] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [6, 7, 8] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [0, 4, 8] }] },
          { type: 'tile', items: [{ shape: 'grid3', style: 'dot', cells: [2, 4, 6] }] }
        ],
        answer: 1,
        explanation: 'Gabungkan seluruh titik Kolom 1 (sel 6 = kiri bawah) dan Kolom 2 (sel 4 tengah + sel 8 kanan bawah) → menghasilkan titik di sel 4, 6, 8 (opsi B).',
        whyWrong: 'Opsi C meletakkan titik di bawah-tengah (7), padahal di kolom 2 titiknya di tengah (4).'
      },
      {
        id: 'tiu-fmat-7',
        prompt: 'Temukan gambar (?) yang melengkapi pola penambahan sisi di tiap baris dan kolom:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'triangle', size: 26, fill: 'none' }] },
            { items: [{ shape: 'square', size: 23, fill: 'none' }] },
            { items: [{ shape: 'pentagon', size: 26, fill: 'none' }] },

            { items: [{ shape: 'triangle', size: 26, fill: 'solid' }] },
            { items: [{ shape: 'square', size: 23, fill: 'solid' }] },
            { items: [{ shape: 'pentagon', size: 26, fill: 'solid' }] },

            { items: [{ shape: 'square', size: 23, fill: 'accent' }] },
            { items: [{ shape: 'pentagon', size: 26, fill: 'accent' }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'hexagon', size: 26, fill: 'none' }] },
          { type: 'tile', items: [{ shape: 'hexagon', size: 26, fill: 'solid' }] },
          { type: 'tile', items: [{ shape: 'hexagon', size: 26, fill: 'accent' }] },
          { type: 'tile', items: [{ shape: 'pentagon', size: 26, fill: 'accent' }] },
          { type: 'tile', items: [{ shape: 'triangle', size: 26, fill: 'accent' }] }
        ],
        answer: 2,
        explanation: 'Tiap baris mempertahankan warna sama (Baris 3 = oranye/aksen), sementara jumlah sisi bertambah +1 ke kanan: 4 (persegi) → 5 (segilima) → 6 (segienam) berwarna aksen (opsi C).',
        whyWrong: 'Opsi A & B segienam tetapi salah warna baris.'
      },
      {
        id: 'tiu-fmat-8',
        prompt: 'Perhatikan pola XOR (elemen yang SAMA saling menghapus, yang BERBEDA tetap ada) antara Kolom 1 dan Kolom 2:',
        figural: {
          type: 'matrix',
          cells: [
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 0, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 1, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 0] }] },

            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 1] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [0, 0, 1, 1] }] },

            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 1, 0] }] },
            { items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 1] }] }
          ]
        },
        options: ['A', 'B', 'C', 'D', 'E'],
        optionSvgs: [
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 0, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 1, 1, 1] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [0, 1, 1, 0] }] },
          { type: 'tile', items: [{ shape: 'quadSquare', size: 30, quads: [1, 0, 0, 1] }] }
        ],
        answer: 1,
        explanation: 'Aturan XOR per kuadran di Baris 3:\n• Kiri-Atas: 1 & 1 (sama → hapus = 0)\n• Kanan-Atas: 1 & 0 (beda → tetap = 1)\n• Kanan-Bawah: 1 & 1 (sama → hapus = 0)\n• Kiri-Bawah: 0 & 1 (beda → tetap = 1)\nHasil: Kanan-Atas & Kiri-Bawah (opsi B).',
        whyWrong: 'Opsi A adalah irisan (AND), bukan XOR; opsi C adalah gabungan (OR).'
      }
    ]
  }
]);

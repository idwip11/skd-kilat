/* ============================================================
   SKD Kilat — Consumer EdTech App Router & Views
   Clean home icon grid, inline search, 3-tab lessons,
   wrong-answer review & 1-page cheat-sheet.
   ============================================================ */

(function () {
  'use strict';

  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  var SUBTES_SHORT = {
    TWK: 'TWK · 8 Bab · PG 65',
    TIU: 'TIU · 11 Bab · PG 80',
    TKP: 'TKP · 6 Bab · PG 166'
  };

  var activeHomeSubtes = 'TWK'; // 'TWK' | 'TIU' | 'TKP'
  var activeCheatSubtes = 'TIU'; // 'TWK' | 'TIU' | 'TKP'
  var hideExampleKey = false;
  var exampleGuesses = {};
  var drillState = {};
  var reviewIdx = 0;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shortLabel(title) {
    return title
      .replace('Penalaran Induktif & Analogi', 'Induktif & Analogi')
      .replace('Penalaran Analitis', 'Analitis')
      .replace('Perbandingan Kuantitatif', 'Perbandingan')
      .replace('Soal Cerita Tabel & Data', 'Cerita Tabel')
      .replace('Figural: Serial (Deret Gambar)', 'Figural Serial')
      .replace('Figural: Analogi Gambar', 'Figural Analogi')
      .replace('Figural: Penalaran Matriks 3×3', 'Figural Matriks')
      .replace('Adaptasi Perkembangan TIK', 'Adaptasi TIK')
      .replace('Silogisme (Deduktif)', 'Silogisme');
  }

  function getTopicById(id) {
    var list = window.CPNS.topics;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return { topic: list[i], index: i };
    }
    return null;
  }

  function getAllWrongItems() {
    var out = [];
    var topics = window.CPNS.topics;
    for (var i = 0; i < topics.length; i++) {
      var t = topics[i];
      for (var j = 0; j < t.drills.length; j++) {
        var q = t.drills[j];
        var rec = window.CPNS.Store.getDrillAnswer(q.id);
        if (rec && !rec.mastered) {
          out.push({ topic: t, q: q, rec: rec });
        }
      }
    }
    return out;
  }

  function parseRoute() {
    var hash = window.location.hash || '#/';
    var clean = hash.replace(/^#\/?/, '');
    if (!clean) return { view: 'home' };
    if (clean === 'tryout') return { view: 'tryout' };
    if (clean === 'review') return { view: 'review' };
    if (clean === 'cheatsheet') return { view: 'cheatsheet' };
    var parts = clean.split('/');
    if (parts[0] === 'topic' && parts[1]) {
      var tab = parts[2] || 'konsep';
      if (tab !== 'konsep' && tab !== 'contoh' && tab !== 'latihan') tab = 'konsep';
      return { view: 'topic', topicId: parts[1], tab: tab };
    }
    return { view: 'home' };
  }

  function navigate(hash) {
    if (window.CPNS.Tryout.isExamActive() && hash !== '#/tryout') {
      if (!window.confirm('Tryout sedang berlangsung. Keluar dari tryout sekarang?')) {
        return;
      }
      window.CPNS.Tryout.clearTimer();
    }
    window.location.hash = hash;
  }

  /* ---------------- Theme Icons ---------------- */
  function sunIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></svg>';
  }

  function moonIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function syncThemeUI() {
    var theme = window.CPNS.Store.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    var ico = theme === 'dark' ? sunIcon() : moonIcon();
    var deskBtn = document.getElementById('btnDesktopTheme');
    if (deskBtn) deskBtn.innerHTML = ico;
    var heroBtn = document.getElementById('btnHeroTheme');
    if (heroBtn) heroBtn.innerHTML = ico;
  }

  function toggleTheme() {
    var next = window.CPNS.Store.getTheme() === 'dark' ? 'light' : 'dark';
    window.CPNS.Store.setTheme(next);
    syncThemeUI();
  }

  function syncNavActive(route) {
    var activeKey = route.view === 'topic' ? 'home' : route.view;
    var map = {
      home: ['tnavHome', 'bnavHome'],
      tryout: ['tnavTryout', 'bnavTryout'],
      review: ['tnavReview', 'bnavReview'],
      cheatsheet: ['tnavCheat', 'bnavCheat']
    };
    Object.keys(map).forEach(function (k) {
      map[k].forEach(function (elId) {
        var el = document.getElementById(elId);
        if (el) el.classList.toggle('active', k === activeKey);
      });
    });
  }

  /* ---------------- Home View (Ruangguru-Inspired Clean Layout) ---------------- */
  function renderHome(container) {
    var overall = window.CPNS.Store.getOverallStats();
    var wrongCount = getAllWrongItems().length;
    var masterPct = overall.total ? Math.round((overall.mastered / overall.total) * 100) : 0;
    var filledSegs = masterPct === 0 ? 0 : Math.max(1, Math.min(5, Math.ceil(masterPct / 20)));
    var paceLabel = masterPct >= 80 ? 'Siap Ujian' : (masterPct >= 40 ? 'On Track' : (overall.answered > 0 ? 'Lanjut Gas' : 'Mulai Gas'));

    var segsHtml = '';
    for (var s = 0; s < 5; s++) {
      segsHtml += '<span class="pace-seg' + (s < filledSegs ? ' filled' : '') + '"></span>';
    }

    // Topics in currently selected subtes tab
    var subTopics = window.CPNS.topics.filter(function (t) { return t.subtes === activeHomeSubtes; });
    var gridTiles = subTopics.map(function (t) {
      var st = window.CPNS.Store.getTopicStats(t);
      var statusBadge = '';
      if (st.mastered === st.total && st.total > 0) {
        statusBadge = '<span class="tile-done-dot" title="Tuntas">✓</span>';
      } else if (st.answered > 0) {
        statusBadge = '<span class="tile-prog-dot">' + st.mastered + '/' + st.total + '</span>';
      }
      return '<button type="button" class="icon-tile" data-open-topic="' + t.id + '">' +
        '<span class="icon-art">' + window.CPNS.getTopicIcon(t.id) + statusBadge + '</span>' +
        '<span class="icon-tile-label">' + escapeHtml(shortLabel(t.title)) + '</span>' +
      '</button>';
    }).join('');

    // Keep clean symmetrical 4-column grids on TIU (11 + 1 = 12) and TKP (6 + 2 = 8)
    if (activeHomeSubtes === 'TIU') {
      gridTiles += '<button type="button" class="icon-tile" data-quick-sub-to="tiu">' +
        '<span class="icon-art">' + window.CPNS.getTopicIcon('util-tryout-sub') + '</span>' +
        '<span class="icon-tile-label">Tryout TIU</span>' +
      '</button>';
    } else if (activeHomeSubtes === 'TKP') {
      gridTiles += '<button type="button" class="icon-tile" data-quick-sub-to="tkp">' +
        '<span class="icon-art">' + window.CPNS.getTopicIcon('util-tryout-sub') + '</span>' +
        '<span class="icon-tile-label">Tryout TKP</span>' +
      '</button>';
      gridTiles += '<button type="button" class="icon-tile" data-go-cheat="TKP">' +
        '<span class="icon-art">' + window.CPNS.getTopicIcon('util-all') + '</span>' +
        '<span class="icon-tile-label">Kunci Skor 5</span>' +
      '</button>';
    }

    // 4 Recommended / Resume Focus Cards (horizontal swipe on mobile)
    var started = window.CPNS.topics.filter(function (t) {
      var st = window.CPNS.Store.getTopicStats(t);
      return st.answered > 0 && st.mastered < st.total;
    });
    var defaults = ['tiu-berhitung', 'twk-uud1945', 'tiu-silogisme', 'tkp-pelayanan'];
    var focusList = started.slice(0, 4);
    defaults.forEach(function (id) {
      if (focusList.length >= 4) return;
      if (focusList.some(function (x) { return x.id === id; })) return;
      var found = getTopicById(id);
      if (found) focusList.push(found.topic);
    });

    var focusHtml = focusList.map(function (t) {
      var st = window.CPNS.Store.getTopicStats(t);
      return '<button type="button" class="focus-card" data-open-topic="' + t.id + '">' +
        '<div class="focus-thumb thumb-' + t.subtes + '">' +
          '<span class="badge badge-' + t.subtes + '">' + t.subtes + '</span>' +
          window.CPNS.getTopicIcon(t.id) +
        '</div>' +
        '<div class="focus-body">' +
          '<div class="focus-title">' + escapeHtml(shortLabel(t.title)) + '</div>' +
          '<div class="focus-meta">~' + t.readMin + ' mnt · ' + (st.answered > 0 ? st.mastered + '/' + st.total + ' tuntas' : t.drills.length + ' latihan') + '</div>' +
        '</div>' +
      '</button>';
    }).join('');

    var themeIcon = window.CPNS.Store.getTheme() === 'dark' ? sunIcon() : moonIcon();

    container.innerHTML =
      '<section class="home-hero-wrap">' +
        '<div class="home-hero-inner">' +
          '<div class="hero-top-row">' +
            '<div class="hero-user">' +
              '<span class="hero-avatar">SK</span>' +
              '<div>' +
                '<h1 class="hero-title">SKD Kilat <span class="hero-chip">CPNS</span></h1>' +
                '<p class="hero-sub">' + overall.mastered + '/' + overall.total + ' soal tuntas · ' + SUBTES_SHORT[activeHomeSubtes] + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="hero-right-controls">' +
              '<div class="pace-pill" title="Progres ketuntasan latihan">' +
                '<div class="pace-pill-top"><span>' + paceLabel + '</span><span class="mono">' + masterPct + '%</span></div>' +
                '<div class="pace-segments">' + segsHtml + '</div>' +
              '</div>' +
              '<button type="button" class="hero-theme-btn" id="btnHeroTheme" aria-label="Ganti tema">' + themeIcon + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="floating-search-area">' +
        '<div class="search-pill-box">' +
          '<div class="search-pill">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
            '<input type="text" id="homeSearchInput" placeholder="Cari materi, rumus, atau pasal..." autocomplete="off">' +
            '<button type="button" class="search-clear-btn" id="btnHomeSearchClear" hidden aria-label="Hapus pencarian">×</button>' +
          '</div>' +
          '<div class="search-dropdown" id="homeSearchDropdown" hidden></div>' +
        '</div>' +
      '</div>' +

      '<div class="container">' +
        '<section class="sheet-card">' +
          '<div class="sheet-head">' +
            '<div>' +
              '<div class="sheet-kicker">skdkilat · langsung inti</div>' +
              '<h2 class="sheet-title">Pilih Materi SKD</h2>' +
            '</div>' +
            '<div class="subtes-switcher" role="tablist" aria-label="Pilih subtes">' +
              ['TWK', 'TIU', 'TKP'].map(function (sub) {
                return '<button type="button" class="switch-pill' + (activeHomeSubtes === sub ? ' active' : '') + '" data-sub-tab="' + sub + '">' + sub + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="icon-grid">' + gridTiles + '</div>' +

          '<div class="quick-grid">' +
            '<button type="button" class="quick-tile" id="qTileMini">' +
              '<span class="quick-ico q-teal"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>' +
              '<div><div class="quick-title">Mini Tryout</div><div class="quick-sub">22 soal · 20 mnt</div></div>' +
            '</button>' +
            '<button type="button" class="quick-tile" id="qTileFull">' +
              '<span class="quick-ico q-indigo"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg></span>' +
              '<div><div class="quick-title">Simulasi SKD</div><div class="quick-sub">110 soal · 100 mnt</div></div>' +
            '</button>' +
            '<button type="button" class="quick-tile" id="qTileWrong">' +
              '<span class="quick-ico q-coral"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><polyline points="21 3 21 9 15 9"/></svg></span>' +
              '<div><div class="quick-title">Soal Salah</div><div class="quick-sub">Ulangi yang keliru</div></div>' +
              (wrongCount > 0 ? '<span class="quick-count">' + wrongCount + '</span>' : '') +
            '</button>' +
            '<button type="button" class="quick-tile" id="qTileCheat">' +
              '<span class="quick-ico q-amber"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>' +
              '<div><div class="quick-title">Ringkasan Cepat</div><div class="quick-sub">Rumus, pasal &amp; TKP</div></div>' +
            '</button>' +
          '</div>' +
        '</section>' +

        '<section style="margin-bottom: 12px;">' +
          '<div class="strip-head">' +
            '<h2>' + (started.length ? 'Lanjutkan Belajar' : 'Bab Wajib Kuasai') + '</h2>' +
            '<button type="button" class="strip-link" id="btnStripCheat">Lihat Ringkasan →</button>' +
          '</div>' +
          '<div class="focus-strip">' + focusHtml + '</div>' +
        '</section>' +
      '</div>';

    // Theme toggle in mobile hero
    var heroThemeBtn = document.getElementById('btnHeroTheme');
    if (heroThemeBtn) heroThemeBtn.addEventListener('click', toggleTheme);

    // Subtes switcher
    var subTabs = container.querySelectorAll('[data-sub-tab]');
    for (var i = 0; i < subTabs.length; i++) {
      subTabs[i].addEventListener('click', function () {
        activeHomeSubtes = this.getAttribute('data-sub-tab');
        render();
      });
    }

    // Topic icons & focus cards
    var topicBtns = container.querySelectorAll('[data-open-topic]');
    for (var tIdx = 0; tIdx < topicBtns.length; tIdx++) {
      topicBtns[tIdx].addEventListener('click', function () {
        navigate('#/topic/' + this.getAttribute('data-open-topic') + '/konsep');
      });
    }

    var quickSubTO = container.querySelectorAll('[data-quick-sub-to]');
    for (var qst = 0; qst < quickSubTO.length; qst++) {
      quickSubTO[qst].addEventListener('click', function () {
        var mode = this.getAttribute('data-quick-sub-to');
        window.location.hash = '#/tryout';
        window.CPNS.Tryout.startSession(mode);
      });
    }

    var goCheatBtns = container.querySelectorAll('[data-go-cheat]');
    for (var gc = 0; gc < goCheatBtns.length; gc++) {
      goCheatBtns[gc].addEventListener('click', function () {
        activeCheatSubtes = this.getAttribute('data-go-cheat');
        navigate('#/cheatsheet');
      });
    }

    // 2x2 Quick Action Tiles
    document.getElementById('qTileMini').addEventListener('click', function () {
      window.location.hash = '#/tryout';
      window.CPNS.Tryout.startSession('mini');
    });
    document.getElementById('qTileFull').addEventListener('click', function () {
      navigate('#/tryout');
    });
    document.getElementById('qTileWrong').addEventListener('click', function () {
      navigate('#/review');
    });
    document.getElementById('qTileCheat').addEventListener('click', function () {
      navigate('#/cheatsheet');
    });
    document.getElementById('btnStripCheat').addEventListener('click', function () {
      navigate('#/cheatsheet');
    });

    // Inline Floating Pill Live Search
    var input = document.getElementById('homeSearchInput');
    var clearBtn = document.getElementById('btnHomeSearchClear');
    var dropdown = document.getElementById('homeSearchDropdown');

    function updateSearch() {
      var val = input.value.trim();
      clearBtn.hidden = !val;
      if (!val) {
        dropdown.hidden = true;
        return;
      }
      var q = val.toLowerCase();
      var hits = window.CPNS.topics.filter(function (t) {
        var hay = (t.title + ' ' + t.subtes + ' ' + t.group + ' ' + t.shortDesc + ' ' + (t.keywords || []).join(' ') + ' ' + t.concept.points.join(' ')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
      dropdown.hidden = false;
      if (!hits.length) {
        dropdown.innerHTML = '<div class="empty-state" style="padding:18px;">Tidak ditemukan untuk "' + escapeHtml(val) + '".</div>';
        return;
      }
      dropdown.innerHTML = hits.slice(0, 8).map(function (t) {
        return '<button type="button" class="search-hit" data-search-go="' + t.id + '">' +
          '<span class="search-hit-icon">' + window.CPNS.getTopicIcon(t.id) + '</span>' +
          '<div style="flex:1;min-width:0;">' +
            '<div class="search-hit-title">' + escapeHtml(t.title) + '</div>' +
            '<div class="search-hit-sub">' + escapeHtml(t.shortDesc) + '</div>' +
          '</div>' +
          '<span class="badge badge-' + t.subtes + '">' + t.subtes + '</span>' +
        '</button>';
      }).join('');

      var hitBtns = dropdown.querySelectorAll('[data-search-go]');
      for (var h = 0; h < hitBtns.length; h++) {
        hitBtns[h].addEventListener('click', function () {
          navigate('#/topic/' + this.getAttribute('data-search-go') + '/konsep');
        });
      }
    }

    input.addEventListener('input', updateSearch);
    clearBtn.addEventListener('click', function () {
      input.value = '';
      updateSearch();
      input.focus();
    });
    document.addEventListener('click', function onOutside(e) {
      if (!document.getElementById('homeSearchDropdown')) {
        document.removeEventListener('click', onOutside);
        return;
      }
      if (!e.target.closest('.search-pill-box')) {
        dropdown.hidden = true;
      }
    });
  }

  /* ---------------- Lesson View (3 Crisp Floating Tabs) ---------------- */
  function renderKonsepTab(topic) {
    var c = topic.concept;
    var pointsHtml = '<div class="card">' +
      '<div class="card-title">Intisari Wajib Paham</div>' +
      '<ul class="bullet-list">' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
    '</div>';

    var formulasHtml = '';
    if (c.formulas && c.formulas.length) {
      formulasHtml = '<div class="card">' +
        '<div class="card-title">Rumus &amp; Aturan Cepat</div>' +
        '<div class="formula-grid">' + c.formulas.map(function (f) {
          return '<div class="formula-item"><div class="formula-label">' + escapeHtml(f.label) + '</div><div class="formula-expr">' + escapeHtml(f.expr) + '</div></div>';
        }).join('') + '</div>' +
      '</div>';
    }

    var tableHtml = '';
    if (c.table) {
      tableHtml = '<div class="card">' +
        '<div class="card-title">' + escapeHtml(c.table.title) + '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          c.table.headers.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          c.table.rows.map(function (r) {
            return '<tr>' + r.map(function (cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</div>';
    }

    var trapsHtml = '';
    if (c.traps && c.traps.length) {
      trapsHtml = '<div class="card trap-card">' +
        '<div class="card-title">⚠ Jebakan Umum di Soal</div>' +
        '<ul class="bullet-list">' + c.traps.map(function (tr) { return '<li>' + tr + '</li>'; }).join('') + '</ul>' +
      '</div>';
    }

    return pointsHtml + formulasHtml + tableHtml + trapsHtml +
      '<div style="display:flex;justify-content:flex-end;margin-top:8px;">' +
        '<button type="button" class="btn btn-primary" data-switch-tab="contoh">Lanjut ke Contoh Soal (' + topic.examples.length + ') →</button>' +
      '</div>';
  }

  function renderContohTab(topic) {
    var toolbar = '<div class="example-toolbar">' +
      '<span style="font-size:13px;color:var(--text-subtle);">Pembahasan tampil langsung agar hemat waktu.</span>' +
      '<label class="toggle-label"><input type="checkbox" id="chkHideExample"' + (hideExampleKey ? ' checked' : '') + '> Coba tebak dulu</label>' +
    '</div>';

    var cards = topic.examples.map(function (ex, idx) {
      var guessKey = topic.id + ':' + idx;
      var guessed = exampleGuesses[guessKey];
      var revealed = !hideExampleKey || guessed !== undefined;
      var bestIdx = topic.subtes === 'TKP' ? ex.scores.indexOf(5) : ex.answer;

      var optsHtml = '';
      if (ex.optionSvgs) {
        optsHtml = '<div class="option-grid-figural">' + ex.optionSvgs.map(function (svgSpec, oi) {
          var cls = 'option-item' + (!revealed ? ' interactive' : '');
          if (revealed) {
            if (oi === bestIdx) cls += ' correct';
            else if (guessed === oi) cls += ' wrong';
          }
          return '<button type="button" class="' + cls + '" data-ex-idx="' + idx + '" data-ex-opt="' + oi + '"' + (revealed ? ' disabled' : '') + '>' +
            '<span class="option-key">' + LETTERS[oi] + '</span>' +
            window.CPNS.renderFigural(svgSpec) +
          '</button>';
        }).join('') + '</div>';
      } else {
        optsHtml = '<div class="option-list">' + ex.options.map(function (optText, oi) {
          var cls = 'option-item' + (!revealed ? ' interactive' : '');
          if (revealed) {
            if (oi === bestIdx) cls += ' correct';
            else if (guessed === oi) cls += ' wrong';
          }
          var pill = (revealed && topic.subtes === 'TKP')
            ? '<span class="option-score-pill' + (ex.scores[oi] === 5 ? ' score-5' : (ex.scores[oi] === 4 ? ' score-4' : '')) + '">Skor ' + ex.scores[oi] + '</span>'
            : '';
          return '<button type="button" class="' + cls + '" data-ex-idx="' + idx + '" data-ex-opt="' + oi + '"' + (revealed ? ' disabled' : '') + '>' +
            '<span class="option-key">' + LETTERS[oi] + '</span>' +
            '<span>' + escapeHtml(optText) + '</span>' + pill +
          '</button>';
        }).join('') + '</div>';
      }

      var explainHtml = '';
      if (revealed) {
        var tkpBar = '';
        if (topic.subtes === 'TKP') {
          tkpBar = '<div class="tkp-scores-bar">' + ex.scores.map(function (sc, si) {
            return '<span class="tkp-chip' + (sc === 5 ? ' best' : '') + '">' + LETTERS[si] + ': ' + sc + '</span>';
          }).join('') + '</div>';
        }
        explainHtml = '<div class="explain-box explain-ok">' +
          '<div class="explain-head">' +
            (topic.subtes === 'TKP' ? 'Skor 5: Opsi ' + LETTERS[bestIdx] : 'Jawaban Benar: Opsi ' + LETTERS[bestIdx]) +
            (guessed !== undefined ? (guessed === bestIdx ? ' · Tebakan tepat!' : ' · Anda pilih ' + LETTERS[guessed]) : '') +
          '</div>' +
          '<p class="explain-body">' + escapeHtml(ex.explanation).replace(/\n/g, '<br>') + '</p>' +
          tkpBar +
          (ex.whyWrong ? '<div class="explain-why">' + escapeHtml(ex.whyWrong) + '</div>' : '') +
        '</div>';
      }

      return '<div class="card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
          '<strong>Contoh ' + (idx + 1) + '</strong>' +
          '<span class="badge ' + (ex.level === 'HOTS' ? 'badge-warn' : 'badge-neutral') + '">' + escapeHtml(ex.level || 'Standar') + '</span>' +
        '</div>' +
        '<div class="question-prompt">' + escapeHtml(ex.prompt) + '</div>' +
        (ex.tableHtml ? '<div class="table-wrap" style="margin-bottom:14px;">' + ex.tableHtml + '</div>' : '') +
        (ex.figural ? '<div class="figural-prompt-box">' + window.CPNS.renderFigural(ex.figural) + '</div>' : '') +
        optsHtml +
        explainHtml +
      '</div>';
    }).join('');

    return toolbar + cards +
      '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:8px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-secondary" data-switch-tab="konsep">← Konsep</button>' +
        '<button type="button" class="btn btn-primary" data-switch-tab="latihan">Mulai Latihan (' + topic.drills.length + ') →</button>' +
      '</div>';
  }

  function getFilteredDrills(topic, filterMode) {
    var list = [];
    for (var i = 0; i < topic.drills.length; i++) {
      var q = topic.drills[i];
      var rec = window.CPNS.Store.getDrillAnswer(q.id);
      if (filterMode === 'unanswered' && rec) continue;
      if (filterMode === 'wrong' && (!rec || rec.mastered)) continue;
      list.push({ q: q, origIdx: i, rec: rec });
    }
    return list;
  }

  function renderQuestionBody(q, subtes, rec, optAttr) {
    var bestIdx = subtes === 'TKP' ? q.scores.indexOf(5) : q.answer;
    var optsHtml = '';
    if (q.optionSvgs) {
      optsHtml = '<div class="option-grid-figural">' + q.optionSvgs.map(function (svgSpec, oi) {
        var cls = 'option-item interactive';
        if (rec) {
          if (oi === bestIdx) cls += ' correct';
          else if (oi === rec.choice) cls += ' wrong';
        }
        return '<button type="button" class="' + cls + '" ' + optAttr + '="' + oi + '">' +
          '<span class="option-key">' + LETTERS[oi] + '</span>' +
          window.CPNS.renderFigural(svgSpec) +
        '</button>';
      }).join('') + '</div>';
    } else {
      optsHtml = '<div class="option-list">' + q.options.map(function (optText, oi) {
        var cls = 'option-item interactive';
        if (rec) {
          if (oi === bestIdx) cls += ' correct';
          else if (oi === rec.choice) cls += ' wrong';
        }
        var pill = (rec && subtes === 'TKP')
          ? '<span class="option-score-pill' + (q.scores[oi] === 5 ? ' score-5' : (q.scores[oi] === 4 ? ' score-4' : '')) + '">Skor ' + q.scores[oi] + '</span>'
          : '';
        return '<button type="button" class="' + cls + '" ' + optAttr + '="' + oi + '">' +
          '<span class="option-key">' + LETTERS[oi] + '</span>' +
          '<span>' + escapeHtml(optText) + '</span>' + pill +
        '</button>';
      }).join('') + '</div>';
    }

    var explainHtml = '';
    if (rec) {
      var headText = subtes === 'TKP'
        ? ('Anda pilih ' + LETTERS[rec.choice] + ' (Skor ' + rec.score + ') · Terbaik: ' + LETTERS[bestIdx] + ' (Skor 5)')
        : (rec.mastered ? 'Tepat! (+5 poin) · Kunci: Opsi ' + LETTERS[bestIdx] : 'Belum tepat · Anda pilih ' + LETTERS[rec.choice] + ', Kunci: Opsi ' + LETTERS[bestIdx]);

      var tkpBar = '';
      if (subtes === 'TKP') {
        tkpBar = '<div class="tkp-scores-bar">' + q.scores.map(function (sc, si) {
          return '<span class="tkp-chip' + (sc === 5 ? ' best' : '') + '">' + LETTERS[si] + ': ' + sc + '</span>';
        }).join('') + '</div>';
      }

      explainHtml = '<div class="explain-box ' + (rec.mastered ? 'explain-ok' : 'explain-err') + '">' +
        '<div class="explain-head">' + headText + '</div>' +
        '<p class="explain-body">' + escapeHtml(q.explanation).replace(/\n/g, '<br>') + '</p>' +
        tkpBar +
        (q.whyWrong ? '<div class="explain-why">' + escapeHtml(q.whyWrong) + '</div>' : '') +
      '</div>';
    }

    return '<div class="question-prompt">' + escapeHtml(q.prompt) + '</div>' +
      (q.tableHtml ? '<div class="table-wrap" style="margin-bottom:14px;">' + q.tableHtml + '</div>' : '') +
      (q.figural ? '<div class="figural-prompt-box">' + window.CPNS.renderFigural(q.figural) + '</div>' : '') +
      optsHtml + explainHtml;
  }

  function renderLatihanTab(topic) {
    if (!drillState[topic.id]) {
      drillState[topic.id] = { filter: 'all', idx: 0 };
    }
    var ds = drillState[topic.id];
    var st = window.CPNS.Store.getTopicStats(topic);
    var items = getFilteredDrills(topic, ds.filter);
    if (ds.idx >= items.length) ds.idx = Math.max(0, items.length - 1);

    var wrongLabel = topic.subtes === 'TKP' ? 'Skor < 5' : 'Salah';
    var topbar = '<div class="drill-topbar">' +
      '<div class="pill-group">' +
        '<button type="button" class="pill' + (ds.filter === 'all' ? ' active' : '') + '" data-drill-filter="all">Semua (' + st.total + ')</button>' +
        '<button type="button" class="pill' + (ds.filter === 'unanswered' ? ' active' : '') + '" data-drill-filter="unanswered">Belum (' + (st.total - st.answered) + ')</button>' +
        '<button type="button" class="pill' + (ds.filter === 'wrong' ? ' active' : '') + '" data-drill-filter="wrong">' + wrongLabel + ' (' + st.wrongIds.length + ')</button>' +
      '</div>' +
      '<button type="button" class="btn-ghost-sm" id="btnResetTopic">Reset</button>' +
    '</div>';

    if (!items.length) {
      return topbar + '<div class="card empty-state">' +
        '<p style="margin:0 0 12px;">' + (ds.filter === 'wrong' ? 'Mantap! Semua soal di bab ini sudah tuntas.' : 'Semua soal pada filter ini sudah dijawab.') + '</p>' +
        '<button type="button" class="btn btn-secondary" data-drill-filter="all">Tampilkan Semua Soal</button>' +
      '</div>';
    }

    var current = items[ds.idx];
    var dotsHtml = '<div class="stepper-dots">' + items.map(function (it, i) {
      var cls = 'step-dot';
      if (i === ds.idx) cls += ' current';
      if (it.rec) cls += it.rec.mastered ? ' is-ok' : ' is-err';
      return '<button type="button" class="' + cls + '" data-drill-jump="' + i + '">' + (it.origIdx + 1) + '</button>';
    }).join('') + '</div>';

    var cardHtml = '<div class="card">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
        '<span class="badge badge-' + topic.subtes + '">Soal ' + (current.origIdx + 1) + ' / ' + topic.drills.length + '</span>' +
        '<span style="font-size:12px;color:var(--text-subtle);">Tap jawaban langsung keluar pembahasan</span>' +
      '</div>' +
      renderQuestionBody(current.q, topic.subtes, current.rec, 'data-drill-opt') +
      '<div class="action-row">' +
        '<button type="button" class="btn btn-secondary" id="btnDrillPrev"' + (ds.idx === 0 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>← Sebelumnya</button>' +
        (ds.idx < items.length - 1
          ? '<button type="button" class="btn btn-primary" id="btnDrillNext">Berikutnya →</button>'
          : '<button type="button" class="btn btn-primary" id="btnDrillToTryout">Uji di Tryout →</button>') +
      '</div>' +
    '</div>';

    return topbar + dotsHtml + cardHtml;
  }

  function renderTopic(container, route) {
    var found = getTopicById(route.topicId);
    if (!found) {
      navigate('#/');
      return;
    }
    var topic = found.topic;
    var topicIdx = found.index;
    var prevTopic = window.CPNS.topics[topicIdx - 1] || null;
    var nextTopic = window.CPNS.topics[topicIdx + 1] || null;

    activeHomeSubtes = topic.subtes;
    window.CPNS.Store.markTopicRead(topic.id);

    var st = window.CPNS.Store.getTopicStats(topic);
    var bodyHtml = route.tab === 'konsep'
      ? renderKonsepTab(topic)
      : (route.tab === 'contoh' ? renderContohTab(topic) : renderLatihanTab(topic));

    container.innerHTML =
      '<section class="subpage-hero">' +
        '<div class="subpage-hero-inner">' +
          '<button type="button" class="back-btn" id="btnTopicBack">← Beranda</button>' +
          '<div class="subpage-title-row">' +
            '<span class="subpage-icon">' + window.CPNS.getTopicIcon(topic.id) + '</span>' +
            '<div>' +
              '<h1 class="subpage-title">' + escapeHtml(topic.title) + '</h1>' +
              '<p class="subpage-desc">' + topic.subtes + ' · ~' + topic.readMin + ' mnt · ' + st.mastered + '/' + st.total + (topic.subtes === 'TKP' ? ' skor 5' : ' benar') + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="lesson-tabs-wrap">' +
        '<div class="segmented-tabs" role="tablist">' +
          '<button type="button" class="seg-tab' + (route.tab === 'konsep' ? ' active' : '') + '" data-switch-tab="konsep">1. Konsep</button>' +
          '<button type="button" class="seg-tab' + (route.tab === 'contoh' ? ' active' : '') + '" data-switch-tab="contoh">2. Contoh (' + topic.examples.length + ')</button>' +
          '<button type="button" class="seg-tab' + (route.tab === 'latihan' ? ' active' : '') + '" data-switch-tab="latihan">3. Latihan (' + st.answered + '/' + st.total + ')</button>' +
        '</div>' +
      '</div>' +

      '<div class="container-narrow">' +
        bodyHtml +
        '<div class="action-row" style="margin-top:24px;">' +
          (prevTopic ? '<button type="button" class="btn btn-secondary" data-nav-topic="' + prevTopic.id + '">← ' + escapeHtml(shortLabel(prevTopic.title)) + '</button>' : '<span></span>') +
          (nextTopic ? '<button type="button" class="btn btn-secondary" data-nav-topic="' + nextTopic.id + '">' + escapeHtml(shortLabel(nextTopic.title)) + ' →</button>' : '<button type="button" class="btn btn-primary" id="btnAllDoneTryout">Mulai Tryout →</button>') +
        '</div>' +
      '</div>';

    document.getElementById('btnTopicBack').addEventListener('click', function () { navigate('#/'); });

    var tabBtns = container.querySelectorAll('[data-switch-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function () {
        navigate('#/topic/' + topic.id + '/' + this.getAttribute('data-switch-tab'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var topicNavBtns = container.querySelectorAll('[data-nav-topic]');
    for (var n = 0; n < topicNavBtns.length; n++) {
      topicNavBtns[n].addEventListener('click', function () {
        navigate('#/topic/' + this.getAttribute('data-nav-topic') + '/konsep');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var allDoneBtn = document.getElementById('btnAllDoneTryout');
    if (allDoneBtn) allDoneBtn.addEventListener('click', function () { navigate('#/tryout'); });

    var chkHide = document.getElementById('chkHideExample');
    if (chkHide) {
      chkHide.addEventListener('change', function () {
        hideExampleKey = chkHide.checked;
        if (hideExampleKey) {
          for (var eIdx = 0; eIdx < topic.examples.length; eIdx++) {
            delete exampleGuesses[topic.id + ':' + eIdx];
          }
        }
        render();
      });
    }

    var exOptBtns = container.querySelectorAll('[data-ex-opt]');
    for (var e = 0; e < exOptBtns.length; e++) {
      exOptBtns[e].addEventListener('click', function () {
        exampleGuesses[topic.id + ':' + this.getAttribute('data-ex-idx')] = parseInt(this.getAttribute('data-ex-opt'), 10);
        render();
      });
    }

    var drillFilterBtns = container.querySelectorAll('[data-drill-filter]');
    for (var f = 0; f < drillFilterBtns.length; f++) {
      drillFilterBtns[f].addEventListener('click', function () {
        drillState[topic.id] = { filter: this.getAttribute('data-drill-filter'), idx: 0 };
        render();
      });
    }

    var drillJumpBtns = container.querySelectorAll('[data-drill-jump]');
    for (var d = 0; d < drillJumpBtns.length; d++) {
      drillJumpBtns[d].addEventListener('click', function () {
        drillState[topic.id].idx = parseInt(this.getAttribute('data-drill-jump'), 10);
        render();
      });
    }

    var drillOptBtns = container.querySelectorAll('[data-drill-opt]');
    for (var o = 0; o < drillOptBtns.length; o++) {
      drillOptBtns[o].addEventListener('click', function () {
        var ds = drillState[topic.id];
        var items = getFilteredDrills(topic, ds.filter);
        var cur = items[ds.idx];
        if (!cur) return;
        window.CPNS.Store.recordDrillAnswer(cur.q, topic.subtes, parseInt(this.getAttribute('data-drill-opt'), 10));
        render();
      });
    }

    var btnReset = document.getElementById('btnResetTopic');
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        window.CPNS.Store.resetTopicDrills(topic);
        drillState[topic.id] = { filter: 'all', idx: 0 };
        render();
      });
    }

    var btnPrev = document.getElementById('btnDrillPrev');
    if (btnPrev) {
      btnPrev.addEventListener('click', function () {
        if (drillState[topic.id].idx > 0) {
          drillState[topic.id].idx--;
          render();
        }
      });
    }

    var btnNext = document.getElementById('btnDrillNext');
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        drillState[topic.id].idx++;
        render();
      });
    }

    var btnToTryout = document.getElementById('btnDrillToTryout');
    if (btnToTryout) btnToTryout.addEventListener('click', function () { navigate('#/tryout'); });
  }

  /* ---------------- Review Wrong Answers View ---------------- */
  function renderReview(container) {
    var wrongList = getAllWrongItems();
    if (reviewIdx >= wrongList.length) reviewIdx = Math.max(0, wrongList.length - 1);

    var bodyHtml = '';
    if (!wrongList.length) {
      bodyHtml = '<div class="card empty-state">' +
        '<h3 style="margin:0 0 6px;color:var(--text);">Belum Ada Soal Salah</h3>' +
        '<p style="margin:0 0 18px;">Soal latihan yang masih salah (atau TKP skor &lt; 5) akan otomatis terkumpul di sini untuk diulang cepat.</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-primary" id="btnRevGoHome">Pilih Materi Belajar</button>' +
          '<button type="button" class="btn btn-secondary" id="btnRevGoMini">Mulai Mini Tryout</button>' +
        '</div>' +
      '</div>';
    } else {
      var cur = wrongList[reviewIdx];
      var dots = '<div class="stepper-dots">' + wrongList.map(function (_, i) {
        return '<button type="button" class="step-dot' + (i === reviewIdx ? ' current' : ' is-err') + '" data-rev-jump="' + i + '">' + (i + 1) + '</button>';
      }).join('') + '</div>';

      bodyHtml = dots +
        '<div class="card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
            '<span class="badge badge-' + cur.topic.subtes + '">' + cur.topic.subtes + ' · ' + escapeHtml(cur.topic.title) + '</span>' +
            '<button type="button" class="btn-ghost-sm" data-rev-open-konsep="' + cur.topic.id + '">Buka Konsep →</button>' +
          '</div>' +
          renderQuestionBody(cur.q, cur.topic.subtes, cur.rec, 'data-rev-opt') +
          '<div class="action-row">' +
            '<button type="button" class="btn btn-secondary" id="btnRevPrev"' + (reviewIdx === 0 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>← Sebelumnya</button>' +
            '<button type="button" class="btn btn-primary" id="btnRevNext"' + (reviewIdx >= wrongList.length - 1 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>Berikutnya →</button>' +
          '</div>' +
        '</div>';
    }

    container.innerHTML =
      '<section class="subpage-hero">' +
        '<div class="subpage-hero-inner">' +
          '<button type="button" class="back-btn" id="btnRevBack">← Beranda</button>' +
          '<h1 class="subpage-title">Ulangi Soal Salah</h1>' +
          '<p class="subpage-desc">' + (wrongList.length ? wrongList.length + ' soal belum tuntas — jawab benar (atau skor 5) untuk membersihkannya.' : 'Daftar soal salah bersih!') + '</p>' +
        '</div>' +
      '</section>' +
      '<div class="container-narrow content-overlap">' + bodyHtml + '</div>';

    document.getElementById('btnRevBack').addEventListener('click', function () { navigate('#/'); });

    var goHome = document.getElementById('btnRevGoHome');
    if (goHome) goHome.addEventListener('click', function () { navigate('#/'); });
    var goMini = document.getElementById('btnRevGoMini');
    if (goMini) {
      goMini.addEventListener('click', function () {
        window.location.hash = '#/tryout';
        window.CPNS.Tryout.startSession('mini');
      });
    }

    var jumpBtns = container.querySelectorAll('[data-rev-jump]');
    for (var j = 0; j < jumpBtns.length; j++) {
      jumpBtns[j].addEventListener('click', function () {
        reviewIdx = parseInt(this.getAttribute('data-rev-jump'), 10);
        render();
      });
    }

    var openKonsep = container.querySelector('[data-rev-open-konsep]');
    if (openKonsep) {
      openKonsep.addEventListener('click', function () {
        navigate('#/topic/' + this.getAttribute('data-rev-open-konsep') + '/konsep');
      });
    }

    var optBtns = container.querySelectorAll('[data-rev-opt]');
    for (var o = 0; o < optBtns.length; o++) {
      optBtns[o].addEventListener('click', function () {
        var curItem = wrongList[reviewIdx];
        if (!curItem) return;
        window.CPNS.Store.recordDrillAnswer(curItem.q, curItem.topic.subtes, parseInt(this.getAttribute('data-rev-opt'), 10));
        render();
      });
    }

    var prevBtn = document.getElementById('btnRevPrev');
    if (prevBtn && reviewIdx > 0) prevBtn.addEventListener('click', function () { reviewIdx--; render(); });
    var nextBtn = document.getElementById('btnRevNext');
    if (nextBtn && reviewIdx < wrongList.length - 1) nextBtn.addEventListener('click', function () { reviewIdx++; render(); });
  }

  /* ---------------- 1-Page Cheat-Sheet / Ringkasan Cepat ---------------- */
  function renderCheatsheet(container) {
    var topics = window.CPNS.topics.filter(function (t) { return t.subtes === activeCheatSubtes; });

    var cards = topics.map(function (t) {
      var c = t.concept;
      var inner = '';
      if (c.formulas && c.formulas.length) {
        inner += '<div class="formula-grid" style="margin-bottom:12px;">' + c.formulas.map(function (f) {
          return '<div class="formula-item"><div class="formula-label">' + escapeHtml(f.label) + '</div><div class="formula-expr">' + escapeHtml(f.expr) + '</div></div>';
        }).join('') + '</div>';
      }
      if (c.table) {
        inner += '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          c.table.headers.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          c.table.rows.map(function (r) {
            return '<tr>' + r.map(function (cell) { return '<td>' + cell + '</td>'; }).join('') + '</tr>';
          }).join('') +
        '</tbody></table></div>';
      }
      if (!inner) {
        inner = '<ul class="bullet-list">' + c.points.slice(0, 2).map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>';
      }

      return '<div class="card">' +
        '<div class="card-title">' +
          '<span style="display:flex;align-items:center;gap:8px;"><span class="badge badge-' + t.subtes + '">' + t.subtes + '</span>' + escapeHtml(t.title) + '</span>' +
          '<button type="button" class="btn-ghost-sm" data-cs-topic="' + t.id + '">Latihan →</button>' +
        '</div>' +
        inner +
      '</div>';
    }).join('');

    container.innerHTML =
      '<section class="subpage-hero">' +
        '<div class="subpage-hero-inner">' +
          '<button type="button" class="back-btn" id="btnCsBack">← Beranda</button>' +
          '<h1 class="subpage-title">Ringkasan Cepat (Cheat-sheet)</h1>' +
          '<p class="subpage-desc">Kumpulan rumus TIU, pasal UUD, kata baku, dan kunci skor 5 TKP dalam 1 halaman.</p>' +
        '</div>' +
      '</section>' +

      '<div class="lesson-tabs-wrap">' +
        '<div class="segmented-tabs">' +
          ['TWK', 'TIU', 'TKP'].map(function (sub) {
            return '<button type="button" class="seg-tab' + (activeCheatSubtes === sub ? ' active' : '') + '" data-cs-sub="' + sub + '">' + sub + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="container-narrow">' + cards + '</div>';

    document.getElementById('btnCsBack').addEventListener('click', function () { navigate('#/'); });

    var subBtns = container.querySelectorAll('[data-cs-sub]');
    for (var i = 0; i < subBtns.length; i++) {
      subBtns[i].addEventListener('click', function () {
        activeCheatSubtes = this.getAttribute('data-cs-sub');
        render();
      });
    }

    var openBtns = container.querySelectorAll('[data-cs-topic]');
    for (var j = 0; j < openBtns.length; j++) {
      openBtns[j].addEventListener('click', function () {
        navigate('#/topic/' + this.getAttribute('data-cs-topic') + '/latihan');
      });
    }
  }

  /* ---------------- Master Render ---------------- */
  function render() {
    var route = parseRoute();
    syncNavActive(route);
    var main = document.getElementById('mainContent');

    if (route.view === 'tryout') {
      window.CPNS.Tryout.render(main);
    } else if (route.view === 'topic') {
      renderTopic(main, route);
    } else if (route.view === 'review') {
      renderReview(main);
    } else if (route.view === 'cheatsheet') {
      renderCheatsheet(main);
    } else {
      renderHome(main);
    }
  }

  /* ---------------- Init ---------------- */
  function init() {
    syncThemeUI();

    document.getElementById('btnDesktopTheme').addEventListener('click', toggleTheme);

    var navBtns = document.querySelectorAll('[data-nav-route]');
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].addEventListener('click', function () {
        var r = this.getAttribute('data-nav-route');
        navigate(r === 'home' ? '#/' : '#/' + r);
      });
    }

    window.addEventListener('hashchange', function () {
      render();
      window.scrollTo({ top: 0 });
    });

    // Keyboard shortcuts (A-E & arrows during drill or tryout)
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      var route = parseRoute();
      if (route.view === 'tryout' && window.CPNS.Tryout.isExamActive()) {
        window.CPNS.Tryout.handleExamKey(e);
        return;
      }

      if (route.view === 'topic' && route.tab === 'latihan') {
        var found = getTopicById(route.topicId);
        if (!found) return;
        var topic = found.topic;
        var ds = drillState[topic.id] || { filter: 'all', idx: 0 };
        var items = getFilteredDrills(topic, ds.filter);
        var cur = items[ds.idx];
        var letterIdx = LETTERS.indexOf(e.key.toUpperCase());
        if (letterIdx !== -1 && cur) {
          window.CPNS.Store.recordDrillAnswer(cur.q, topic.subtes, letterIdx);
          render();
        } else if (e.key === 'ArrowRight' && ds.idx < items.length - 1) {
          ds.idx++;
          render();
        } else if (e.key === 'ArrowLeft' && ds.idx > 0) {
          ds.idx--;
          render();
        }
      }
    });

    render();
  }

  window.CPNS.App = {
    render: render,
    navigate: navigate
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

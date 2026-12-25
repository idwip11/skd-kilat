/* ============================================================
   SKD Kilat — Mini Tryout & Simulasi SKD Engine (Mobile-First CAT)
   ============================================================ */

(function () {
  'use strict';

  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  var FORMASI = {
    umum: {
      id: 'umum',
      label: 'Umum (TWK 65 · TIU 80 · TKP 166)',
      short: 'Umum',
      TWK: 65,
      TIU: 80,
      TKP: 166,
      minTotal: 0
    },
    cumlaude: {
      id: 'cumlaude',
      label: 'Cumlaude / Diaspora (TIU 85 · Total 311)',
      short: 'Cumlaude',
      TWK: 0,
      TIU: 85,
      TKP: 0,
      minTotal: 311
    },
    khusus: {
      id: 'khusus',
      label: 'Disabilitas / Papua (TIU 60 · Total 286)',
      short: 'Khusus',
      TWK: 0,
      TIU: 60,
      TKP: 0,
      minTotal: 286
    }
  };

  var MODES = [
    {
      id: 'mini',
      title: 'Mini Tryout Cepat',
      badge: 'Waktu Mepet',
      desc: '22 soal proporsional SKD (6 TWK · 7 TIU · 9 TKP) + proyeksi skor ke skala 550.',
      minutes: 20,
      counts: { TWK: 6, TIU: 7, TKP: 9 },
      scaleFactor: 5
    },
    {
      id: 'full',
      title: 'Simulasi SKD Lengkap',
      badge: 'Standar CAT',
      desc: '110 soal penuh (30 TWK · 35 TIU · 45 TKP) dalam 100 menit sesuai ambang batas resmi.',
      minutes: 100,
      counts: { TWK: 30, TIU: 35, TKP: 45 },
      scaleFactor: 1
    },
    {
      id: 'twk',
      title: 'Fokus TWK',
      badge: '30 Soal',
      desc: 'Acak merata dari 8 bab TWK · Ambang batas 65 dari skor maksimal 150.',
      minutes: 25,
      counts: { TWK: 30, TIU: 0, TKP: 0 },
      scaleFactor: 1
    },
    {
      id: 'tiu',
      title: 'Fokus TIU',
      badge: '35 Soal',
      desc: 'Acak merata dari Verbal, Numerik, Tabel & Figural · Ambang batas 80 dari 175.',
      minutes: 35,
      counts: { TWK: 0, TIU: 35, TKP: 0 },
      scaleFactor: 1
    },
    {
      id: 'tkp',
      title: 'Fokus TKP',
      badge: '45 Soal',
      desc: 'Acak merata dari 6 aspek TKP (skala 1–5) · Ambang batas 166 dari 225.',
      minutes: 35,
      counts: { TWK: 0, TIU: 0, TKP: 45 },
      scaleFactor: 1
    }
  ];

  var activeSession = null;
  var lastResult = null;
  var selectedFormasi = 'umum';
  var timerHandle = null;
  var reviewFilter = 'wrong';
  var navSubtesFilter = 'ALL';
  var mobileNavOpen = false;

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function sampleQuestions(subtes, count) {
    if (!count) return [];
    var topics = window.CPNS.topics.filter(function (t) { return t.subtes === subtes; });
    var buckets = shuffle(topics).map(function (t) {
      return shuffle(t.drills).map(function (q) {
        return {
          id: q.id,
          topicId: t.id,
          topicTitle: t.title,
          subtes: t.subtes,
          prompt: q.prompt,
          tableHtml: q.tableHtml || null,
          figural: q.figural || null,
          options: q.options,
          optionSvgs: q.optionSvgs || null,
          answer: q.answer,
          scores: q.scores || null,
          explanation: q.explanation,
          whyWrong: q.whyWrong || ''
        };
      });
    });

    var picked = [];
    var round = 0;
    while (picked.length < count) {
      var addedInRound = false;
      for (var b = 0; b < buckets.length && picked.length < count; b++) {
        if (buckets[b][round]) {
          picked.push(buckets[b][round]);
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
      round++;
    }
    return picked;
  }

  function clearTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatTime(sec) {
    var s = Math.max(0, sec);
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    return (mins < 10 ? '0' : '') + mins + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getModeById(id) {
    for (var i = 0; i < MODES.length; i++) {
      if (MODES[i].id === id) return MODES[i];
    }
    return MODES[0];
  }

  function startSession(modeId) {
    clearTimer();
    var mode = getModeById(modeId);
    var questions = []
      .concat(sampleQuestions('TWK', mode.counts.TWK))
      .concat(sampleQuestions('TIU', mode.counts.TIU))
      .concat(sampleQuestions('TKP', mode.counts.TKP));

    activeSession = {
      mode: mode,
      formasi: FORMASI[selectedFormasi] || FORMASI.umum,
      questions: questions,
      answers: {},
      flagged: {},
      currentIndex: 0,
      totalSec: mode.minutes * 60,
      remainingSec: mode.minutes * 60,
      confirmOpen: false
    };
    lastResult = null;
    navSubtesFilter = 'ALL';
    mobileNavOpen = false;

    timerHandle = setInterval(function () {
      if (!activeSession) {
        clearTimer();
        return;
      }
      activeSession.remainingSec--;
      var el = document.getElementById('examTimerDisplay');
      if (el) {
        el.textContent = formatTime(activeSession.remainingSec);
        el.className = 'exam-timer' + (activeSession.remainingSec <= 180 ? ' timer-danger' : (activeSession.remainingSec <= 600 ? ' timer-warn' : ''));
      }
      if (activeSession.remainingSec <= 0) {
        finishSession();
      }
    }, 1000);

    window.CPNS.App.render();
    window.scrollTo({ top: 0 });
  }

  function finishSession() {
    if (!activeSession) return;
    clearTimer();

    var sess = activeSession;
    var elapsedSec = sess.totalSec - Math.max(0, sess.remainingSec);
    var formasi = sess.formasi;
    var scale = sess.mode.scaleFactor;

    var subtesData = {
      TWK: { count: 0, score: 0, max: 0, correct: 0, wrong: 0, empty: 0, threshold: formasi.TWK },
      TIU: { count: 0, score: 0, max: 0, correct: 0, wrong: 0, empty: 0, threshold: formasi.TIU },
      TKP: { count: 0, score: 0, max: 0, score5: 0, low: 0, empty: 0, threshold: formasi.TKP }
    };

    var topicMisses = {};
    var items = [];

    for (var i = 0; i < sess.questions.length; i++) {
      var q = sess.questions[i];
      var chosen = sess.answers[i] !== undefined ? sess.answers[i] : null;
      var st = subtesData[q.subtes];
      st.count++;
      st.max += 5;

      var pts = 0;
      var isGood = false;

      if (q.subtes === 'TKP') {
        if (chosen === null) {
          st.empty++;
        } else {
          pts = q.scores[chosen];
          if (pts === 5) {
            st.score5++;
            isGood = true;
          } else {
            st.low++;
          }
        }
        st.score += pts;
        if (chosen === null || pts <= 3) {
          if (!topicMisses[q.topicId]) {
            topicMisses[q.topicId] = { topicId: q.topicId, topicTitle: q.topicTitle, subtes: q.subtes, misses: 0 };
          }
          topicMisses[q.topicId].misses++;
        }
      } else {
        if (chosen === null) {
          st.empty++;
        } else if (chosen === q.answer) {
          st.correct++;
          pts = 5;
          isGood = true;
        } else {
          st.wrong++;
        }
        st.score += pts;
        if (!isGood) {
          if (!topicMisses[q.topicId]) {
            topicMisses[q.topicId] = { topicId: q.topicId, topicTitle: q.topicTitle, subtes: q.subtes, misses: 0 };
          }
          topicMisses[q.topicId].misses++;
        }
      }

      items.push({ index: i, question: q, chosen: chosen, pts: pts, isGood: isGood });
    }

    var totalScore = subtesData.TWK.score + subtesData.TIU.score + subtesData.TKP.score;
    var maxScore = subtesData.TWK.max + subtesData.TIU.max + subtesData.TKP.max;
    var passed = true;
    var activeSubtesKeys = ['TWK', 'TIU', 'TKP'].filter(function (k) { return subtesData[k].count > 0; });

    for (var s = 0; s < activeSubtesKeys.length; s++) {
      var key = activeSubtesKeys[s];
      var d = subtesData[key];
      d.evalScore = d.score * scale;
      d.evalMax = d.max * scale;
      d.passed = d.threshold === 0 ? true : (d.evalScore >= d.threshold);
      if (!d.passed) passed = false;
    }

    if (activeSubtesKeys.length === 3 && formasi.minTotal > 0 && (totalScore * scale) < formasi.minTotal) {
      passed = false;
    }

    var weakTopics = Object.keys(topicMisses).map(function (k) { return topicMisses[k]; });
    weakTopics.sort(function (a, b) { return b.misses - a.misses; });

    lastResult = {
      mode: sess.mode,
      formasi: formasi,
      scale: scale,
      totalScore: totalScore,
      maxScore: maxScore,
      projectedTotal: totalScore * scale,
      projectedMax: maxScore * scale,
      passed: passed,
      elapsedSec: elapsedSec,
      subtes: subtesData,
      activeSubtesKeys: activeSubtesKeys,
      weakTopics: weakTopics,
      items: items
    };

    window.CPNS.Store.saveTryoutResult({
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      modeLabel: sess.mode.title,
      formasiLabel: formasi.short,
      total: lastResult.projectedTotal,
      max: lastResult.projectedMax,
      passed: passed,
      durationSec: elapsedSec,
      subtes: {
        TWK: subtesData.TWK.count ? subtesData.TWK.evalScore : null,
        TIU: subtesData.TIU.count ? subtesData.TIU.evalScore : null,
        TKP: subtesData.TKP.count ? subtesData.TKP.evalScore : null
      }
    });

    activeSession = null;
    reviewFilter = 'wrong';
    window.CPNS.App.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function abortSession() {
    clearTimer();
    activeSession = null;
    window.CPNS.App.render();
  }

  function isExamActive() {
    return !!activeSession;
  }

  function handleExamKey(e) {
    if (!activeSession || activeSession.confirmOpen) return false;
    var k = e.key.toUpperCase();
    var letterIdx = LETTERS.indexOf(k);
    if (letterIdx !== -1) {
      activeSession.answers[activeSession.currentIndex] = letterIdx;
      window.CPNS.App.render();
      return true;
    }
    if (e.key === 'ArrowRight' && activeSession.currentIndex < activeSession.questions.length - 1) {
      activeSession.currentIndex++;
      window.CPNS.App.render();
      return true;
    }
    if (e.key === 'ArrowLeft' && activeSession.currentIndex > 0) {
      activeSession.currentIndex--;
      window.CPNS.App.render();
      return true;
    }
    return false;
  }

  function renderHub(container) {
    var history = window.CPNS.Store.getTryoutHistory();
    var formasiOpts = Object.keys(FORMASI).map(function (k) {
      var f = FORMASI[k];
      return '<option value="' + f.id + '"' + (selectedFormasi === f.id ? ' selected' : '') + '>' + escapeHtml(f.label) + '</option>';
    }).join('');

    var cardsHtml = MODES.map(function (m) {
      var totalQ = m.counts.TWK + m.counts.TIU + m.counts.TKP;
      var specs = '<span class="badge badge-neutral">' + totalQ + ' soal</span>' +
        '<span class="badge badge-neutral">' + m.minutes + ' mnt</span>';
      if (m.counts.TWK) specs += '<span class="badge badge-TWK">TWK ' + m.counts.TWK + '</span>';
      if (m.counts.TIU) specs += '<span class="badge badge-TIU">TIU ' + m.counts.TIU + '</span>';
      if (m.counts.TKP) specs += '<span class="badge badge-TKP">TKP ' + m.counts.TKP + '</span>';

      return '<div class="tryout-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '<h3>' + escapeHtml(m.title) + '</h3>' +
          '<span class="badge ' + (m.id === 'mini' ? 'badge-ok' : 'badge-neutral') + '">' + escapeHtml(m.badge) + '</span>' +
        '</div>' +
        '<p>' + escapeHtml(m.desc) + '</p>' +
        '<div class="tryout-specs">' + specs + '</div>' +
        '<button type="button" class="btn ' + (m.id === 'mini' || m.id === 'full' ? 'btn-primary' : 'btn-secondary') + '" data-start-tryout="' + m.id + '">Mulai ' + escapeHtml(m.title) + ' →</button>' +
      '</div>';
    }).join('');

    var historyHtml = '';
    if (history.length) {
      var rows = history.map(function (h) {
        var subStr = [];
        if (h.subtes.TWK !== null) subStr.push('TWK ' + h.subtes.TWK);
        if (h.subtes.TIU !== null) subStr.push('TIU ' + h.subtes.TIU);
        if (h.subtes.TKP !== null) subStr.push('TKP ' + h.subtes.TKP);
        return '<div class="history-item">' +
          '<div><strong>' + escapeHtml(h.modeLabel) + '</strong> <span class="badge badge-neutral">' + escapeHtml(h.formasiLabel) + '</span><div class="search-hit-sub">' + escapeHtml(h.date) + ' · ' + formatTime(h.durationSec) + ' · ' + subStr.join(' · ') + '</div></div>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="mono" style="font-weight:800;">' + h.total + '/' + h.max + '</span>' +
            '<span class="badge ' + (h.passed ? 'badge-ok' : 'badge-err') + '">' + (h.passed ? 'Lolos PG' : 'Belum Lolos') + '</span>' +
          '</div>' +
        '</div>';
      }).join('');
      historyHtml = '<div class="card">' +
        '<div class="card-title"><span>Riwayat Tryout (' + history.length + ')</span><button type="button" class="btn-ghost-sm" id="btnClearHistory">Hapus</button></div>' +
        rows +
      '</div>';
    }

    container.innerHTML =
      '<section class="subpage-hero">' +
        '<div class="subpage-hero-inner subpage-hero-wide">' +
          '<button type="button" class="back-btn" id="btnToBack">← Beranda</button>' +
          '<h1 class="subpage-title">Tryout &amp; Simulasi SKD</h1>' +
          '<p class="subpage-desc">Soal acak merata dari 25 bab · Timer CAT &amp; hitung ambang batas otomatis.</p>' +
        '</div>' +
      '</section>' +
      '<div class="container content-overlap">' +
        '<div class="formasi-strip">' +
          '<label for="formasiSelect">Jalur Ambang Batas:</label>' +
          '<select id="formasiSelect" class="formasi-select">' + formasiOpts + '</select>' +
        '</div>' +
        '<div class="tryout-grid">' + cardsHtml + '</div>' +
        historyHtml +
      '</div>';

    document.getElementById('btnToBack').addEventListener('click', function () {
      window.CPNS.App.navigate('#/');
    });

    var sel = document.getElementById('formasiSelect');
    if (sel) sel.addEventListener('change', function () { selectedFormasi = sel.value; });

    var startBtns = container.querySelectorAll('[data-start-tryout]');
    for (var i = 0; i < startBtns.length; i++) {
      startBtns[i].addEventListener('click', function () {
        startSession(this.getAttribute('data-start-tryout'));
      });
    }

    var clearBtn = document.getElementById('btnClearHistory');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        window.CPNS.Store.clearTryoutHistory();
        window.CPNS.App.render();
      });
    }
  }

  function renderExam(container) {
    var sess = activeSession;
    var idx = sess.currentIndex;
    var q = sess.questions[idx];
    var chosen = sess.answers[idx];
    var isFlagged = !!sess.flagged[idx];
    var answeredCount = Object.keys(sess.answers).length;
    var totalQ = sess.questions.length;

    var optionsHtml = '';
    if (q.optionSvgs) {
      optionsHtml = '<div class="option-grid-figural">' + q.optionSvgs.map(function (svgSpec, oi) {
        var cls = 'option-item interactive' + (chosen === oi ? ' selected' : '');
        return '<button type="button" class="' + cls + '" data-exam-opt="' + oi + '">' +
          '<span class="option-key">' + LETTERS[oi] + '</span>' +
          window.CPNS.renderFigural(svgSpec) +
        '</button>';
      }).join('') + '</div>';
    } else {
      optionsHtml = '<div class="option-list">' + q.options.map(function (optText, oi) {
        var cls = 'option-item interactive' + (chosen === oi ? ' selected' : '');
        return '<button type="button" class="' + cls + '" data-exam-opt="' + oi + '">' +
          '<span class="option-key">' + LETTERS[oi] + '</span>' +
          '<span>' + escapeHtml(optText) + '</span>' +
        '</button>';
      }).join('') + '</div>';
    }

    var hasMultiSubtes = sess.mode.counts.TWK > 0 && sess.mode.counts.TIU > 0 && sess.mode.counts.TKP > 0;
    var subFilterHtml = '';
    if (hasMultiSubtes) {
      subFilterHtml = '<div class="pill-group" style="margin-bottom:8px;">' +
        ['ALL', 'TWK', 'TIU', 'TKP'].map(function (f) {
          var activeStyle = navSubtesFilter === f ? 'background:var(--brand);color:#fff;' : '';
          return '<button type="button" class="btn-ghost-sm" style="' + activeStyle + '" data-nav-sub="' + f + '">' + (f === 'ALL' ? 'Semua' : f) + '</button>';
        }).join('') + '</div>';
    }

    var gridDots = '';
    for (var n = 0; n < totalQ; n++) {
      if (navSubtesFilter !== 'ALL' && sess.questions[n].subtes !== navSubtesFilter) continue;
      var dotCls = 'step-dot';
      if (n === idx) dotCls += ' current';
      if (sess.flagged[n]) dotCls += ' is-flagged';
      else if (sess.answers[n] !== undefined) dotCls += ' is-answered';
      gridDots += '<button type="button" class="' + dotCls + '" data-jump-q="' + n + '">' + (n + 1) + '</button>';
    }

    var confirmHtml = '';
    if (sess.confirmOpen) {
      var unanswered = totalQ - answeredCount;
      confirmHtml = '<div class="card trap-card" style="margin-bottom:16px;">' +
        '<div class="card-title">Akhiri Tryout Sekarang?</div>' +
        '<p style="margin:0 0 12px;font-size:14px;">Terjawab <strong>' + answeredCount + ' / ' + totalQ + '</strong> soal' +
        (unanswered > 0 ? ' (masih ada <strong>' + unanswered + ' soal kosong</strong>).' : ' (semua soal terjawab).') + '</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-primary" id="btnConfirmFinish">Ya, Selesai &amp; Nilai</button>' +
          '<button type="button" class="btn btn-secondary" id="btnCancelFinish">Lanjutkan</button>' +
        '</div>' +
      '</div>';
    }

    var timerCls = 'exam-timer' + (sess.remainingSec <= 180 ? ' timer-danger' : (sess.remainingSec <= 600 ? ' timer-warn' : ''));

    container.innerHTML =
      '<div class="exam-sticky-bar">' +
        '<div class="exam-bar-inner">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span class="badge badge-' + q.subtes + '">' + q.subtes + '</span>' +
            '<strong style="font-size:14px;">Soal ' + (idx + 1) + '/' + totalQ + '</strong>' +
            '<button type="button" class="btn-ghost-sm mobile-nav-drawer-btn" id="btnToggleMobileGrid">' + (mobileNavOpen ? 'Tutup Nomor' : 'Nomor (' + answeredCount + '/' + totalQ + ')') + '</button>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span id="examTimerDisplay" class="' + timerCls + '">' + formatTime(sess.remainingSec) + '</span>' +
            '<button type="button" class="btn btn-danger" style="padding:8px 14px;" id="btnFinishExam">Selesai</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="container">' +
        confirmHtml +
        '<div class="exam-layout">' +
          '<div>' +
            '<div class="card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">' +
                '<span class="badge badge-' + q.subtes + '">' + escapeHtml(q.topicTitle) + '</span>' +
                '<button type="button" class="btn-ghost-sm" id="btnFlagQ" style="' + (isFlagged ? 'background:var(--warn-bg);color:var(--warn);' : '') + '">' + (isFlagged ? '★ Ragu' : '☆ Ragu') + '</button>' +
              '</div>' +
              '<div class="question-prompt">' + escapeHtml(q.prompt) + '</div>' +
              (q.tableHtml ? '<div class="table-wrap" style="margin-bottom:14px;">' + q.tableHtml + '</div>' : '') +
              (q.figural ? '<div class="figural-prompt-box">' + window.CPNS.renderFigural(q.figural) + '</div>' : '') +
              optionsHtml +
              '<div class="action-row">' +
                '<div style="display:flex;gap:8px;">' +
                  '<button type="button" class="btn btn-secondary" id="btnPrevQ"' + (idx === 0 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>← Kembali</button>' +
                  (chosen !== undefined ? '<button type="button" class="btn btn-secondary" id="btnClearOpt">Hapus</button>' : '') +
                '</div>' +
                (idx < totalQ - 1
                  ? '<button type="button" class="btn btn-primary" id="btnNextQ">Lanjut →</button>'
                  : '<button type="button" class="btn btn-primary" id="btnNextFinish">Selesai →</button>') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<aside class="exam-nav-panel' + (mobileNavOpen ? '' : ' mobile-collapsed') + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:13px;">' +
              '<strong>Navigasi Soal</strong>' +
              '<span class="mono">' + answeredCount + '/' + totalQ + '</span>' +
            '</div>' +
            subFilterHtml +
            '<div class="exam-nav-grid">' + gridDots + '</div>' +
            '<div class="exam-legend">' +
              '<span><span class="legend-swatch" style="background:var(--brand);"></span>Dijawab</span>' +
              '<span><span class="legend-swatch" style="background:var(--warn);"></span>Ragu</span>' +
              '<span><span class="legend-swatch" style="background:var(--border-strong);"></span>Kosong</span>' +
            '</div>' +
            '<button type="button" class="btn-ghost-sm" id="btnAbortExam" style="width:100%;margin-top:10px;">Batalkan Tryout</button>' +
          '</aside>' +
        '</div>' +
      '</div>';

    var optBtns = container.querySelectorAll('[data-exam-opt]');
    for (var i = 0; i < optBtns.length; i++) {
      optBtns[i].addEventListener('click', function () {
        activeSession.answers[idx] = parseInt(this.getAttribute('data-exam-opt'), 10);
        window.CPNS.App.render();
      });
    }

    var jumpBtns = container.querySelectorAll('[data-jump-q]');
    for (var j = 0; j < jumpBtns.length; j++) {
      jumpBtns[j].addEventListener('click', function () {
        activeSession.currentIndex = parseInt(this.getAttribute('data-jump-q'), 10);
        mobileNavOpen = false;
        window.CPNS.App.render();
      });
    }

    var subBtns = container.querySelectorAll('[data-nav-sub]');
    for (var s = 0; s < subBtns.length; s++) {
      subBtns[s].addEventListener('click', function () {
        navSubtesFilter = this.getAttribute('data-nav-sub');
        window.CPNS.App.render();
      });
    }

    var toggleGridBtn = document.getElementById('btnToggleMobileGrid');
    if (toggleGridBtn) {
      toggleGridBtn.addEventListener('click', function () {
        mobileNavOpen = !mobileNavOpen;
        window.CPNS.App.render();
      });
    }

    var btnPrev = document.getElementById('btnPrevQ');
    if (btnPrev && idx > 0) btnPrev.addEventListener('click', function () { activeSession.currentIndex--; window.CPNS.App.render(); });
    var btnNext = document.getElementById('btnNextQ');
    if (btnNext) btnNext.addEventListener('click', function () { activeSession.currentIndex++; window.CPNS.App.render(); });

    var btnClear = document.getElementById('btnClearOpt');
    if (btnClear) btnClear.addEventListener('click', function () { delete activeSession.answers[idx]; window.CPNS.App.render(); });

    var btnFlag = document.getElementById('btnFlagQ');
    if (btnFlag) {
      btnFlag.addEventListener('click', function () {
        if (activeSession.flagged[idx]) delete activeSession.flagged[idx];
        else activeSession.flagged[idx] = true;
        window.CPNS.App.render();
      });
    }

    function openConfirm() {
      activeSession.confirmOpen = true;
      window.CPNS.App.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    var btnFinish = document.getElementById('btnFinishExam');
    if (btnFinish) btnFinish.addEventListener('click', openConfirm);
    var btnNextFinish = document.getElementById('btnNextFinish');
    if (btnNextFinish) btnNextFinish.addEventListener('click', openConfirm);

    var btnConfirmFinish = document.getElementById('btnConfirmFinish');
    if (btnConfirmFinish) btnConfirmFinish.addEventListener('click', finishSession);
    var btnCancelFinish = document.getElementById('btnCancelFinish');
    if (btnCancelFinish) btnCancelFinish.addEventListener('click', function () { activeSession.confirmOpen = false; window.CPNS.App.render(); });

    var btnAbort = document.getElementById('btnAbortExam');
    if (btnAbort) {
      btnAbort.addEventListener('click', function () {
        if (window.confirm('Batalkan tryout ini? Progres tidak akan disimpan.')) abortSession();
      });
    }
  }

  function renderResult(container) {
    var r = lastResult;
    var isMini = r.scale > 1;

    var subCards = r.activeSubtesKeys.map(function (key) {
      var d = r.subtes[key];
      var detail = key === 'TKP'
        ? ('Skor 5: ' + d.score5 + ' · Skor <5: ' + d.low + ' · Kosong: ' + d.empty)
        : ('Benar: ' + d.correct + ' · Salah: ' + d.wrong + ' · Kosong: ' + d.empty);
      var threshText = d.threshold > 0
        ? ('PG: ' + d.threshold + (d.passed ? ' (Lolos)' : ' (Kurang ' + (d.threshold - d.evalScore) + ')'))
        : 'Tanpa batas khusus subtes';

      return '<div class="score-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span class="badge badge-' + key + '">' + key + '</span>' +
          '<span class="badge ' + (d.passed ? 'badge-ok' : 'badge-err') + '">' + (d.passed ? 'Lolos' : 'Belum Lolos') + '</span>' +
        '</div>' +
        '<div class="score-card-num">' + d.evalScore + ' <span style="font-size:14px;color:var(--text-subtle);font-weight:600;">/ ' + d.evalMax + '</span></div>' +
        (isMini ? '<div class="search-hit-sub">Mentah: ' + d.score + '/' + d.max + ' (×5 proyeksi)</div>' : '') +
        '<div class="search-hit-sub" style="margin-top:3px;">' + threshText + '</div>' +
        '<div class="search-hit-sub" style="margin-top:2px;">' + detail + '</div>' +
      '</div>';
    }).join('');

    var weakHtml = '';
    if (r.weakTopics.length) {
      weakHtml = '<div class="card">' +
        '<div class="card-title">Bab Perlu Diperkuat</div>' +
        '<div class="weak-list">' +
          r.weakTopics.slice(0, 8).map(function (w) {
            return '<button type="button" class="weak-chip" data-goto-topic="' + w.topicId + '">' +
              '<span>' + w.subtes + ' · ' + escapeHtml(w.topicTitle) + '</span>' +
              '<span class="mono">(' + w.misses + ')</span>' +
              '<span>→</span>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    var filtered = r.items.filter(function (it) {
      if (reviewFilter === 'all') return true;
      if (reviewFilter === 'wrong') return !it.isGood;
      if (reviewFilter === 'empty') return it.chosen === null;
      return it.question.subtes === reviewFilter;
    });

    var filterPills = [
      { id: 'wrong', label: 'Salah / < 5 (' + r.items.filter(function (x) { return !x.isGood; }).length + ')' },
      { id: 'all', label: 'Semua (' + r.items.length + ')' },
      { id: 'empty', label: 'Kosong (' + r.items.filter(function (x) { return x.chosen === null; }).length + ')' }
    ];
    if (r.activeSubtesKeys.length > 1) {
      r.activeSubtesKeys.forEach(function (k) { filterPills.push({ id: k, label: k }); });
    }

    var reviewCards = filtered.length ? filtered.map(function (it) {
      var q = it.question;
      var bestIdx = q.subtes === 'TKP' ? q.scores.indexOf(5) : q.answer;
      var statusBadge = it.chosen === null
        ? '<span class="badge badge-neutral">Kosong</span>'
        : (it.isGood
          ? '<span class="badge badge-ok">+' + it.pts + (q.subtes === 'TKP' ? ' (Skor 5)' : ' Benar') + '</span>'
          : '<span class="badge badge-err">+' + it.pts + ' (Pilih ' + LETTERS[it.chosen] + ')</span>');

      var optsHtml = '';
      if (q.optionSvgs) {
        optsHtml = '<div class="option-grid-figural">' + q.optionSvgs.map(function (svgSpec, oi) {
          var cls = 'option-item';
          if (oi === bestIdx) cls += ' correct';
          else if (oi === it.chosen) cls += ' wrong';
          return '<div class="' + cls + '"><span class="option-key">' + LETTERS[oi] + '</span>' + window.CPNS.renderFigural(svgSpec) + '</div>';
        }).join('') + '</div>';
      } else {
        optsHtml = '<div class="option-list">' + q.options.map(function (optText, oi) {
          var cls = 'option-item';
          if (oi === bestIdx) cls += ' correct';
          else if (oi === it.chosen) cls += ' wrong';
          var pill = q.subtes === 'TKP'
            ? '<span class="option-score-pill' + (q.scores[oi] === 5 ? ' score-5' : (q.scores[oi] === 4 ? ' score-4' : '')) + '">Skor ' + q.scores[oi] + '</span>'
            : '';
          return '<div class="' + cls + '"><span class="option-key">' + LETTERS[oi] + '</span><span>' + escapeHtml(optText) + '</span>' + pill + '</div>';
        }).join('') + '</div>';
      }

      return '<div class="card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:6px;"><span class="mono" style="font-weight:800;">#' + (it.index + 1) + '</span><span class="badge badge-' + q.subtes + '">' + escapeHtml(q.topicTitle) + '</span></div>' +
          statusBadge +
        '</div>' +
        '<div class="question-prompt">' + escapeHtml(q.prompt) + '</div>' +
        (q.tableHtml ? '<div class="table-wrap" style="margin-bottom:14px;">' + q.tableHtml + '</div>' : '') +
        (q.figural ? '<div class="figural-prompt-box">' + window.CPNS.renderFigural(q.figural) + '</div>' : '') +
        optsHtml +
        '<div class="explain-box ' + (it.isGood ? 'explain-ok' : 'explain-err') + '">' +
          '<div class="explain-head">' + (q.subtes === 'TKP' ? 'Skor 5: Opsi ' + LETTERS[bestIdx] : 'Kunci: Opsi ' + LETTERS[bestIdx]) + '</div>' +
          '<p class="explain-body">' + escapeHtml(q.explanation).replace(/\n/g, '<br>') + '</p>' +
          (q.whyWrong ? '<div class="explain-why">' + escapeHtml(q.whyWrong) + '</div>' : '') +
        '</div>' +
      '</div>';
    }).join('') : '<div class="card empty-state">Tidak ada soal pada filter ini.</div>';

    container.innerHTML =
      '<section class="subpage-hero">' +
        '<div class="subpage-hero-inner subpage-hero-wide">' +
          '<button type="button" class="back-btn" id="btnBackTryoutHub">← Pilih Mode Tryout</button>' +
          '<h1 class="subpage-title">Hasil ' + escapeHtml(r.mode.title) + '</h1>' +
          '<p class="subpage-desc">Jalur ' + escapeHtml(r.formasi.label) + ' · Durasi ' + formatTime(r.elapsedSec) + '</p>' +
        '</div>' +
      '</section>' +
      '<div class="container content-overlap">' +
        '<div class="result-banner ' + (r.passed ? 'pass' : 'fail') + '">' +
          '<div>' +
            '<div style="font-weight:800;font-size:18px;">' + (r.passed ? 'LOLOS AMBANG BATAS' : 'BELUM LOLOS AMBANG BATAS') + '</div>' +
            '<div style="font-size:13px;color:var(--text-muted);margin-top:2px;">' +
              (isMini ? 'Skor mentah ' + r.totalScore + '/' + r.maxScore + ' diproyeksikan (×5) ke skala 550.' : 'Penilaian standar resmi CAT BKN.') +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
            '<div class="result-total-score">' + r.projectedTotal + ' <span style="font-size:15px;font-weight:600;">/ ' + r.projectedMax + '</span></div>' +
            '<button type="button" class="btn btn-primary" id="btnRetrySame">Ulangi Baru</button>' +
          '</div>' +
        '</div>' +
        '<div class="score-cards">' + subCards + '</div>' +
        weakHtml +
        '<div class="strip-head" style="margin-top:18px;"><h2>Pembahasan Soal</h2></div>' +
        '<div class="pill-group" style="margin-bottom:14px;">' +
          filterPills.map(function (p) {
            return '<button type="button" class="pill' + (reviewFilter === p.id ? ' active' : '') + '" data-rev-filter="' + p.id + '">' + escapeHtml(p.label) + '</button>';
          }).join('') +
        '</div>' +
        reviewCards +
      '</div>';

    document.getElementById('btnRetrySame').addEventListener('click', function () { startSession(r.mode.id); });
    document.getElementById('btnBackTryoutHub').addEventListener('click', function () { lastResult = null; window.CPNS.App.render(); });

    var gotoBtns = container.querySelectorAll('[data-goto-topic]');
    for (var g = 0; g < gotoBtns.length; g++) {
      gotoBtns[g].addEventListener('click', function () {
        window.location.hash = '#/topic/' + this.getAttribute('data-goto-topic') + '/konsep';
      });
    }

    var revBtns = container.querySelectorAll('[data-rev-filter]');
    for (var f = 0; f < revBtns.length; f++) {
      revBtns[f].addEventListener('click', function () {
        reviewFilter = this.getAttribute('data-rev-filter');
        window.CPNS.App.render();
      });
    }
  }

  function render(container) {
    if (activeSession) renderExam(container);
    else if (lastResult) renderResult(container);
    else renderHub(container);
  }

  window.CPNS.Tryout = {
    render: render,
    startSession: startSession,
    isExamActive: isExamActive,
    handleExamKey: handleExamKey,
    clearTimer: clearTimer
  };
})();

/* ============================================================
   SKD Kilat — LocalStorage State Store (100% Free & Offline)
   ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'skd_kilat_state_v1';

  function defaultState() {
    return {
      theme: 'light',
      answers: {},       // { [qId]: { choice: number, mastered: boolean, score: number } }
      readTopics: {},    // { [topicId]: true }
      tryoutHistory: []  // [{ id, date, modeLabel, formasiLabel, total, max, passed, durationSec, subtes }]
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var def = defaultState();
      return {
        theme: parsed.theme || def.theme,
        answers: parsed.answers || {},
        readTopics: parsed.readTopics || {},
        tryoutHistory: Array.isArray(parsed.tryoutHistory) ? parsed.tryoutHistory : []
      };
    } catch (e) {
      return defaultState();
    }
  }

  var state = load();

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota / privacy mode errors gracefully
    }
  }

  function getTheme() {
    return state.theme;
  }

  function setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    persist();
  }

  function markTopicRead(topicId) {
    if (!state.readTopics[topicId]) {
      state.readTopics[topicId] = true;
      persist();
    }
  }

  function isTopicRead(topicId) {
    return !!state.readTopics[topicId];
  }

  function recordDrillAnswer(question, subtes, choiceIdx) {
    var score = 0;
    var mastered = false;
    if (subtes === 'TKP') {
      score = question.scores[choiceIdx];
      mastered = score === 5;
    } else {
      mastered = choiceIdx === question.answer;
      score = mastered ? 5 : 0;
    }
    state.answers[question.id] = {
      choice: choiceIdx,
      mastered: mastered,
      score: score
    };
    persist();
    return state.answers[question.id];
  }

  function getDrillAnswer(qId) {
    return state.answers[qId] || null;
  }

  function resetTopicDrills(topic) {
    for (var i = 0; i < topic.drills.length; i++) {
      delete state.answers[topic.drills[i].id];
    }
    persist();
  }

  function getTopicStats(topic) {
    var total = topic.drills.length;
    var answered = 0;
    var mastered = 0;
    var wrongIds = [];
    for (var i = 0; i < total; i++) {
      var q = topic.drills[i];
      var rec = state.answers[q.id];
      if (rec) {
        answered++;
        if (rec.mastered) {
          mastered++;
        } else {
          wrongIds.push(q.id);
        }
      }
    }
    return {
      total: total,
      answered: answered,
      mastered: mastered,
      wrongIds: wrongIds
    };
  }

  function getSubtesStats(subtes) {
    var topics = window.CPNS.topics;
    var total = 0;
    var answered = 0;
    var mastered = 0;
    var topicCount = 0;
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].subtes !== subtes) continue;
      topicCount++;
      var st = getTopicStats(topics[i]);
      total += st.total;
      answered += st.answered;
      mastered += st.mastered;
    }
    return {
      topicCount: topicCount,
      total: total,
      answered: answered,
      mastered: mastered
    };
  }

  function getOverallStats() {
    var topics = window.CPNS.topics;
    var total = 0;
    var answered = 0;
    var mastered = 0;
    for (var i = 0; i < topics.length; i++) {
      var st = getTopicStats(topics[i]);
      total += st.total;
      answered += st.answered;
      mastered += st.mastered;
    }
    return {
      total: total,
      answered: answered,
      mastered: mastered,
      pct: total ? Math.round((answered / total) * 100) : 0
    };
  }

  function saveTryoutResult(entry) {
    state.tryoutHistory.unshift(entry);
    if (state.tryoutHistory.length > 20) {
      state.tryoutHistory = state.tryoutHistory.slice(0, 20);
    }
    persist();
  }

  function getTryoutHistory() {
    return state.tryoutHistory;
  }

  function clearTryoutHistory() {
    state.tryoutHistory = [];
    persist();
  }

  window.CPNS.Store = {
    getTheme: getTheme,
    setTheme: setTheme,
    markTopicRead: markTopicRead,
    isTopicRead: isTopicRead,
    recordDrillAnswer: recordDrillAnswer,
    getDrillAnswer: getDrillAnswer,
    resetTopicDrills: resetTopicDrills,
    getTopicStats: getTopicStats,
    getSubtesStats: getSubtesStats,
    getOverallStats: getOverallStats,
    saveTryoutResult: saveTryoutResult,
    getTryoutHistory: getTryoutHistory,
    clearTryoutHistory: clearTryoutHistory
  };
})();

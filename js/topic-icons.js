/* ============================================================
   SKD Kilat — 25 Custom Multi-Tone Illustrated Topic Icons
   Soft flat-3D EdTech iconography (no generic outline slop)
   ============================================================ */

(function () {
  'use strict';

  function wrap(bg1, bg2, body) {
    var uid = 'g' + Math.random().toString(36).slice(2, 7);
    return '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">' +
      '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="' + bg1 + '"/>' +
        '<stop offset="100%" stop-color="' + bg2 + '"/>' +
      '</linearGradient></defs>' +
      '<rect x="2" y="2" width="60" height="60" rx="18" fill="url(#' + uid + ')"/>' +
      body +
    '</svg>';
  }

  var ICONS = {
    /* ---- TWK (8) ---- */
    'twk-nasionalisme': function () {
      return wrap('#FFF1F2', '#FFE4E6',
        '<rect x="17" y="13" width="4" height="38" rx="2" fill="#D97706"/>' +
        '<circle cx="19" cy="12" r="3" fill="#F59E0B"/>' +
        '<path d="M21 16 C30 13, 38 19, 48 16 L48 27 C38 30, 30 24, 21 27 Z" fill="#EF4444"/>' +
        '<path d="M21 27 C30 24, 38 30, 48 27 L48 38 C38 41, 30 35, 21 38 Z" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1"/>'
      );
    },
    'twk-integritas': function () {
      return wrap('#ECFDF5', '#D1FAE5',
        '<path d="M32 11 L49 18 V32 C49 43 41.5 50 32 54 C22.5 50 15 43 15 32 V18 Z" fill="#10B981"/>' +
        '<path d="M32 14 L46 20 V32 C46 41 40 47 32 50.5 Z" fill="#059669" opacity="0.35"/>' +
        '<polyline points="24,32 30,38 41,25" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
      );
    },
    'twk-bela-negara': function () {
      return wrap('#ECFEFF', '#CFFAFE',
        '<path d="M32 12 L48 19 V31 C48 42 41 49 32 53 C23 49 16 42 16 31 V19 Z" fill="#0E7490"/>' +
        '<path d="M32 16 L44 21.5 V31 C44 39.5 38.8 45 32 48.5 C25.2 45 20 39.5 20 31 V21.5 Z" fill="#06B6D4"/>' +
        '<polygon points="32,22 34.8,28.2 41.5,28.8 36.4,33.2 38,39.8 32,36.2 26,39.8 27.6,33.2 22.5,28.8 29.2,28.2" fill="#FDE047"/>'
      );
    },
    'twk-pancasila': function () {
      return wrap('#FEF9C3', '#FDE68A',
        '<circle cx="32" cy="32" r="20" fill="#D97706"/>' +
        '<circle cx="32" cy="32" r="16" fill="#F59E0B"/>' +
        '<polygon points="32,18 35.6,26.6 45,27.4 37.8,33.6 40,42.8 32,37.8 24,42.8 26.2,33.6 19,27.4 28.4,26.6" fill="#FEF08A"/>'
      );
    },
    'twk-uud1945': function () {
      return wrap('#FEF2F2', '#FECACA',
        '<rect x="17" y="13" width="30" height="38" rx="5" fill="#B91C1C"/>' +
        '<rect x="21" y="13" width="26" height="38" rx="4" fill="#DC2626"/>' +
        '<rect x="25" y="21" width="18" height="4" rx="2" fill="#FDE68A"/>' +
        '<rect x="27" y="29" width="14" height="3" rx="1.5" fill="#FECACA"/>' +
        '<path d="M37 42 V53 L41 50 L45 53 V42 Z" fill="#F59E0B"/>'
      );
    },
    'twk-nkri': function () {
      return wrap('#E0F2FE', '#BAE6FD',
        '<circle cx="32" cy="32" r="19" fill="#38BDF8"/>' +
        '<path d="M18 29 C22 25, 27 25, 29 30 C27 33, 22 34, 19 32 Z" fill="#4ADE80"/>' +
        '<path d="M31 24 C36 22, 43 24, 45 29 C42 33, 37 32, 34 30 Z" fill="#22C55E"/>' +
        '<path d="M27 36 C33 34, 42 36, 46 41 C41 46, 31 46, 26 41 Z" fill="#4ADE80"/>' +
        '<circle cx="32" cy="32" r="19" fill="none" stroke="#0284C7" stroke-width="2" opacity="0.35"/>'
      );
    },
    'twk-bhinneka': function () {
      return wrap('#FFF7ED', '#FFEDD5',
        '<circle cx="24" cy="28" r="10" fill="#F97316" opacity="0.88"/>' +
        '<circle cx="40" cy="28" r="10" fill="#0EA5E9" opacity="0.85"/>' +
        '<circle cx="32" cy="39" r="10" fill="#10B981" opacity="0.88"/>' +
        '<circle cx="32" cy="32" r="4.5" fill="#FFFFFF"/>'
      );
    },
    'twk-bahasa': function () {
      return wrap('#FEE2E2', '#FECDD3',
        '<rect x="16" y="12" width="32" height="40" rx="6" fill="#E11D48"/>' +
        '<rect x="20" y="12" width="28" height="40" rx="5" fill="#F43F5E"/>' +
        '<circle cx="34" cy="28" r="9.5" fill="#FFFFFF"/>' +
        '<path d="M24.5 28 A9.5 9.5 0 0 1 43.5 28 Z" fill="#DC2626"/>' +
        '<rect x="25" y="42" width="18" height="3.5" rx="1.75" fill="#FFE4E6"/>'
      );
    },

    /* ---- TIU (11) ---- */
    'tiu-silogisme': function () {
      return wrap('#EFF6FF', '#DBEAFE',
        '<circle cx="25" cy="32" r="13" fill="#3B82F6" opacity="0.82"/>' +
        '<circle cx="39" cy="32" r="13" fill="#06B6D4" opacity="0.82"/>' +
        '<path d="M32 21 A13 13 0 0 1 32 43 A13 13 0 0 1 32 21 Z" fill="#1D4ED8"/>'
      );
    },
    'tiu-induktif': function () {
      return wrap('#FEF3C7', '#FDE68A',
        '<circle cx="32" cy="27" r="12" fill="#F59E0B"/>' +
        '<circle cx="28" cy="23" r="3.5" fill="#FEF3C7" opacity="0.7"/>' +
        '<rect x="26" y="39" width="12" height="5" rx="2" fill="#64748B"/>' +
        '<rect x="28" y="45" width="8" height="4" rx="2" fill="#94A3B8"/>' +
        '<line x1="32" y1="10" x2="32" y2="13" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>' +
        '<line x1="16" y1="27" x2="13" y2="27" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>' +
        '<line x1="51" y1="27" x2="48" y2="27" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>'
      );
    },
    'tiu-analitis': function () {
      return wrap('#E0E7FF', '#C7D2FE',
        '<rect x="14" y="34" width="11" height="16" rx="3" fill="#6366F1"/>' +
        '<rect x="26.5" y="24" width="11" height="26" rx="3" fill="#4F46E5"/>' +
        '<rect x="39" y="30" width="11" height="20" rx="3" fill="#818CF8"/>' +
        '<polygon points="32,12 33.9,16.2 38.5,16.7 35,19.8 36,24.3 32,22 28,24.3 29,19.8 25.5,16.7 30.1,16.2" fill="#F59E0B"/>'
      );
    },
    'tiu-berhitung': function () {
      return wrap('#DBEAFE', '#BFDBFE',
        '<rect x="15" y="12" width="28" height="38" rx="6" fill="#2563EB"/>' +
        '<rect x="19" y="16" width="20" height="9" rx="2.5" fill="#93C5FD"/>' +
        '<circle cx="22" cy="32" r="2.5" fill="#EFF6FF"/>' +
        '<circle cx="29" cy="32" r="2.5" fill="#EFF6FF"/>' +
        '<circle cx="36" cy="32" r="2.5" fill="#EFF6FF"/>' +
        '<circle cx="22" cy="40" r="2.5" fill="#EFF6FF"/>' +
        '<circle cx="29" cy="40" r="2.5" fill="#EFF6FF"/>' +
        '<circle cx="43" cy="42" r="10" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2"/>' +
        '<text x="43" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif">%</text>'
      );
    },
    'tiu-deret': function () {
      return wrap('#FEF3C7', '#FED7AA',
        '<rect x="14" y="38" width="8" height="12" rx="2.5" fill="#FDBA74"/>' +
        '<rect x="24" y="31" width="8" height="19" rx="2.5" fill="#FB923C"/>' +
        '<rect x="34" y="23" width="8" height="27" rx="2.5" fill="#F97316"/>' +
        '<rect x="44" y="15" width="8" height="35" rx="2.5" fill="#EA580C"/>' +
        '<path d="M16 32 L38 14 M32 14 H38 V20" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
      );
    },
    'tiu-perbandingan': function () {
      return wrap('#F0FDFA', '#CCFBF1',
        '<rect x="30" y="16" width="4" height="32" rx="2" fill="#0F766E"/>' +
        '<rect x="22" y="46" width="20" height="4.5" rx="2.2" fill="#0D9488"/>' +
        '<line x1="15" y1="22" x2="49" y2="22" stroke="#14B8A6" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="18" cy="34" r="7.5" fill="#F59E0B"/>' +
        '<circle cx="46" cy="31" r="7.5" fill="#0EA5E9"/>' +
        '<text x="18" y="37.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif">X</text>' +
        '<text x="46" y="34.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF" font-family="Plus Jakarta Sans,sans-serif">Y</text>'
      );
    },
    'tiu-cerita': function () {
      return wrap('#FFF7ED', '#FDE68A',
        '<circle cx="32" cy="34" r="16" fill="#F59E0B"/>' +
        '<circle cx="32" cy="34" r="12.5" fill="#FFFFFF"/>' +
        '<rect x="28" y="12" width="8" height="4" rx="2" fill="#B45309"/>' +
        '<polyline points="32,26 32,34 38,37" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      );
    },
    'tiu-tabel': function () {
      return wrap('#ECFDF5', '#BBF7D0',
        '<rect x="13" y="15" width="38" height="34" rx="6" fill="#FFFFFF" stroke="#10B981" stroke-width="2.5"/>' +
        '<path d="M13 24 H51" stroke="#10B981" stroke-width="2.5"/>' +
        '<rect x="14" y="16" width="36" height="8" rx="4" fill="#10B981"/>' +
        '<line x1="27" y1="24" x2="27" y2="49" stroke="#A7F3D0" stroke-width="2"/>' +
        '<line x1="39" y1="24" x2="39" y2="49" stroke="#A7F3D0" stroke-width="2"/>' +
        '<line x1="14" y1="36" x2="50" y2="36" stroke="#A7F3D0" stroke-width="2"/>'
      );
    },
    'tiu-figural-serial': function () {
      return wrap('#F3E8FF', '#E9D5FF',
        '<circle cx="19" cy="32" r="7" fill="#A855F7"/>' +
        '<rect x="27" y="25" width="13" height="13" rx="2.5" fill="#7C3AED"/>' +
        '<polygon points="48,24 55,38 41,38" fill="#EC4899"/>'
      );
    },
    'tiu-figural-analogi': function () {
      return wrap('#FDF2F8', '#FCE7F3',
        '<rect x="12" y="21" width="16" height="22" rx="5" fill="#EC4899"/>' +
        '<rect x="36" y="21" width="16" height="22" rx="5" fill="#8B5CF6"/>' +
        '<path d="M29 32 H35 M33 29 L36 32 L33 35" fill="none" stroke="#BE185D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="20" cy="32" r="4" fill="#FFFFFF"/>' +
        '<rect x="40.5" y="28.5" width="7" height="7" rx="1.5" fill="#FFFFFF"/>'
      );
    },
    'tiu-figural-matriks': function () {
      return wrap('#EEF2FF', '#DDD6FE',
        '<rect x="14" y="14" width="10" height="10" rx="2.5" fill="#6366F1"/>' +
        '<rect x="27" y="14" width="10" height="10" rx="2.5" fill="#818CF8"/>' +
        '<rect x="40" y="14" width="10" height="10" rx="2.5" fill="#A5B4FC"/>' +
        '<rect x="14" y="27" width="10" height="10" rx="2.5" fill="#818CF8"/>' +
        '<rect x="27" y="27" width="10" height="10" rx="2.5" fill="#6366F1"/>' +
        '<rect x="40" y="27" width="10" height="10" rx="2.5" fill="#818CF8"/>' +
        '<rect x="14" y="40" width="10" height="10" rx="2.5" fill="#A5B4FC"/>' +
        '<rect x="27" y="40" width="10" height="10" rx="2.5" fill="#818CF8"/>' +
        '<rect x="40" y="40" width="10" height="10" rx="2.5" fill="#F59E0B"/>'
      );
    },

    /* ---- TKP (6) ---- */
    'tkp-pelayanan': function () {
      return wrap('#FFF1F2', '#FFE4E6',
        '<path d="M15 22 C15 16 20 13 32 13 C44 13 49 16 49 22 V35 C49 41 44 44 33 44 L23 51 V44 C18 43 15 40 15 35 Z" fill="#FB7185"/>' +
        '<path d="M32 36 C32 36 23 30.5 23 25.5 C23 22.8 25.2 21 27.6 21 C29.4 21 31 22 32 23.5 C33 22 34.6 21 36.4 21 C38.8 21 41 22.8 41 25.5 C41 30.5 32 36 32 36 Z" fill="#FFFFFF"/>'
      );
    },
    'tkp-jejaring': function () {
      return wrap('#FEF3C7', '#FDE68A',
        '<line x1="22" y1="24" x2="42" y2="24" stroke="#D97706" stroke-width="3"/>' +
        '<line x1="22" y1="24" x2="32" y2="42" stroke="#D97706" stroke-width="3"/>' +
        '<line x1="42" y1="24" x2="32" y2="42" stroke="#D97706" stroke-width="3"/>' +
        '<circle cx="22" cy="24" r="7" fill="#F59E0B"/>' +
        '<circle cx="42" cy="24" r="7" fill="#EA580C"/>' +
        '<circle cx="32" cy="42" r="7.5" fill="#0EA5E9"/>'
      );
    },
    'tkp-sosbud': function () {
      return wrap('#F5F3FF', '#EDE9FE',
        '<path d="M16 46 H48 L45 36 H19 Z" fill="#A78BFA"/>' +
        '<path d="M21 36 H43 L40 27 H24 Z" fill="#8B5CF6"/>' +
        '<path d="M26 27 H38 L32 15 Z" fill="#6D28D9"/>' +
        '<rect x="29" y="38" width="6" height="8" rx="3" fill="#EDE9FE"/>'
      );
    },
    'tkp-tik': function () {
      return wrap('#E0F2FE', '#BAE6FD',
        '<rect x="14" y="16" width="36" height="24" rx="4" fill="#0284C7"/>' +
        '<rect x="17.5" y="19.5" width="29" height="17" rx="2" fill="#38BDF8"/>' +
        '<path d="M10 43 H54 L50 47 H14 Z" fill="#0369A1"/>' +
        '<polyline points="26,28 30,32 38,24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      );
    },
    'tkp-profesionalisme': function () {
      return wrap('#EDE9FE', '#DDD6FE',
        '<circle cx="32" cy="32" r="18" fill="#7C3AED"/>' +
        '<circle cx="32" cy="32" r="12" fill="#FFFFFF"/>' +
        '<circle cx="32" cy="32" r="6" fill="#F59E0B"/>' +
        '<line x1="46" y1="18" x2="34" y2="30" stroke="#1E1B4B" stroke-width="3" stroke-linecap="round"/>'
      );
    },
    'tkp-antiradikalisme': function () {
      return wrap('#ECFDF5', '#A7F3D0',
        '<path d="M32 12 L48 18 V32 C48 42.5 41 49.5 32 53 C23 49.5 16 42.5 16 32 V18 Z" fill="#0D9488"/>' +
        '<circle cx="32" cy="31" r="9.5" fill="#CCFBF1"/>' +
        '<path d="M27.5 31.5 L30.8 34.8 L37.2 27.5" fill="none" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
      );
    },

    /* ---- Utility / Quick Tile Icons ---- */
    'util-all': function () {
      return wrap('#F1F5F9', '#E2E8F0',
        '<rect x="16" y="16" width="13" height="13" rx="4" fill="#334155"/>' +
        '<rect x="35" y="16" width="13" height="13" rx="4" fill="#64748B"/>' +
        '<rect x="16" y="35" width="13" height="13" rx="4" fill="#94A3B8"/>' +
        '<rect x="35" y="35" width="13" height="13" rx="4" fill="#CBD5E1"/>'
      );
    },
    'util-tryout-sub': function () {
      return wrap('#E0F2FE', '#BAE6FD',
        '<circle cx="32" cy="33" r="16" fill="#0284C7"/>' +
        '<circle cx="32" cy="33" r="12" fill="#FFFFFF"/>' +
        '<polyline points="32,25 32,33 38,36" fill="none" stroke="#0284C7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="28" y="12" width="8" height="4" rx="2" fill="#0369A1"/>'
      );
    }
  };

  function getTopicIcon(id) {
    if (ICONS[id]) return ICONS[id]();
    return ICONS['util-all']();
  }

  window.CPNS.getTopicIcon = getTopicIcon;
})();

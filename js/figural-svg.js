/* ============================================================
   SKD Kilat — Crisp Procedural Inline SVG Engine for TIU Figural
   Supports single tiles, sequences, analogies (A->B :: C->?),
   and 3x3 matrices without external images.
   ============================================================ */

(function () {
  'use strict';

  function fillAttr(mode) {
    if (mode === 'solid') return 'var(--fig-fill)';
    if (mode === 'accent') return 'var(--fig-accent)';
    if (mode === 'muted') return 'var(--fig-muted)';
    return 'none';
  }

  function regularPolygonPoints(cx, cy, r, sides, startDeg) {
    var pts = [];
    var offset = (startDeg === undefined ? -90 : startDeg) * Math.PI / 180;
    for (var i = 0; i < sides; i++) {
      var a = offset + (i * 2 * Math.PI / sides);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  function starPoints(cx, cy, outerR, innerR, points) {
    var pts = [];
    var step = Math.PI / points;
    var start = -Math.PI / 2;
    for (var i = 0; i < points * 2; i++) {
      var r = i % 2 === 0 ? outerR : innerR;
      var a = start + i * step;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  function renderItem(it) {
    var x = it.x === undefined ? 50 : it.x;
    var y = it.y === undefined ? 50 : it.y;
    var s = it.size === undefined ? 26 : it.size;
    var rot = it.rot || 0;
    var sw = it.sw || 3;
    var stroke = it.stroke || 'var(--fig-stroke)';
    var fill = fillAttr(it.fill);
    var transform = rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '';

    switch (it.shape) {
      case 'circle':
        return '<circle cx="' + x + '" cy="' + y + '" r="' + s + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + transform + '/>';

      case 'dot':
        return '<circle cx="' + x + '" cy="' + y + '" r="' + (it.size || 6) + '" fill="' + (it.fill === 'none' ? 'var(--fig-tile-bg)' : fillAttr(it.fill || 'solid')) + '" stroke="' + stroke + '" stroke-width="' + (it.sw || 2.5) + '"/>';

      case 'square':
        return '<rect x="' + (x - s) + '" y="' + (y - s) + '" width="' + (s * 2) + '" height="' + (s * 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + transform + '/>';

      case 'diamond':
        return '<polygon points="' + x + ',' + (y - s) + ' ' + (x + s) + ',' + y + ' ' + x + ',' + (y + s) + ' ' + (x - s) + ',' + y + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + transform + '/>';

      case 'triangle':
        return '<polygon points="' + regularPolygonPoints(x, y, s, 3, -90) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"' + transform + '/>';

      case 'pentagon':
        return '<polygon points="' + regularPolygonPoints(x, y, s, 5, -90) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"' + transform + '/>';

      case 'hexagon':
        return '<polygon points="' + regularPolygonPoints(x, y, s, 6, -90) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"' + transform + '/>';

      case 'star':
        return '<polygon points="' + starPoints(x, y, s, s * 0.44, 5) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"' + transform + '/>';

      case 'plus': {
        var arm = s * 0.85;
        return '<g' + transform + ' stroke="' + stroke + '" stroke-width="' + (sw + 1.5) + '" stroke-linecap="round">' +
          '<line x1="' + (x - arm) + '" y1="' + y + '" x2="' + (x + arm) + '" y2="' + y + '"/>' +
          '<line x1="' + x + '" y1="' + (y - arm) + '" x2="' + x + '" y2="' + (y + arm) + '"/>' +
          '</g>';
      }

      case 'cross': {
        var c = s * 0.72;
        return '<g' + transform + ' stroke="' + stroke + '" stroke-width="' + (sw + 1.2) + '" stroke-linecap="round">' +
          '<line x1="' + (x - c) + '" y1="' + (y - c) + '" x2="' + (x + c) + '" y2="' + (y + c) + '"/>' +
          '<line x1="' + (x + c) + '" y1="' + (y - c) + '" x2="' + (x - c) + '" y2="' + (y + c) + '"/>' +
          '</g>';
      }

      case 'arrow': {
        // Points UP at rot=0
        var topY = y - s;
        var botY = y + s;
        var head = s * 0.48;
        return '<g' + transform + ' stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
          '<line x1="' + x + '" y1="' + botY + '" x2="' + x + '" y2="' + topY + '"/>' +
          '<polyline points="' + (x - head) + ',' + (topY + head) + ' ' + x + ',' + topY + ' ' + (x + head) + ',' + (topY + head) + '"/>' +
          '</g>';
      }

      case 'hand': {
        // Clock-like hand from center UP at rot=0 with optional tip dot
        var tipY = y - s;
        return '<g' + transform + '>' +
          '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + tipY + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round"/>' +
          '<circle cx="' + x + '" cy="' + tipY + '" r="4.5" fill="' + fillAttr(it.fill || 'solid') + '" stroke="' + stroke + '" stroke-width="2"/>' +
          '</g>';
      }

      case 'halfCircle': {
        // Top semicircle shaded at rot=0
        return '<g' + transform + '>' +
          '<circle cx="' + x + '" cy="' + y + '" r="' + s + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
          '<path d="M ' + (x - s) + ' ' + y + ' A ' + s + ' ' + s + ' 0 0 1 ' + (x + s) + ' ' + y + ' Z" fill="' + fillAttr(it.fill || 'solid') + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
          '</g>';
      }

      case 'Lshape': {
        // L shape centered, vertical bar on left, horizontal foot on bottom-right at rot=0
        var h = s;
        return '<polyline points="' + (x - h * 0.6) + ',' + (y - h) + ' ' + (x - h * 0.6) + ',' + (y + h * 0.7) + ' ' + (x + h * 0.8) + ',' + (y + h * 0.7) + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw + 2) + '" stroke-linecap="round" stroke-linejoin="round"' + transform + '/>';
      }

      case 'line': {
        var x1 = it.x1 !== undefined ? it.x1 : x - s;
        var y1 = it.y1 !== undefined ? it.y1 : y;
        var x2 = it.x2 !== undefined ? it.x2 : x + s;
        var y2 = it.y2 !== undefined ? it.y2 : y;
        return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round"' + transform + '/>';
      }

      case 'quadSquare': {
        // 2x2 subdivided square. it.quads = [TL, TR, BR, BL] each 0 (empty), 1 (solid), 2 (accent)
        var q = it.quads || [0, 0, 0, 0];
        var half = s;
        var coords = [
          [x - half, y - half],
          [x, y - half],
          [x, y],
          [x - half, y]
        ];
        var out = '<g' + transform + '>';
        for (var i = 0; i < 4; i++) {
          var qf = q[i] === 1 ? 'var(--fig-fill)' : (q[i] === 2 ? 'var(--fig-accent)' : 'none');
          out += '<rect x="' + coords[i][0] + '" y="' + coords[i][1] + '" width="' + half + '" height="' + half + '" fill="' + qf + '" stroke="' + stroke + '" stroke-width="' + (sw - 0.5) + '"/>';
        }
        out += '</g>';
        return out;
      }

      case 'grid3': {
        // 3x3 mini-grid inside tile. it.cells = array of indices 0..8 to fill; it.style = 'dot' | 'square'
        var cells = it.cells || [];
        var cellSize = 22;
        var startX = 17;
        var startY = 17;
        var g = '<g>';
        for (var r = 0; r < 3; r++) {
          for (var c2 = 0; c2 < 3; c2++) {
            var idx = r * 3 + c2;
            var cx = startX + c2 * cellSize;
            var cy = startY + r * cellSize;
            var active = cells.indexOf(idx) !== -1;
            g += '<rect x="' + cx + '" y="' + cy + '" width="' + cellSize + '" height="' + cellSize + '" fill="' + (active && it.style !== 'dot' ? fillAttr(it.fill || 'solid') : 'none') + '" stroke="var(--border-strong)" stroke-width="1.5"/>';
            if (active && it.style === 'dot') {
              g += '<circle cx="' + (cx + cellSize / 2) + '" cy="' + (cy + cellSize / 2) + '" r="6" fill="' + fillAttr(it.fill || 'solid') + '"/>';
            }
          }
        }
        g += '</g>';
        return g;
      }

      case 'bars': {
        // Vertical parallel bars (it.count)
        var n = it.count || 1;
        var gap = 12;
        var totalW = (n - 1) * gap;
        var bx0 = x - totalW / 2;
        var bOut = '<g' + transform + '>';
        for (var k = 0; k < n; k++) {
          var bx = bx0 + k * gap;
          bOut += '<line x1="' + bx + '" y1="' + (y - s) + '" x2="' + bx + '" y2="' + (y + s) + '" stroke="' + stroke + '" stroke-width="' + (sw + 0.5) + '" stroke-linecap="round"/>';
        }
        bOut += '</g>';
        return bOut;
      }

      case 'dotsRow': {
        // n dots arranged in a tidy cluster/row
        var count = it.count || 1;
        var positions = {
          1: [[50, 50]],
          2: [[34, 50], [66, 50]],
          3: [[50, 32], [33, 64], [67, 64]],
          4: [[34, 34], [66, 34], [34, 66], [66, 66]],
          5: [[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]],
          6: [[30, 30], [50, 30], [70, 30], [30, 70], [50, 70], [70, 70]]
        }[count] || [[50, 50]];
        var dOut = '<g>';
        for (var d = 0; d < positions.length; d++) {
          dOut += '<circle cx="' + positions[d][0] + '" cy="' + positions[d][1] + '" r="' + (it.r || 6.5) + '" fill="' + fillAttr(it.fill || 'solid') + '" stroke="' + stroke + '" stroke-width="2"/>';
        }
        dOut += '</g>';
        return dOut;
      }

      default:
        return '';
    }
  }

  function renderTileContent(tile, ox, oy, scale) {
    var s = scale || 1;
    var out = '<g transform="translate(' + ox + ',' + oy + ') scale(' + s + ')">';
    out += '<rect x="2" y="2" width="96" height="96" rx="10" fill="var(--fig-tile-bg)" stroke="var(--border-strong)" stroke-width="2"/>';
    if (tile && tile.questionMark) {
      out += '<text x="50" y="64" text-anchor="middle" font-size="40" font-weight="800" fill="var(--fig-accent)" font-family="Plus Jakarta Sans, sans-serif">?</text>';
    } else if (tile && tile.items) {
      for (var i = 0; i < tile.items.length; i++) {
        out += renderItem(tile.items[i]);
      }
    }
    out += '</g>';
    return out;
  }

  function renderFigural(spec) {
    if (!spec) return '';

    if (spec.type === 'tile') {
      return '<svg viewBox="0 0 100 100" role="img" aria-label="' + (spec.alt || 'Gambar pola') + '">' +
        renderTileContent(spec, 0, 0, 1) +
        '</svg>';
    }

    if (spec.type === 'sequence') {
      var tiles = spec.tiles.concat([{ questionMark: true }]);
      var tileW = 86;
      var gap = 22;
      var pad = 6;
      var totalW = pad * 2 + tiles.length * tileW + (tiles.length - 1) * gap;
      var totalH = pad * 2 + tileW;
      var svg = '<svg viewBox="0 0 ' + totalW + ' ' + totalH + '" width="' + Math.min(totalW, 560) + '" role="img" aria-label="Deret gambar figural">';
      for (var i = 0; i < tiles.length; i++) {
        var x = pad + i * (tileW + gap);
        svg += renderTileContent(tiles[i], x, pad, tileW / 100);
        if (i < tiles.length - 1) {
          var ax = x + tileW + 4;
          var ay = pad + tileW / 2;
          svg += '<path d="M ' + ax + ' ' + ay + ' L ' + (ax + 12) + ' ' + ay + ' M ' + (ax + 8) + ' ' + (ay - 4) + ' L ' + (ax + 13) + ' ' + ay + ' L ' + (ax + 8) + ' ' + (ay + 4) + '" fill="none" stroke="var(--text-subtle)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
        }
      }
      svg += '</svg>';
      return svg;
    }

    if (spec.type === 'analogy') {
      // [A] -> [B]   ::   [C] -> [?]
      var tw = 88;
      var padA = 6;
      var svgA = '<svg viewBox="0 0 468 100" width="468" role="img" aria-label="Analogi gambar figural">';
      svgA += renderTileContent(spec.a, padA, padA, tw / 100);
      svgA += '<text x="108" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="var(--text-subtle)">→</text>';
      svgA += renderTileContent(spec.b, 122, padA, tw / 100);
      svgA += '<text x="234" y="58" text-anchor="middle" font-size="22" font-weight="800" fill="var(--fig-accent)">::</text>';
      svgA += renderTileContent(spec.c, 258, padA, tw / 100);
      svgA += '<text x="360" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="var(--text-subtle)">→</text>';
      svgA += renderTileContent({ questionMark: true }, 374, padA, tw / 100);
      svgA += '</svg>';
      return svgA;
    }

    if (spec.type === 'matrix') {
      // 3x3 matrix (8 cells + '?')
      var cellW = 86;
      var gapM = 10;
      var padM = 8;
      var dim = padM * 2 + cellW * 3 + gapM * 2;
      var cellsM = spec.cells.slice(0, 8).concat([{ questionMark: true }]);
      var svgM = '<svg viewBox="0 0 ' + dim + ' ' + dim + '" width="' + Math.min(dim, 290) + '" role="img" aria-label="Matriks figural 3x3">';
      for (var idx = 0; idx < 9; idx++) {
        var r = Math.floor(idx / 3);
        var c = idx % 3;
        var mx = padM + c * (cellW + gapM);
        var my = padM + r * (cellW + gapM);
        svgM += renderTileContent(cellsM[idx], mx, my, cellW / 100);
      }
      svgM += '</svg>';
      return svgM;
    }

    return '';
  }

  window.CPNS.renderFigural = renderFigural;
})();

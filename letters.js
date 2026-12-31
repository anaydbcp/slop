// Slop Block: a chunky one-stroke lettering with clipped corners.
// Inspired by the lettering in City Drive, redrawn from scratch.
//
// Rules every glyph follows, so the set stays tidy:
// - Grid is 6 units high. Every letter sits on y = 0 (top) to y = 6 (baseline).
// - Most letters are 4 wide; I is 0, M and W are 5.2, E F L are 3.6.
// - Corners that would be round are clipped by exactly 1 unit; all others are square.
// - Every corner is drawn inside one continuous stroke, so no corner is ever notched.
// Each glyph is [width, ...strokes]. A trailing " z" closes a stroke. Lowercase draws as uppercase.
const G = {
  A: [4, '0,6 0,1 1,0 3,0 4,1 4,6', '0,3.4 4,3.4'],
  B: [4, '0,3 3,3 4,4 4,5 3,6 0,6 0,0 3,0 4,1 4,2 3,3'],
  C: [4, '4,0 1,0 0,1 0,5 1,6 4,6'],
  D: [4, '0,0 3,0 4,1 4,5 3,6 0,6 z'],
  E: [3.6, '3.6,0 0,0 0,6 3.6,6', '0,3 3,3'],
  F: [3.6, '3.6,0 0,0 0,6', '0,3 3,3'],
  G: [4, '4,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3 2.2,3'],
  H: [4, '0,0 0,6', '4,0 4,6', '0,3 4,3'],
  I: [0, '0,0 0,6'],
  J: [4, '4,0 4,5 3,6 1,6 0,5 0,4'],
  K: [4, '0,0 0,6', '4,0 1,3 4,6', '0,3 1,3'],
  L: [3.6, '0,0 0,6 3.6,6'],
  M: [5.2, '0,6 0,1 1,0 1.6,0 2.6,1 2.6,3.4', '2.6,1 3.6,0 4.2,0 5.2,1 5.2,6'],
  N: [4, '0,6 0,0 4,6 4,0'],
  O: [4, '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 z'],
  P: [4, '0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4'],
  Q: [4, '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 z', '2.4,4.4 4,6'],
  R: [4, '0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4', '2.4,3.4 4,5 4,6'],
  S: [4, '4,0 1,0 0,1 0,2 1,3 3,3 4,4 4,5 3,6 0,6'],
  T: [4, '0,0 4,0', '2,0 2,6'],
  U: [4, '0,0 0,5 1,6 3,6 4,5 4,0'],
  V: [4, '0,0 0,3 1.4,6 2.6,6 4,3 4,0'],
  W: [5.2, '0,0 0,5 1,6 1.6,6 2.6,5 2.6,2.6', '2.6,5 3.6,6 4.2,6 5.2,5 5.2,0'],
  X: [4, '0,0 4,6', '4,0 0,6'],
  Y: [4, '0,0 0,1.4 2,3.4 4,1.4 4,0', '2,3.4 2,6'],
  Z: [4, '0,0 4,0 4,1 0,5 0,6 4,6'],
  0: [4, '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 z'],
  1: [3, '0,1 1.5,0 1.5,6', '0,6 3,6'],
  2: [4, '0,1 1,0 3,0 4,1 4,2 0,5 0,6 4,6'],
  3: [4, '0,0 3,0 4,1 4,2 3,3 1.2,3', '3,3 4,4 4,5 3,6 0,6'],
  4: [4, '3,6 3,0 0,4 4,4'],
  5: [4, '4,0 0,0 0,2.6 3,2.6 4,3.6 4,5 3,6 0,6'],
  6: [4, '4,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3.6 3,2.6 0,2.6'],
  7: [4, '0,0 4,0 4,1 2,4 2,6'],
  8: [4, '1,0 3,0 4,1 4,2 3,3 1,3 0,2 0,1 z', '1,3 3,3 4,4 4,5 3,6 1,6 0,5 0,4 z'],
  9: [4, '0,6 3,6 4,5 4,1 3,0 1,0 0,1 0,2.4 1,3.4 4,3.4'],
  '.': [0, '0,4.4 0,6'],
  ',': [.4, '.4,4.4 .4,6 0,7'],
  '!': [0, '0,0 0,3.2', '0,4.4 0,6'],
  '?': [4, '0,1 1,0 3,0 4,1 4,2 3,3 2,3 2,3.4', '2,4.4 2,6'],
  "'": [0, '0,0 0,1.6'],
  ':': [0, '0,1 0,2.6', '0,4.4 0,6'],
  '-': [2.4, '0,3 2.4,3'],
  '+': [3.2, '0,3 3.2,3', '1.6,1.4 1.6,4.6'],
  '/': [3, '0,6 3,0'],
  '&': [4.4, '4.4,6 1,2.4 1,1 2,0 2.8,0 3.6,1 3.6,1.8 0,4.2 0,5 1,6 2.6,6 4.4,4'],
  ' ': [3],
};

// Letters with open sides look too far from their neighbours, so they sit a little closer.
// [left, right] change to the gap, in grid units.
const SIDE = {
  C: [0, -.6], E: [0, -.4], F: [0, -1], K: [0, -.3], L: [0, -1.2], T: [-.8, -.8], J: [-.6, 0], P: [0, -.4], R: [0, -.2],
  V: [-.5, -.5], Y: [-.5, -.5], X: [-.3, -.3], 7: [0, -.6], 4: [-.2, 0],
  '.': [0, .2], '!': [0, .2],
};
const GAP = 3;

/** Text as one SVG path starting at x = 0, and its width in grid units. */
export function letters(text) {
  const chars = [...String(text).toUpperCase()].filter((c) => G[c]);
  let x = 0, d = '';
  chars.forEach((ch, i) => {
    const g = G[ch];
    for (const s of g.slice(1)) {
      d += 'M' + s.replace(' z', 'Z').replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, a, b) => `${+(+a + x).toFixed(2)} ${b} `);
    }
    const next = chars[i + 1];
    if (!next) { x += g[0]; return; }
    if (ch === ' ' || next === ' ') { x += g[0] + (ch === ' ' ? 0 : GAP); return; }
    x += g[0] + GAP + (SIDE[ch]?.[1] ?? 0) + (SIDE[next]?.[0] ?? 0);
  });
  return { d: d.trim(), w: Math.max(0, x) };
}

const FACE_W = 1.6;   // stroke width of the letters
const EDGE_W = 2.8;   // outline, 0.6 beyond the letter on each side
const DROP = .7;      // how far the outline's shadow drops below
const PAD = EDGE_W / 2;

/** A whole SVG string for one line of lettering, `size` px tall. */
export function svg(text, { size = 48, face = '#fff4e0', edge = '#1d1b2e', outline = true } = {}) {
  const { d, w } = letters(text);
  const x0 = -PAD, y0 = -PAD - .2, W = w + PAD * 2, H = 6 + PAD * 2 + DROP + 1.2; // 1.2 leaves room for a comma tail
  const stroke = (c, sw, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linejoin="miter" stroke-miterlimit="1.5"${extra}/>`;
  const back = outline ? stroke(edge, EDGE_W, ` transform="translate(0 ${DROP})"`) + stroke(edge, EDGE_W) : '';
  const label = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${W.toFixed(2)} ${H.toFixed(2)}" width="${(size * W / H).toFixed(1)}" height="${size}" role="img" aria-label="${label}">${back}${stroke(face, FACE_W)}</svg>`;
}

// In a page: every element with data-letters is redrawn in this lettering.
// Optional data-face, data-edge and data-outline="off" change the colours.
if (typeof document !== 'undefined') {
  const draw = () => document.querySelectorAll('[data-letters]').forEach((el) => {
    const text = el.dataset.letters || el.textContent.trim();
    el.dataset.letters = text;
    const size = parseFloat(getComputedStyle(el).fontSize) * 1.4;
    el.innerHTML = svg(text, {
      size,
      face: el.dataset.face || getComputedStyle(el).color,
      edge: el.dataset.edge || '#1d1b2e',
      outline: el.dataset.outline !== 'off',
    });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
}

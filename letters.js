// Slop Block: a chunky one-stroke lettering with clipped corners.
// Inspired by the lettering in City Drive, redrawn from scratch with even corners and simpler shapes.
// Each glyph is [width, ...strokes] on a grid 6 units high. A trailing " z" closes a stroke.
// Lowercase is drawn as uppercase.
const G = {
  A: [4, '0,6 0,1 1,0 3,0 4,1 4,6', '0,3.4 4,3.4'],
  B: [4, '0,6 0,0 2.9,0 3.8,.9 3.8,2 2.8,3 0,3', '2.8,3 4,4 4,5 3,6 0,6'],
  C: [4, '4,0 1,0 0,1 0,5 1,6 4,6'],
  D: [4, '0,0 3,0 4,1 4,5 3,6 0,6 z'],
  E: [3.8, '3.8,0 0,0 0,6 3.8,6', '0,3 3,3'],
  F: [3.8, '3.8,0 0,0 0,6', '0,3 3,3'],
  G: [4, '4,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3 2.2,3'],
  H: [4, '0,0 0,6', '4,0 4,6', '0,3 4,3'],
  I: [0, '0,0 0,6'],
  J: [4, '4,0 4,5 3,6 1,6 0,5 0,4.3'],
  K: [4, '0,0 0,6', '4,0 1.2,3 0,3', '1.2,3 4,6'],
  L: [3.6, '0,0 0,6 3.6,6'],
  M: [5, '0,6 0,0 2.5,3 5,0 5,6'],
  N: [4, '0,6 0,0 4,6 4,0'],
  O: [4, '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 z'],
  P: [4, '0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4'],
  Q: [4, '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 z', '2.6,4.6 4.2,6.2'],
  R: [4, '0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4', '2.2,3.4 4,6'],
  S: [4, '4,1 3,0 1,0 0,1 0,2 1,3 3,3 4,4 4,5 3,6 1,6 0,5'],
  T: [4, '0,0 4,0', '2,0 2,6'],
  U: [4, '0,0 0,5 1,6 3,6 4,5 4,0'],
  V: [4, '0,0 2,6 4,0'],
  W: [5.6, '0,0 1.4,6 2.8,1.6 4.2,6 5.6,0'],
  X: [4, '0,0 4,6', '4,0 0,6'],
  Y: [4, '0,0 2,3 4,0', '2,3 2,6'],
  Z: [4, '0,0 4,0 0,6 4,6'],
  0: [4, '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 z', '2.9,1.5 1.1,4.5'],
  1: [3, '0,1.2 1.5,0 1.5,6', '0,6 3,6'],
  2: [4, '0,1 1,0 3,0 4,1 4,2 0,6 4,6'],
  3: [4, '0,0 4,0 2,2.6 3,2.6 4,3.6 4,5 3,6 0,6'],
  4: [4, '3,6 3,0 0,4.2 4,4.2'],
  5: [4, '4,0 0,0 0,2.6 3,2.6 4,3.6 4,5 3,6 0,6'],
  6: [4, '4,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3.6 3,2.6 0,2.6'],
  7: [4, '0,0 4,0 4,1 1.5,6'],
  8: [4, '1,0 3,0 4,1 4,2 3,2.8 1,2.8 0,2 0,1 z', '1,2.8 3,2.8 4,3.8 4,5 3,6 1,6 0,5 0,3.8 z'],
  9: [4, '0,6 3,6 4,5 4,1 3,0 1,0 0,1 0,2.4 1,3.4 4,3.4'],
  '.': [0, '0,5.1 0,6'],
  ',': [.4, '.4,5.1 .4,6 0,7'],
  '!': [0, '0,0 0,3.9', '0,5.1 0,6'],
  '?': [4, '0,1.4 0,1 1,0 3,0 4,1 4,2.2 2,3.6 2,4.1', '2,5.1 2,6'],
  "'": [0, '0,0 0,1.4'],
  ':': [0, '0,1.6 0,2.5', '0,5.1 0,6'],
  '-': [2.4, '0,3 2.4,3'],
  '+': [3, '0,3 3,3', '1.5,1.5 1.5,4.5'],
  '/': [3, '0,6 3,0'],
  '(': [1.2, '1.2,-.4 0,1 0,5 1.2,6.4'],
  ')': [1.2, '0,-.4 1.2,1 1.2,5 0,6.4'],
  '&': [4.6, '4.6,6 1,2.2 1,1 2,0 2.8,0 3.6,.8 3.6,1.6 0,4.2 0,5 1,6 2.6,6 4.6,3.6'],
  ' ': [3.4],
};
const GAP = 2.6;
const EDGE = 1.6; // room round the outside for the outline

/** Text as one SVG path starting at x = 0, and its width in grid units. */
export function letters(text) {
  let x = 0, d = '';
  for (const ch of String(text).toUpperCase()) {
    const g = G[ch];
    if (!g) continue;
    for (const s of g.slice(1)) {
      d += 'M' + s.replace(' z', 'Z').replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, a, b) => `${+(+a + x).toFixed(2)} ${b} `);
    }
    x += g[0] + (ch === ' ' ? 0 : GAP);
  }
  return { d: d.trim(), w: Math.max(0, x - GAP) };
}

/** A whole SVG string for one line of lettering, `size` px tall. */
export function svg(text, { size = 48, face = '#fff4e0', edge = '#1d1b2e', outline = true } = {}) {
  const { d, w } = letters(text), W = w + EDGE * 2, H = 7.4 + EDGE * 2;
  const back = outline ? `<path d="${d}" fill="none" stroke="${edge}" stroke-width="3" stroke-linejoin="miter" stroke-miterlimit="1.6"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-EDGE} ${-.7 - EDGE} ${W.toFixed(2)} ${H}" width="${(size * W / H).toFixed(1)}" height="${size}" role="img" aria-label="${String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')}">${back}<path d="${d}" fill="none" stroke="${face}" stroke-width="1.6" stroke-linejoin="miter" stroke-miterlimit="1.6"/></svg>`;
}

// In a page: every element with data-letters is redrawn in this lettering.
// Optional data-face, data-edge and data-outline="off" change the colours.
if (typeof document !== 'undefined') {
  const draw = () => document.querySelectorAll('[data-letters]').forEach((el) => {
    const text = el.dataset.letters || el.textContent.trim();
    const size = parseFloat(getComputedStyle(el).fontSize) * 1.25;
    el.innerHTML = svg(text, {
      size,
      face: el.dataset.face || getComputedStyle(el).color,
      edge: el.dataset.edge || '#1d1b2e',
      outline: el.dataset.outline !== 'off',
    });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
}

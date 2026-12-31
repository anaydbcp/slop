// Slop Block: a chunky block lettering inspired by the lettering in City Drive.
//
// Every glyph is a bitmap on one strict grid: 7 cells tall, up to 5 cells wide,
// strokes exactly 1 cell thick. Where two cells touch only at a corner, the gap is
// filled with a 45° wedge, which gives the clipped corners and clean diagonals.
// The outline is one even stroke round the whole word, and the shadow is the same
// outline shifted down and right, so every letter gets exactly the same edge.
const ROWS = 7;
const RAW = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.####', '#....', '#....', '#.###', '#...#', '#...#', '.###.'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
  J: ['....#', '....#', '....#', '....#', '#...#', '#...#', '.###.'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  0: ['.###.', '#...#', '#...#', '#.#.#', '#...#', '#...#', '.###.'],
  1: ['.#.', '##.', '.#.', '.#.', '.#.', '.#.', '###'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
  '.': ['.', '.', '.', '.', '.', '.', '#'],
  ',': ['..', '..', '..', '..', '..', '.#', '#.'],
  '!': ['#', '#', '#', '#', '#', '.', '#'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
  "'": ['#', '#', '.', '.', '.', '.', '.'],
  ':': ['.', '.', '#', '.', '.', '.', '#'],
  '-': ['...', '...', '...', '###', '...', '...', '...'],
  '+': ['...', '...', '.#.', '###', '.#.', '...', '...'],
  '/': ['....#', '....#', '...#.', '..#..', '.#...', '#....', '#....'],
  '&': ['.##..', '#..#.', '#.#..', '.#...', '#.#.#', '#..#.', '.##.#'],
  '(': ['.#', '#.', '#.', '#.', '#.', '#.', '.#'],
  ')': ['#.', '.#', '.#', '.#', '.#', '.#', '#.'],
  ' ': ['..', '..', '..', '..', '..', '..', '..'],
};

const BOLD = .22;     // each stroke grows this much on both sides, so strokes are 1.44 cells thick
const GAP = 1.5;      // cells between letters
const OUTLINE = .3;   // outline width beyond the letter, in cells
const SHADOW = [.3, .4];

/** Polygons (lists of [x, y]) for one glyph, placed at column x0. */
function glyphPolys(rows, x0) {
  const on = (x, y) => y >= 0 && y < ROWS && x >= 0 && x < rows[0].length && rows[y][x] === '#';
  const polys = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < rows[0].length; x++) {
      if (on(x, y)) polys.push([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]);
      // Diagonal neighbours touching at one corner: fill the two half cells between them.
      if (on(x, y) && on(x + 1, y + 1) && !on(x + 1, y) && !on(x, y + 1)) {
        polys.push([[x + 1, y], [x + 2, y + 1], [x + 1, y + 1]]);
        polys.push([[x, y + 1], [x + 1, y + 1], [x + 1, y + 2]]);
      }
      if (on(x + 1, y) && on(x, y + 1) && !on(x, y) && !on(x + 1, y + 1)) {
        polys.push([[x + 1, y], [x + 1, y + 1], [x, y + 1]]);
        polys.push([[x + 1, y + 1], [x + 2, y + 1], [x + 1, y + 2]]);
      }
    }
  }
  return polys.map((p) => p.map(([x, y]) => [x + x0, y]));
}

/** Clockwise on screen, so overlapping shapes never cut holes in each other. */
function clockwise(p) {
  let a = 0;
  for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length]; a += x1 * y2 - x2 * y1; }
  return a < 0 ? p.slice().reverse() : p;
}

/** Text as one SVG path in grid cells, starting at x = 0, and its width in cells. */
export function letters(text) {
  const chars = [...String(text).toUpperCase()].filter((c) => RAW[c]);
  let x = 0, d = '';
  chars.forEach((ch, i) => {
    const rows = RAW[ch];
    for (const p of glyphPolys(rows, x)) d += 'M' + clockwise(p).map(([a, b]) => `${a} ${b}`).join(' L') + 'Z';
    x += rows[0].length + (i < chars.length - 1 ? GAP : 0);
  });
  return { d, w: x };
}

/** A whole SVG string for one line of lettering. `size` is the letter height in px. */
export function svg(text, { size = 48, face = '#FFF8EC', edge = '#1E1B2E', outline = true } = {}) {
  const { d, w } = letters(text);
  const pad = BOLD + (outline ? OUTLINE : 0);
  const x0 = -pad, y0 = -pad, W = w + pad * 2 + (outline ? SHADOW[0] : 0), H = ROWS + pad * 2 + (outline ? SHADOW[1] : 0);
  const cell = size / (ROWS + BOLD * 2);
  const ring = (extra) => `<path d="${d}" fill="${edge}" stroke="${edge}" stroke-width="${(BOLD + OUTLINE) * 2}" stroke-linejoin="round"${extra}/>`;
  const back = outline ? ring(` transform="translate(${SHADOW[0]} ${SHADOW[1]})"`) + ring('') : '';
  const label = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${W.toFixed(2)} ${H.toFixed(2)}" width="${(W * cell).toFixed(1)}" height="${(H * cell).toFixed(1)}" role="img" aria-label="${label}">${back}<path d="${d}" fill="${face}" stroke="${face}" stroke-width="${BOLD * 2}" stroke-linejoin="miter" stroke-miterlimit="1.5"/></svg>`;
}

// In a page: every element with data-letters is redrawn in this lettering, as tall as its font size.
// Optional data-face, data-edge and data-outline="off" change the colours.
if (typeof document !== 'undefined') {
  const draw = () => document.querySelectorAll('[data-letters]').forEach((el) => {
    const text = el.dataset.letters || el.textContent.trim();
    el.dataset.letters = text;
    el.innerHTML = svg(text, {
      size: parseFloat(getComputedStyle(el).fontSize),
      face: el.dataset.face || getComputedStyle(el).color,
      edge: el.dataset.edge || '#1E1B2E',
      outline: el.dataset.outline !== 'off',
    });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
  // Sizes come from the CSS font size, which can change with the window width.
  let wait;
  addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(draw, 150); });
}

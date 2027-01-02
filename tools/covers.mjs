// Draws the cover pictures in covers/. Run: node tools/covers.mjs
// Style: flat colours, 4px ink outlines, hard ink shadows offset down and right, no gradients.
import { writeFileSync } from 'fs';

const INK = '#1E1B2E', CREAM = '#FFF8EC', TOMATO = '#FF5A4E', SUN = '#FFC93C', MINT = '#3DD6B5', PERI = '#7B8CFF';
const W = 640, H = 400, SW = 4, SH = 6;

const attrs = (a) => Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ');
const el = (tag, a) => `<${tag} ${attrs({ stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...a })}/>`;
// A shape with a hard shadow under it.
const sh = (tag, a, d = SH) => el(tag, { ...a, fill: INK, transform: `translate(${d} ${d})${a.transform ? ' ' + a.transform : ''}` }) + el(tag, a);
const g = (inner, t = '') => `<g${t ? ` transform="${t}"` : ''}>${inner}</g>`;
const rect = (x, y, w, h, fill, extra = {}) => ({ x, y, width: w, height: h, fill, ...extra });
const poly = (pts, fill, extra = {}) => ({ points: pts.map((p) => p.join(',')).join(' '), fill, ...extra });
const circ = (cx, cy, r, fill, extra = {}) => ({ cx, cy, r, fill, ...extra });
const path = (d, fill = 'none', extra = {}) => ({ d, fill, ...extra });
const svg = (title, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${title}"><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>\n`;
const sparkle = (x, y, s, fill = CREAM) => sh('path', path(`M${x} ${y - s} L${x + s * .3} ${y - s * .3} L${x + s} ${y} L${x + s * .3} ${y + s * .3} L${x} ${y + s} L${x - s * .3} ${y + s * .3} L${x - s} ${y} L${x - s * .3} ${y - s * .3} Z`, fill), 3);

// ---------- City Drive: the magenta car with a parcel, police behind, arrows on the road ----------
function cityDrive() {
  const MAG = '#E84AD8', ROAD = '#3B3654';
  let b = '';
  // skyline
  const blocks = [[18, 120, 70, 170, CREAM], [96, 70, 84, 220, PERI], [190, 140, 64, 150, SUN], [262, 40, 96, 250, CREAM], [368, 110, 72, 180, MINT], [448, 60, 92, 230, CREAM], [550, 130, 76, 160, PERI]];
  for (const [x, y, w, h, c] of blocks) {
    b += sh('rect', rect(x, y, w, h, c));
    for (let wy = y + 16; wy < y + h - 24; wy += 26) for (let wx = x + 12; wx < x + w - 14; wx += 22) b += el('rect', rect(wx, wy, 10, 12, INK, { 'stroke-width': 0 }));
  }
  // road
  b += el('rect', rect(-10, 268, W + 20, 150, ROAD));
  for (let x = 10; x < W; x += 80) b += el('rect', rect(x, 330, 44, 8, CREAM, { 'stroke-width': 0 }));
  // arrows on the road
  for (const x of [516, 576]) b += sh('path', path(`M${x} 286 L${x + 40} 306 L${x} 326 L${x + 12} 306 Z`, SUN), 4);
  // speed lines
  for (const [y, x, l] of [[372, 150, 60], [386, 120, 50]]) b += el('path', path(`M${x} ${y} L${x + l} ${y}`, 'none', { 'stroke-width': 5, stroke: CREAM }));
  // police car (behind, left)
  b += g(sh('path', path('M0 330 L0 300 L22 292 L44 270 L104 270 L126 292 L152 298 L152 330 Z', CREAM)) +
    el('path', path('M50 276 L98 276 L114 292 L36 292 Z', PERI)) + el('rect', rect(0, 304, 152, 10, INK, { 'stroke-width': 0 })) +
    sh('rect', rect(62, 256, 14, 12, TOMATO), 3) + sh('rect', rect(76, 256, 14, 12, PERI), 3) +
    sh('circle', circ(34, 332, 15, INK)) + el('circle', circ(34, 332, 5, CREAM)) + sh('circle', circ(122, 332, 15, INK)) + el('circle', circ(122, 332, 5, CREAM)), 'translate(-60 14) scale(.85)');
  // the player's car
  b += g(sh('path', path('M180 340 L180 300 L216 288 L250 254 L344 254 L380 288 L428 296 L428 340 Z', MAG)) +
    el('path', path('M258 262 L300 262 L300 288 L230 288 Z', PERI)) + el('path', path('M310 262 L338 262 L364 288 L310 288 Z', PERI)) +
    el('rect', rect(412, 304, 16, 12, SUN)) + el('rect', rect(180, 306, 12, 12, TOMATO)) +
    // parcel on the roof
    sh('rect', rect(268, 212, 64, 42, '#E8A95B')) + el('path', path('M300 212 L300 254', 'none', { stroke: INK, 'stroke-width': 4 })) +
    sh('circle', circ(230, 342, 24, INK)) + el('circle', circ(230, 342, 9, CREAM)) +
    sh('circle', circ(376, 342, 24, INK)) + el('circle', circ(376, 342, 9, CREAM)), 'translate(40 4)');
  // a cone flying off
  b += g(sh('path', path('M0 30 L14 0 L28 30 Z', '#FF9A3C')) + el('path', path('M7 16 L21 16', 'none', { stroke: CREAM, 'stroke-width': 4 })), 'translate(560 196) rotate(28)');
  b += sparkle(600, 250, 12, SUN) + sparkle(520, 186, 9, CREAM);
  return svg('City Drive cover: a magenta car carrying a parcel, a police car close behind', TOMATO, b);
}

// ---------- Takraw: a scissor kick over the net in a temple courtyard ----------
function takraw() {
  let b = '';
  b += sh('circle', circ(520, 96, 54, CREAM));
  // lantern string
  b += el('path', path('M-10 40 Q 160 110 330 46 Q 480 110 650 40', 'none', { 'stroke-width': 3 }));
  for (const [x, y, c] of [[60, 66, TOMATO], [130, 84, MINT], [200, 82, TOMATO], [270, 62, PERI], [390, 66, TOMATO], [460, 84, MINT], [540, 80, PERI], [610, 58, TOMATO]]) b += sh('rect', rect(x - 9, y, 18, 24, c, { rx: 6 }), 3);
  // temple hall with layered roofs
  b += sh('rect', rect(70, 210, 220, 80, CREAM));
  for (let i = 0; i < 5; i++) b += el('rect', rect(92 + i * 40, 232, 16, 58, TOMATO, { 'stroke-width': 3 }));
  b += sh('path', path('M50 214 L310 214 L262 170 L98 170 Z', TOMATO));
  b += sh('path', path('M92 172 L268 172 L226 132 L134 132 Z', TOMATO));
  b += el('path', path('M50 214 L36 196 M310 214 L324 196 M92 172 L78 154 M268 172 L282 154 M180 132 L180 104', 'none', { 'stroke-width': 5 }));
  // chedi
  b += g(sh('path', path('M0 120 L60 120 L54 104 Q 60 70 30 52 Q 0 70 6 104 Z', CREAM)) + sh('path', path('M24 54 L30 6 L36 54 Z', SUN), 3) + el('path', path('M10 104 L50 104', 'none')), 'translate(-20 160) scale(.9)');
  b += g(sh('path', path('M0 120 L60 120 L54 104 Q 60 70 30 52 Q 0 70 6 104 Z', CREAM)) + sh('path', path('M24 54 L30 6 L36 54 Z', SUN), 3) + el('path', path('M10 104 L50 104', 'none')), 'translate(600 150) scale(1.3)');
  // court floor
  b += el('rect', rect(-10, 290, W + 20, 120, '#F2A93B'));
  b += el('path', path('M-10 330 L650 330 M-10 372 L650 372', 'none', { stroke: '#D98E2A', 'stroke-width': 3 }));
  // net
  b += sh('rect', rect(330, 200, 10, 110, INK), 3) + sh('rect', rect(590, 200, 10, 110, INK), 3);
  b += el('rect', rect(335, 206, 260, 40, 'none', { stroke: INK, 'stroke-width': 3 }));
  for (let x = 351; x < 595; x += 16) b += el('path', path(`M${x} 206 L${x} 246`, 'none', { 'stroke-width': 2 }));
  b += el('path', path('M335 226 L595 226', 'none', { 'stroke-width': 2 })) + el('rect', rect(333, 202, 264, 6, CREAM, { 'stroke-width': 3 }));
  // player doing a scissor kick (mid-air, leaning back)
  const limb = (d, c) => el('path', path(d, 'none', { stroke: INK, 'stroke-width': 20 })) + el('path', path(d, 'none', { stroke: c, 'stroke-width': 11 }));
  b += g(
    limb('M0 0 L-34 40', '#FBD7B0') + limb('M6 6 L60 -46', '#FBD7B0') + // legs: one kicking up
    limb('M-2 -18 L-40 -50', '#FBD7B0') + limb('M-4 -14 L30 -6', '#FBD7B0') +
    sh('rect', rect(-22, -46, 40, 52, MINT, { rx: 12, transform: 'rotate(-35)' }), 4) +
    sh('circle', circ(-36, -66, 17, '#FBD7B0'), 4) + el('path', path('M-52 -72 Q -36 -92 -20 -72', INK)),
    'translate(250 236)');
  // ball
  b += g(sh('circle', circ(0, 0, 22, '#E8C277')) + [[-8, -8], [8, -8], [0, 6], [-12, 8], [12, 8], [0, -16]].map(([x, y]) => el('circle', circ(x, y, 5, '#B98A3E', { 'stroke-width': 2.5 }))).join(''), 'translate(318 166)');
  b += el('path', path('M296 196 Q 282 214 296 228', 'none', { stroke: CREAM, 'stroke-width': 5 }));
  b += sparkle(352, 150, 10, CREAM) + sparkle(278, 136, 7, TOMATO);
  // opponent jumping to block
  b += g(limb('M0 0 L-6 46', '#C98E5E') + limb('M10 0 L18 44', '#C98E5E') + limb('M-6 -40 L-20 -86', '#C98E5E') + limb('M14 -40 L22 -86', '#C98E5E') +
    sh('rect', rect(-14, -52, 36, 56, TOMATO, { rx: 12 }), 4) + sh('circle', circ(4, -70, 16, '#C98E5E'), 4), 'translate(470 238)');
  return svg('Takraw cover: a player doing a scissor kick over the net in a temple courtyard', SUN, b);
}

// ---------- Boatrunners: a basket boat off a crater island, a pirate ship on the horizon ----------
function boatrunners() {
  const SEA = '#27B096', GREEN = '#8BD66B', TAR = '#2E2A2A';
  let b = '';
  b += sh('circle', circ(110, 78, 40, SUN));
  for (const [x, y] of [[300, 60], [470, 40]]) b += sh('path', path(`M${x} ${y + 24} Q ${x} ${y} ${x + 26} ${y + 6} Q ${x + 44} ${y - 12} ${x + 64} ${y + 8} Q ${x + 90} ${y + 6} ${x + 88} ${y + 24} Z`, CREAM), 4);
  // island: two craters
  b += sh('path', path('M40 232 Q 90 150 140 150 L160 166 L180 150 Q 230 150 270 200 Q 300 160 340 160 L356 172 L372 160 Q 420 170 470 232 Z', GREEN));
  // village houses on the shore
  for (const [x, c] of [[120, CREAM], [160, TOMATO], [202, CREAM]]) b += sh('rect', rect(x, 206, 30, 26, c), 3) + sh('path', path(`M${x - 4} 208 L${x + 15} 192 L${x + 34} 208 Z`, TOMATO === c ? CREAM : TOMATO), 3);
  // sea
  b += el('rect', rect(-10, 232, W + 20, 180, SEA));
  for (const [x, y] of [[40, 262], [200, 290], [420, 270], [540, 320], [90, 350], [300, 372]]) b += el('path', path(`M${x} ${y} q 12 -8 24 0 t 24 0 t 24 0`, 'none', { stroke: CREAM, 'stroke-width': 4 }));
  // pirate ship far away
  b += g(sh('path', path('M0 30 L90 30 L78 48 L12 48 Z', '#8A5A3C'), 3) + el('path', path('M44 30 L44 -36', 'none')) +
    sh('path', path('M48 -30 L84 -4 L48 20 Z', CREAM), 3) + sh('path', path('M40 -24 L10 6 L40 20 Z', CREAM), 3) + sh('rect', rect(44, -52, 24, 14, INK), 2) +
    el('circle', circ(56, -45, 3, CREAM, { 'stroke-width': 0 })), 'translate(80 236) scale(.7)');
  // basket boat
  b += g(
    sh('path', path('M-110 0 Q -100 70 0 74 Q 100 70 110 0 Z', TAR)) +
    [-80, -50, -20, 10, 40, 70].map((x) => el('path', path(`M${x} 8 Q ${x + 6} 40 ${x + 10} 64`, 'none', { stroke: '#5A4A3A', 'stroke-width': 3 }))).join('') +
    sh('rect', rect(-116, -10, 232, 18, '#D9AE6B', { rx: 9 }), 4) +
    // rower: body, conical hat, paddle
    el('path', path('M40 -120 L-10 60', 'none', { stroke: INK, 'stroke-width': 12 })) + el('path', path('M40 -120 L-10 60', 'none', { stroke: '#C9935A', 'stroke-width': 5 })) +
    sh('rect', rect(-26, -74, 48, 66, PERI, { rx: 14 }), 4) +
    sh('circle', circ(-2, -88, 16, '#F0C08E'), 4) +
    sh('path', path('M-50 -92 L-2 -132 L46 -92 Z', '#F4E2B0'), 4) +
    el('path', path('M22 -50 L36 -84', 'none', { stroke: INK, 'stroke-width': 12 })) + el('path', path('M22 -50 L36 -84', 'none', { stroke: '#F0C08E', 'stroke-width': 5 })),
    'translate(360 300)');
  b += el('path', path('M120 330 q 14 10 28 0 M360 336 q 14 10 28 0', 'none', { stroke: CREAM, 'stroke-width': 4 }));
  b += sparkle(600, 120, 10, CREAM) + sparkle(400, 110, 7, SUN);
  return svg('Boatrunners cover: a rower in a round basket boat off a crater island, a pirate ship on the horizon', MINT, b);
}

// ---------- Lit roadmap: a road winding out of an open book, with flags along it ----------
function litRoadmap() {
  const ROAD = '#3B3654';
  let b = '';
  for (const [x, y] of [[60, 70], [450, 50]]) b += sh('path', path(`M${x} ${y + 24} Q ${x} ${y} ${x + 26} ${y + 6} Q ${x + 44} ${y - 12} ${x + 64} ${y + 8} Q ${x + 90} ${y + 6} ${x + 88} ${y + 24} Z`, CREAM), 4);
  // road out of the book
  const road = 'M320 300 C 200 270 160 230 250 196 C 360 160 470 170 430 120 C 400 84 330 92 352 50';
  b += el('path', path(road, 'none', { stroke: INK, 'stroke-width': 54, transform: 'translate(6 6)' })) + el('path', path(road, 'none', { stroke: INK, 'stroke-width': 54 })) +
    el('path', path(road, 'none', { stroke: ROAD, 'stroke-width': 46 })) + el('path', path(road, 'none', { stroke: SUN, 'stroke-width': 4, 'stroke-dasharray': '14 14' }));
  // open book
  b += sh('path', path('M320 300 Q 250 270 150 282 L150 372 Q 250 362 320 390 Q 390 362 490 372 L490 282 Q 390 270 320 300 Z', CREAM));
  b += el('path', path('M320 300 L320 390', 'none'));
  for (let i = 0; i < 4; i++) b += el('path', path(`M176 ${304 + i * 16} Q 240 ${298 + i * 16} 300 ${312 + i * 16} M340 ${312 + i * 16} Q 400 ${298 + i * 16} 464 ${304 + i * 16}`, 'none', { 'stroke-width': 3 }));
  // flags along the road
  const flag = (x, y, c) => el('path', path(`M${x} ${y} L${x} ${y - 46}`, 'none', { 'stroke-width': 5 })) + sh('path', path(`M${x} ${y - 46} L${x + 34} ${y - 36} L${x} ${y - 24} Z`, c), 3) + sh('circle', circ(x, y, 6, INK), 2);
  b += flag(212, 228, TOMATO) + flag(420, 176, MINT) + flag(330, 112, SUN);
  // star at the end
  b += g(sh('path', path('M0 -26 L8 -8 L28 -8 L12 4 L18 24 L0 12 L-18 24 L-12 4 L-28 -8 L-8 -8 Z', SUN)), 'translate(356 40)');
  b += sparkle(520, 230, 10, CREAM) + sparkle(110, 200, 8, SUN);
  return svg('Lit roadmap cover: a road winding out of an open book, with flags along the way', PERI, b);
}

// ---------- Memorizer: a script whose words fade away line by line, a microphone, and steno keys ----------
function memorizer() {
  let b = '';
  // spotlight
  b += el('path', path('M470 0 L560 0 L660 400 L350 400 Z', '#FF8A80', { 'stroke-width': 0 }));
  // the script page
  b += g(sh('rect', rect(0, 0, 250, 300, CREAM, { rx: 10 })) +
    sh('rect', rect(24, 24, 150, 18, INK, { rx: 4, 'stroke-width': 0 }), 0) +
    [[66, [56, 40, 62]], [96, [48, 62, 44]], [126, [40, 30, 58, 36]], [156, [60, 44, 52]], [186, [36, 52, 66]], [216, [54, 40, 58]], [246, [44, 66]]].map(([y, ws], row) => {
      let x = 24, out = '';
      ws.forEach((w, i) => {
        const hidden = row >= 2 && (row >= 5 || (i + row) % 2 === 0);
        out += hidden ? el('rect', rect(x, y, w, 14, 'none', { rx: 4, 'stroke-width': 3, 'stroke-dasharray': '6 6' })) : el('rect', rect(x, y, w, 14, INK, { rx: 4, 'stroke-width': 0 }));
        x += w + 10;
      });
      return out;
    }).join(''), 'translate(70 40) rotate(-6)');
  // microphone on a stand
  b += g(el('path', path('M0 0 L0 200 M-50 200 L50 200', 'none', { 'stroke-width': 10 })) +
    el('path', path('M0 30 L0 -10', 'none', { 'stroke-width': 8 })) +
    sh('rect', rect(-26, -96, 52, 90, SUN, { rx: 26 })) +
    [-70, -50, -30].map((y) => el('path', path(`M-26 ${y} L26 ${y}`, 'none', { 'stroke-width': 3 }))).join(''), 'translate(514 124)');
  // steno keys, a few pressed as a chord
  const keysRow = [0, 1, 2, 3, 4, 5, 6, 7];
  b += keysRow.map((i) => sh('rect', rect(412 + i * 26, 352, 20, 30, [1, 3, 6].includes(i) ? MINT : CREAM, { rx: 5, 'stroke-width': 3 }), 3)).join('');
  b += sparkle(610, 60, 11, CREAM) + sparkle(380, 90, 8, SUN);
  return svg('Memorizer cover: a script whose words fade away line by line, beside a microphone and a row of keys', TOMATO, b);
}

// ---------- Impromptu Drills: a prize wheel to spin, a stopwatch, and a speech bubble ----------
function impromptu() {
  let b = '';
  // spinner wheel
  const cx = 190, cy = 210, r = 130, cols = [TOMATO, CREAM, MINT, CREAM, PERI, CREAM, TOMATO, CREAM, MINT, CREAM, PERI, CREAM];
  b += el('circle', circ(cx + SH, cy + SH, r, INK));
  cols.forEach((c, i) => {
    const a0 = (i / cols.length) * Math.PI * 2, a1 = ((i + 1) / cols.length) * Math.PI * 2;
    const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    b += el('path', path(`M${cx} ${cy} L${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${r} ${r} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z`, c, { 'stroke-width': 3 }));
  });
  b += el('circle', circ(cx, cy, r, 'none'));
  b += sh('circle', circ(cx, cy, 18, SUN), 3);
  // pointer at the top
  b += sh('path', path(`M${cx - 16} 56 L${cx + 16} 56 L${cx} 92 Z`, INK), 3);
  // spin lines
  b += el('path', path(`M${cx + r + 18} ${cy - 60} q 14 30 0 60 M${cx - r - 18} ${cy + 60} q -14 -30 0 -60`, 'none', { 'stroke-width': 5, stroke: INK }));
  // stopwatch
  b += g(sh('rect', rect(-14, -104, 28, 18, INK, { rx: 4 }), 3) + sh('circle', circ(0, 0, 86, CREAM)) +
    el('circle', circ(0, 0, 70, 'none', { 'stroke-width': 3, 'stroke-dasharray': '3 14' })) +
    el('path', path('M0 0 L0 -70 A70 70 0 0 1 60.6 -35 Z', TOMATO, { 'stroke-width': 3 })) +
    el('path', path('M0 0 L50 -29', 'none', { 'stroke-width': 7 })) + el('circle', circ(0, 0, 8, INK)) +
    sh('rect', rect(60, -90, 24, 14, INK, { rx: 4, transform: 'rotate(40 72 -83)' }), 3), 'translate(480 240)');
  // speech bubble
  b += g(sh('path', path('M0 0 L130 0 Q 144 0 144 14 L144 60 Q 144 74 130 74 L46 74 L20 96 L26 74 L14 74 Q 0 74 0 60 L0 14 Q 0 0 14 0 Z', CREAM)) +
    el('path', path('M24 26 L118 26 M24 48 L92 48', 'none', { 'stroke-width': 6 })), 'translate(400 20)');
  b += sparkle(360, 90, 10, CREAM) + sparkle(600, 360, 9, CREAM) + sparkle(340, 350, 7, TOMATO);
  return svg('Impromptu Drills cover: a prize wheel to spin for a theme, a stopwatch and a speech bubble', SUN, b);
}

// ---------- Wordless: a terminal text editor, shared live between two laptops ----------
function wordless() {
  let b = '';
  // terminal window
  b += g(sh('rect', rect(0, 0, 330, 250, INK, { rx: 12 })) +
    el('rect', rect(0, 0, 330, 34, '#2E2A44', { rx: 12 })) + el('rect', rect(0, 22, 330, 12, '#2E2A44', { 'stroke-width': 0 })) +
    [[20, TOMATO], [40, SUN], [60, MINT]].map(([x, c]) => el('circle', circ(x, 17, 6, c, { 'stroke-width': 0 }))).join('') +
    el('rect', rect(90, 8, 70, 20, INK, { rx: 4, 'stroke-width': 0 })) + el('rect', rect(170, 8, 80, 20, '#2E2A44', { rx: 4, stroke: '#4A4566', 'stroke-width': 2 })) +
    // editor side: text lines and a cursor
    [[56, 120], [76, 90], [96, 110], [116, 70], [136, 100], [156, 84]].map(([y, w]) => el('rect', rect(18, y, w, 8, CREAM, { rx: 3, 'stroke-width': 0 }))).join('') +
    el('rect', rect(108, 152, 10, 16, MINT, { 'stroke-width': 0 })) +
    el('path', path('M160 46 L160 210', 'none', { stroke: '#4A4566', 'stroke-width': 2 })) +
    // preview side: a heading and lines
    el('rect', rect(176, 56, 110, 14, MINT, { rx: 3, 'stroke-width': 0 })) +
    [[82, 130], [100, 112], [118, 124], [136, 90]].map(([y, w]) => el('rect', rect(176, y, w, 7, '#B7B3CC', { rx: 3, 'stroke-width': 0 }))).join('') +
    // footer bar
    el('rect', rect(0, 216, 330, 34, '#2E2A44', { rx: 12 })) + el('rect', rect(0, 216, 330, 12, '#2E2A44', { 'stroke-width': 0 })) +
    el('circle', circ(22, 233, 6, MINT, { 'stroke-width': 0 })) + el('rect', rect(36, 229, 90, 8, '#B7B3CC', { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(220, 229, 92, 8, '#B7B3CC', { rx: 3, 'stroke-width': 0 })), 'translate(40 40)');
  // second laptop receiving the live share
  b += g(sh('rect', rect(0, 0, 170, 110, CREAM, { rx: 8 })) + el('rect', rect(12, 12, 146, 86, INK, { rx: 4 })) +
    [[26, 90], [42, 110], [58, 70], [74, 96]].map(([y, w]) => el('rect', rect(24, y, w, 7, CREAM, { rx: 3, 'stroke-width': 0 }))).join('') +
    sh('path', path('M-18 110 L188 110 L200 128 L-30 128 Z', '#B7B3CC'), 4), 'translate(430 220)');
  // signal waves between them
  b += g([24, 44, 64].map((r) => el('path', path(`M${-r * .7} ${-r * .7} A${r} ${r} 0 0 1 ${r * .7} ${-r * .7}`, 'none', { 'stroke-width': 6, stroke: INK }))).join('') +
    sh('circle', circ(0, 0, 8, CREAM), 3), 'translate(515 170)');
  b += sparkle(420, 70, 11, CREAM) + sparkle(600, 80, 8, SUN) + sparkle(395, 370, 8, CREAM);
  return svg('Wordless cover: a terminal text editor with a live preview, sharing a file with a second laptop', MINT, b);
}

// ---------- Sci-Fi Shooter: floating neon rooftops at night, a rival mid-dash, your gun and crosshair ----------
function scifiShooter() {
  const NIGHT = '#3A3F8F', PINK = '#FF5FA8';
  let b = '';
  // far skyline
  for (const [x, w, h] of [[0, 60, 120], [70, 50, 170], [130, 70, 100], [210, 44, 150], [262, 80, 120], [350, 56, 180], [414, 70, 110], [492, 60, 160], [560, 80, 130]])
    b += el('rect', rect(x, 400 - h, w, h, NIGHT, { 'stroke-width': 0 })) + el('rect', rect(x + 10, 400 - h + 14, w - 20, 4, MINT, { 'stroke-width': 0, opacity: .5 }));
  // stars
  for (const [x, y] of [[40, 40], [150, 70], [300, 30], [420, 60], [590, 36], [520, 110]]) b += el('circle', circ(x, y, 2.5, CREAM, { 'stroke-width': 0 }));
  // floating rooftop slabs with neon edges
  const slab = (x, y, w, c) => sh('path', path(`M${x} ${y} L${x + w} ${y} L${x + w - 14} ${y + 26} L${x + 14} ${y + 26} Z`, '#2E2A44')) + el('rect', rect(x + 4, y - 6, w - 8, 8, c, { rx: 3 }));
  b += slab(40, 250, 200, MINT) + slab(300, 170, 170, PINK) + slab(470, 280, 150, SUN);
  // crates on a slab
  b += sh('rect', rect(70, 208, 40, 36, '#8B8FBF'), 4) + el('path', path('M70 208 L110 244 M110 208 L70 244', 'none', { 'stroke-width': 3 }));
  // rival mid-air dash
  b += g(el('path', path('M-70 -6 L-20 -6 M-84 10 L-24 10 M-64 26 L-22 26', 'none', { stroke: CREAM, 'stroke-width': 5 })) +
    sh('rect', rect(-16, -20, 32, 44, TOMATO, { rx: 10 }), 4) + sh('rect', rect(-14, -50, 28, 28, CREAM, { rx: 8 }), 4) +
    el('rect', rect(-8, -42, 20, 8, MINT, { rx: 3, 'stroke-width': 3 })) +
    el('path', path('M-10 24 L-22 46 M10 24 L18 46', 'none', { 'stroke-width': 9 })), 'translate(380 118) rotate(-10)');
  // crosshair on the rival
  b += g(el('circle', circ(0, 0, 22, 'none', { stroke: CREAM, 'stroke-width': 4 })) + el('path', path('M0 -34 L0 -14 M0 14 L0 34 M-34 0 L-14 0 M14 0 L34 0', 'none', { stroke: CREAM, 'stroke-width': 4 })), 'translate(380 112)');
  // first-person gun, bottom right
  b += g(sh('path', path('M0 60 L40 0 L200 -30 L230 -10 L190 40 L120 60 L110 110 L40 110 Z', '#5A5F99')) +
    sh('path', path('M60 20 L190 -6 L200 6 L70 34 Z', MINT), 3) + el('rect', rect(150, -52, 60, 18, '#2E2A44', { rx: 4, transform: 'rotate(-10 180 -43)' })) +
    el('circle', circ(212, -16, 6, PINK, { 'stroke-width': 3 })), 'translate(400 300)');
  b += sparkle(250, 110, 10, PINK) + sparkle(560, 200, 8, CREAM);
  return svg('Sci-Fi Shooter cover: floating neon rooftops at night, a rival mid-dash in your crosshair, and your gun in the corner', PERI, b);
}

// ---------- Halo: a browser window with tabs down the side and a command bar, under its ring icon ----------
function halo() {
  let b = '';
  // browser window
  b += g(sh('rect', rect(0, 0, 460, 280, CREAM, { rx: 14 })) +
    // sidebar
    el('path', path('M14 0 L130 0 L130 280 L14 280 Q0 280 0 266 L0 14 Q0 0 14 0 Z', '#E9E1D2')) +
    [[20, TOMATO], [38, SUN], [56, MINT]].map(([x, c]) => el('circle', circ(x, 20, 6, c, { 'stroke-width': 2.5 }))).join('') +
    el('path', path('M78 20 L90 20 M84 14 L78 20 L84 26 M100 20 L112 20 M106 14 L112 20 L106 26', 'none', { 'stroke-width': 3 })) +
    [0, 1, 2, 3].map((i) => el('rect', rect(14, 46 + i * 40, 102, 28, i === 1 ? PERI : CREAM, { rx: 8, 'stroke-width': 3 })) +
      el('circle', circ(30, 60 + i * 40, 6, INK, { 'stroke-width': 0 })) + el('rect', rect(42, 56 + i * 40, 56 - i * 6, 8, INK, { rx: 3, 'stroke-width': 0 }))).join('') +
    el('rect', rect(14, 230, 102, 30, 'none', { rx: 8, 'stroke-width': 3, 'stroke-dasharray': '6 6' })) + el('path', path('M58 245 L72 245 M65 238 L65 252', 'none', { 'stroke-width': 3 })) +
    // command bar on the new tab page
    sh('rect', rect(160, 118, 270, 46, '#FFFFFF', { rx: 23 }), 4) +
    el('circle', circ(186, 141, 8, 'none', { 'stroke-width': 3 })) + el('path', path('M192 147 L198 153', 'none', { 'stroke-width': 3 })) +
    el('rect', rect(210, 136, 150, 10, '#B7B3CC', { rx: 4, 'stroke-width': 0 })) + el('rect', rect(364, 130, 3, 22, INK, { 'stroke-width': 0 })), 'translate(60 80)');
  // the ring icon floating above, with a glow ring
  b += el('circle', circ(520, 80, 52, 'none', { stroke: CREAM, 'stroke-width': 4, 'stroke-dasharray': '4 10' }));
  b += g(el('circle', circ(0, 0, 34, 'none', { stroke: INK, 'stroke-width': 22 })) + el('circle', circ(0, 0, 34, 'none', { stroke: SUN, 'stroke-width': 12 })), 'translate(520 80)');
  b += sparkle(440, 40, 10, CREAM) + sparkle(600, 170, 8, SUN) + sparkle(40, 50, 8, CREAM);
  return svg('Halo cover: a browser window with its tabs down the left side and a search bar in the middle, under a glowing ring', PERI, b);
}

// ---------- NotchBeat: the notch opening into a two-lane rhythm game, with the D F and J K keys ----------
function notchBeat() {
  const RED = '#FF6B6B', BLUE = '#6FA2FF';
  let b = '';
  // laptop lid edge and the screen
  b += sh('rect', rect(40, -20, 560, 250, '#2E2A44', { rx: 18 }));
  b += el('rect', rect(58, -20, 524, 232, '#3E3A58', { 'stroke-width': 0 }));
  // the island dropping out of the notch
  b += sh('path', path('M170 -10 L470 -10 L470 150 Q470 176 444 176 L196 176 Q170 176 170 150 Z', INK));
  b += el('rect', rect(290, -10, 60, 22, '#000', { rx: 8, 'stroke-width': 0 }));
  // two lanes with notes
  b += el('rect', rect(186, 40, 268, 50, '#3A2230', { rx: 12, 'stroke-width': 0 })) + el('rect', rect(186, 104, 268, 50, '#222A44', { rx: 12, 'stroke-width': 0 }));
  b += el('circle', circ(214, 65, 16, 'none', { stroke: CREAM, 'stroke-width': 4 })) + el('circle', circ(214, 129, 16, 'none', { stroke: CREAM, 'stroke-width': 4 }));
  for (const x of [262, 330, 404]) b += el('circle', circ(x, 65, 12, RED, { stroke: CREAM, 'stroke-width': 3 }));
  for (const x of [280, 340]) b += el('circle', circ(x, 129, 12, BLUE, { stroke: CREAM, 'stroke-width': 3 }));
  b += el('rect', rect(376, 122, 66, 14, BLUE, { rx: 7, stroke: CREAM, 'stroke-width': 3 }));
  // sparks from a hit
  b += el('path', path('M214 36 L214 26 M190 46 L182 40 M238 46 L246 40', 'none', { stroke: SUN, 'stroke-width': 4 }));
  // keycaps
  const key = (x, t, c) => sh('rect', rect(x, 290, 70, 64, c, { rx: 12 }), 5) + `<text x="${x + 35}" y="334" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="30" fill="${CREAM}">${t}</text>`;
  b += key(150, 'D', RED) + key(236, 'F', RED) + key(334, 'J', BLUE) + key(420, 'K', BLUE);
  // music notes
  b += g(sh('path', path('M0 0 L0 -40 L26 -48 L26 -8', 'none', { 'stroke-width': 6 }), 3) + sh('circle', circ(-6, 0, 9, CREAM), 3) + sh('circle', circ(20, -8, 9, CREAM), 3), 'translate(560 330)');
  b += sparkle(70, 300, 10, CREAM) + sparkle(600, 250, 8, SUN);
  return svg('NotchBeat cover: a laptop notch opening into a two-lane rhythm game, with the D, F, J and K keys below', TOMATO, b);
}

// ---------- Mission Control: a chat beside a live dashboard of progress bars, agents and limits ----------
function missionControl() {
  const CLAY = '#E07A5F';
  let b = '';
  b += g(sh('rect', rect(0, 0, 560, 320, '#232637', { rx: 14 })) +
    el('path', path('M236 20 L236 300', 'none', { stroke: '#3B3F55', 'stroke-width': 2 })) +
    // chat on the left: speech bubbles
    el('rect', rect(20, 24, 160, 34, '#34384E', { rx: 10, 'stroke-width': 0 })) +
    el('rect', rect(56, 72, 160, 48, '#4A4F6A', { rx: 10, 'stroke-width': 0 })) +
    el('rect', rect(20, 134, 140, 34, '#34384E', { rx: 10, 'stroke-width': 0 })) +
    el('rect', rect(20, 266, 196, 30, 'none', { rx: 8, stroke: '#5A5F7A', 'stroke-width': 2 })) +
    el('rect', rect(32, 277, 8, 8, CLAY, { 'stroke-width': 0 })) +
    // dashboard on the right: a block banner, progress, agents and limits
    [0, 1, 2, 3, 4, 5, 6].map((i) => el('rect', rect(256 + i * 38, 26, 30, 30, i % 2 ? '#F4A688' : CLAY, { rx: 3, 'stroke-width': 0 }))).join('') +
    el('rect', rect(256, 76, 280, 14, '#3B3F55', { rx: 4, 'stroke-width': 0 })) + el('rect', rect(256, 76, 236, 14, CLAY, { rx: 4, 'stroke-width': 0 })) +
    el('rect', rect(256, 110, 60, 10, CREAM, { rx: 3, 'stroke-width': 0 })) + el('rect', rect(326, 110, 160, 10, CLAY, { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(270, 128, 120, 8, '#B7B3CC', { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(256, 150, 60, 10, CREAM, { rx: 3, 'stroke-width': 0 })) + el('rect', rect(326, 150, 100, 10, PERI, { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(270, 168, 90, 8, '#B7B3CC', { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(256, 204, 24, 10, CREAM, { rx: 3, 'stroke-width': 0 })) + el('rect', rect(290, 204, 200, 12, '#3B3F55', { rx: 3, 'stroke-width': 0 })) + el('rect', rect(290, 204, 46, 12, '#6BCB77', { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(256, 234, 24, 10, CREAM, { rx: 3, 'stroke-width': 0 })) + el('rect', rect(290, 234, 200, 12, '#3B3F55', { rx: 3, 'stroke-width': 0 })) + el('rect', rect(290, 234, 28, 12, '#B4B8FF', { rx: 3, 'stroke-width': 0 })) +
    el('rect', rect(256, 268, 110, 10, '#B7B3CC', { rx: 3, 'stroke-width': 0 })) + el('rect', rect(256, 284, 80, 10, '#6BCB77', { rx: 3, 'stroke-width': 0 })), 'translate(40 40)');
  b += sparkle(610, 60, 11, CREAM) + sparkle(30, 380, 8, CREAM);
  return svg('Mission Control cover: a chat window beside a live dashboard of progress bars, agent rows and usage limits', SUN, b);
}

function restaurant() {
  const WOOD = '#C98D55', BELT = '#2B363B', RICE = '#FFFFFF', SALMON = '#FF8A5B', PINK = '#F7A1BC';
  let b = '';
  // hearts left
  const heart = (x, y) => sh('path', path(`M${x} ${y + 6} C${x} ${y - 4} ${x + 14} ${y - 4} ${x + 14} ${y + 6} C${x + 14} ${y - 4} ${x + 28} ${y - 4} ${x + 28} ${y + 6} C${x + 28} ${y + 16} ${x + 14} ${y + 24} ${x + 14} ${y + 28} C${x + 14} ${y + 24} ${x} ${y + 16} ${x} ${y + 6} Z`, TOMATO), 3);
  b += heart(36, 30) + heart(76, 30) + heart(116, 30);
  // rabbit chef behind the counter
  const ear = (cx, rot) => g(sh('ellipse', { cx: 0, cy: 0, rx: 15, ry: 40, fill: CREAM }, 4) + el('ellipse', { cx: 0, cy: 4, rx: 7, ry: 26, fill: PINK, 'stroke-width': 0 }), `translate(${cx} 66) rotate(${rot})`);
  b += ear(228, -12) + ear(274, 12);
  b += sh('rect', rect(200, 158, 100, 100, CREAM, { rx: 30 }));
  b += el('path', path('M232 160 L250 190 L268 160', 'none'));
  b += sh('circle', circ(250, 122, 46, CREAM));
  b += el('path', path('M206 100 Q250 80 294 100 L292 112 Q250 94 208 112 Z', TOMATO));
  b += el('circle', circ(234, 124, 5, INK, { 'stroke-width': 0 })) + el('circle', circ(266, 124, 5, INK, { 'stroke-width': 0 }));
  b += el('circle', circ(224, 140, 7, PINK, { 'stroke-width': 0 })) + el('circle', circ(276, 140, 7, PINK, { 'stroke-width': 0 }));
  b += el('path', path('M244 140 Q250 146 256 140', 'none', { 'stroke-width': 3 }));
  // knife raised in the right paw
  b += sh('path', path('M306 122 L318 60 Q324 54 328 62 L320 128 Z', '#DDE3EA'), 4);
  b += sh('rect', rect(300, 126, 24, 34, '#7D4E2C', { rx: 6 }), 4);
  b += sh('circle', circ(308, 166, 15, CREAM), 4);
  // ramen bowl with steam
  b += el('path', path('M430 140 q-10 -18 0 -34 q10 -16 0 -34 M466 140 q-10 -18 0 -34 q10 -16 0 -34 M502 140 q-10 -18 0 -34 q10 -16 0 -34', 'none', { stroke: CREAM, 'stroke-width': 6 }));
  b += sh('path', path('M396 160 L536 160 Q530 222 466 222 Q402 222 396 160 Z', TOMATO));
  b += el('path', path('M404 186 L528 186', 'none', { stroke: CREAM, 'stroke-width': 6 }));
  b += el('ellipse', { cx: 466, cy: 160, rx: 70, ry: 12, fill: SUN });
  b += el('rect', rect(474, 144, 52, 26, '#1E3B2E', { rx: 4, transform: 'rotate(-18 500 157)' }));
  // the conveyor counter
  b += sh('rect', rect(36, 228, 568, 150, WOOD, { rx: 75 }));
  b += el('rect', rect(58, 246, 524, 114, BELT, { rx: 57 }));
  b += sh('rect', rect(128, 294, 384, 18, WOOD, { rx: 9 }), 3);
  for (let x = 130; x <= 510; x += 28) b += el('path', path(`M${x} 250 L${x} 290 M${x + 14} 316 L${x + 14} 356`, 'none', { stroke: '#3E4B52', 'stroke-width': 3 }));
  // plates going round
  const plate = (x, y, food) => sh('ellipse', { cx: x, cy: y, rx: 32, ry: 17, fill: CREAM }, 4) + food(x, y - 4);
  const nigiri = (x, y) => el('ellipse', { cx: x, cy: y + 2, rx: 18, ry: 8, fill: RICE, 'stroke-width': 3 }) + el('path', path(`M${x - 20} ${y - 2} Q${x} ${y - 16} ${x + 20} ${y - 2} Q${x} ${y + 2} ${x - 20} ${y - 2} Z`, SALMON, { 'stroke-width': 3 })) + el('path', path(`M${x - 8} ${y - 8} L${x - 4} ${y - 2} M${x + 4} ${y - 9} L${x + 8} ${y - 3}`, 'none', { stroke: CREAM, 'stroke-width': 2 }));
  const roll = (x, y) => [-11, 11].map((d) => el('circle', circ(x + d, y, 10, '#1E3B2E', { 'stroke-width': 3 })) + el('circle', circ(x + d, y, 6, RICE, { 'stroke-width': 0 })) + el('circle', circ(x + d, y, 3, SALMON, { 'stroke-width': 0 }))).join('');
  const onigiri = (x, y) => el('path', path(`M${x} ${y - 14} Q${x + 18} ${y + 8} ${x + 14} ${y + 8} L${x - 14} ${y + 8} Q${x - 18} ${y + 8} ${x} ${y - 14} Z`, RICE, { 'stroke-width': 3 })) + el('rect', rect(x - 8, y - 2, 16, 10, '#1E3B2E', { 'stroke-width': 0 }));
  b += plate(160, 270, nigiri) + plate(300, 270, roll) + plate(450, 270, onigiri);
  b += plate(210, 334, roll) + plate(360, 334, nigiri) + plate(500, 334, nigiri);
  b += sparkle(590, 40, 10, CREAM) + sparkle(370, 60, 7, SUN) + sparkle(160, 120, 8, CREAM);
  return svg('Restaurant cover: a rabbit chef with a knife behind a sushi conveyor belt, next to a steaming bowl of ramen', MINT, b);
}

// ---------- Spin the Block: bridging from a pillar to an island with a spinning lucky block ----------
function spinTheBlock() {
  const GRASS = '#7BD148', DIRT = '#B9763F', STONE = '#8C89A6', DARK = '#6B688A', WOOD = '#E8A95B', STORM = '#4B3F8F', SKIN = '#F2C08A', FLAT = { 'stroke-width': 0 };
  let b = '';
  // clouds
  for (const [x, y, w] of [[44, 44, 110], [452, 50, 84]]) b += sh('rect', rect(x, y, w, 24, CREAM), 4) + sh('rect', rect(x + 20, y - 16, w * .5, 22, CREAM), 4) + el('rect', rect(x + 22, y + 2, w * .5 - 4, 8, CREAM, FLAT));
  // the storm closing in from the right
  b += sh('path', path('M652 -10 L560 -10 L582 40 L552 84 L586 138 L560 190 L592 246 L566 300 L594 350 L574 412 L652 412 Z', STORM), -6);
  b += sh('path', path('M618 60 L592 118 L610 118 L596 168 L634 104 L614 104 L630 60 Z', SUN), 4);
  // pillars that run off the bottom
  const pillar = (x, y, w) => sh('rect', rect(x, y, w, 420 - y, STONE)) + el('rect', rect(x + w * .68, y, w * .32, 420 - y, DARK)) +
    [70, 130].map((d) => el('path', path(`M${x} ${y + d} L${x + w} ${y + d} M${x + w * .34} ${y + d} L${x + w * .34} ${y + d + 22} M${x} ${y + d + 22} L${x + w} ${y + d + 22}`, 'none', { 'stroke-width': 3 }))).join('') +
    sh('rect', rect(x - 4, y, w + 8, 30, DIRT), 4) + el('rect', rect(x - 4, y, w + 8, 14, GRASS));
  b += pillar(26, 232, 104) + pillar(478, 210, 74);
  // locked chest on the empty tower
  b += sh('rect', rect(490, 176, 50, 34, WOOD), 4) + sh('path', path('M490 180 L490 168 Q490 156 502 156 L528 156 Q540 156 540 168 L540 180 Z', '#C98238'), 4) + el('rect', rect(508, 174, 14, 16, SUN, { 'stroke-width': 3 }));
  // the island
  b += sh('path', path('M268 262 L444 262 L430 300 L404 300 L396 334 L372 334 L364 372 L340 372 L334 336 L308 336 L302 302 L280 302 Z', STONE));
  b += el('path', path('M392 264 L440 264 L429 298 L402 298 L394 332 L371 332 Z', DARK, FLAT)) + el('path', path('M268 262 L444 262 L430 300 L404 300 L396 334 L372 334 L364 372 L340 372 L334 336 L308 336 L302 302 L280 302 Z'));
  b += sh('rect', rect(262, 232, 188, 32, DIRT), 4) + el('rect', rect(262, 232, 188, 15, GRASS));
  // tufts of grass and a key
  for (const x of [276, 430]) b += el('path', path(`M${x} 232 L${x - 5} 218 M${x + 5} 232 L${x + 6} 214 M${x + 10} 232 L${x + 16} 221`, 'none', { stroke: INK, 'stroke-width': 4 }));
  // the lucky block, mid-spin
  const cx = 356, cy = 138, r = 58, k = r * .5;
  b += el('ellipse', { cx, cy: 232, rx: 44, ry: 7, fill: INK, ...FLAT });
  b += sh('path', path(`M${cx} ${cy - r} L${cx + r} ${cy - k} L${cx + r} ${cy + k} L${cx} ${cy + r} L${cx - r} ${cy + k} L${cx - r} ${cy - k} Z`, SUN), 7);
  b += el('path', path(`M${cx} ${cy - r} L${cx + r} ${cy - k} L${cx} ${cy} L${cx - r} ${cy - k} Z`, '#FFE48A')) + el('path', path(`M${cx} ${cy} L${cx + r} ${cy - k} L${cx + r} ${cy + k} L${cx} ${cy + r} Z`, '#F2A93B'));
  const mark = (m) => `<g transform="matrix(${m})">${el('path', path('M-11 -8 Q-11 -20 0 -20 Q12 -20 12 -9 Q12 -1 0 3 L0 8', 'none', { 'stroke-width': 9, stroke: INK }))}${el('circle', circ(0, 21, 5.5, INK, FLAT))}</g>`;
  b += mark(`.84 .42 0 .84 ${cx - r / 2} ${cy + k / 2 + 1}`) + mark(`.84 -.42 0 .84 ${cx + r / 2} ${cy + k / 2 + 1}`);
  // spin arrows
  const spin = (d, head) => el('path', path(d, 'none', { 'stroke-width': 14 })) + el('path', path(head, CREAM)) + el('path', path(d, 'none', { 'stroke-width': 6, stroke: CREAM }));
  b += spin('M276 168 Q262 128 286 100', 'M298 84 L296 112 L274 98 Z') + spin('M436 108 Q450 148 426 176', 'M414 192 L416 164 L438 178 Z');
  // plank bridge
  for (let i = 0; i < 3; i++) b += sh('rect', rect(134 + i * 30, 232, 30, 26, WOOD), 4) + el('path', path(`M${140 + i * 30} 245 L${158 + i * 30} 245`, 'none', { 'stroke-width': 2.5 }));
  b += el('rect', rect(227, 232, 30, 26, 'none', { stroke: CREAM, 'stroke-dasharray': '6 7' }));
  // people made of boxes
  const person = (shirt, hair, arms) => sh('rect', rect(-15, 26, 13, 28, '#3B3654'), 3) + sh('rect', rect(2, 26, 13, 28, '#3B3654'), 3) + arms(shirt) + sh('rect', rect(-17, -6, 34, 34, shirt), 4) +
    sh('rect', rect(-22, -46, 44, 40, SKIN), 4) + el('rect', rect(-22, -46, 44, 13, hair));
  const arm = (x, y, deg, shirt) => g(sh('rect', rect(-6, 0, 12, 30, shirt), 3) + el('rect', rect(-6, 22, 12, 10, SKIN, { 'stroke-width': 3 })), `translate(${x} ${y}) rotate(${deg})`);
  const eye = (x, y) => el('rect', rect(x, y, 5, 8, INK, FLAT));
  b += g(person(TOMATO, '#7A3E1D', (c) => arm(-16, -2, 30, c)) + eye(4, -26) + eye(14, -26) + arm(12, 2, -62, TOMATO) + sh('rect', rect(36, 4, 22, 22, WOOD), 3), 'translate(184 178)');
  // and one who got knocked off
  b += g(person(MINT, INK, (c) => arm(-16, 2, 140, c) + arm(16, 2, -140, c)) + eye(-11, -26) + eye(6, -26) + el('circle', circ(0, -12, 4, INK, FLAT)), 'translate(206 330) rotate(-24) scale(.86)');
  for (const [x, y] of [[176, 272], [204, 264], [236, 274]]) b += el('path', path(`M${x} ${y} L${x} ${y + 16}`, 'none', { stroke: CREAM, 'stroke-width': 5 }));
  b += sparkle(474, 116, 9, CREAM) + sparkle(260, 62, 11, SUN) + sparkle(416, 62, 7, CREAM);
  return svg('Spin the Block cover: a blocky player building a plank bridge from a pillar to an island where a gold lucky block spins, while another player falls and a storm closes in', PERI, b);
}

writeFileSync(new URL('../covers/city-drive.svg', import.meta.url), cityDrive());
writeFileSync(new URL('../covers/takraw.svg', import.meta.url), takraw());
writeFileSync(new URL('../covers/boatrunners.svg', import.meta.url), boatrunners());
writeFileSync(new URL('../covers/lit-roadmap.svg', import.meta.url), litRoadmap());
writeFileSync(new URL('../covers/memorizer.svg', import.meta.url), memorizer());
writeFileSync(new URL('../covers/impromptu-drills.svg', import.meta.url), impromptu());
writeFileSync(new URL('../covers/wordless.svg', import.meta.url), wordless());
writeFileSync(new URL('../covers/sci-fi-shooter.svg', import.meta.url), scifiShooter());
writeFileSync(new URL('../covers/halo.svg', import.meta.url), halo());
writeFileSync(new URL('../covers/notchbeat.svg', import.meta.url), notchBeat());
writeFileSync(new URL('../covers/mission-control.svg', import.meta.url), missionControl());
console.log('covers written');
writeFileSync(new URL('../covers/restaurant.svg', import.meta.url), restaurant());
writeFileSync(new URL('../covers/spin-the-block.svg', import.meta.url), spinTheBlock());

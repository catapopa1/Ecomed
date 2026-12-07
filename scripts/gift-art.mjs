/**
 * The /cadouri-de-sarbatori/ drawing (Cata 7 Dec 2026: "an outline drawing like on every page, but new: a gift box
 * with some of our vouchers around it, as if coming out of the box, scaled down").
 *  - frame: the band and corner circles every drawing shares (the hero's vectors, mirrored back, as service-art.mjs);
 *  - motif, drawn here in the same pen: an open box with its ribbon, the lid with a bow floating off to the left,
 *    rising trails and sparkles. Three of our real voucher fronts rise out of the box over it (`cards`, GiftArt.astro).
 * Timing: centre outwards (centre-out.mjs), one pen speed. `land`: the 4:3 version for phones, built as the service
 * drawings' (the subject as drawn, the band stretched to the sides, the corner circles moved out).
 *
 * Usage: node scripts/gift-art.mjs   → src/data/giftArt.json
 */
import fs from 'node:fs';
import { centreOut } from './centre-out.mjs';

const W = 1179, H = 1400, LW = Math.round(1400 * 4 / 3);
const NAVY = '#324a90', ORANGE = '#ec8048';
const f2 = (n) => +n.toFixed(1);

/* ── frame: as service-art.mjs ── */
const hero = JSON.parse(fs.readFileSync('src/data/heroStrokes.json', 'utf8'));
const nums = (d) => d.match(/-?[\d.]+/g).map(Number);
const ptsOf = (d) => { const n = nums(d), p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; };
const mirror = (d) => { let k = 0; return d.replace(/-?[\d.]+/g, (v) => (k++ % 2 === 0 ? +(W - +v).toFixed(1) : v)); };
const isBand = (p, xs) => p.w < 2.2 || (p.o && p.w > 4 && p.w < 5 && Math.max(...xs) - Math.min(...xs) > 300);
const frame = hero.paths.filter((p) => {
  const q = ptsOf(p.d), xs = q.map((z) => z[0]), ys = q.map((z) => z[1]);
  return isBand(p, xs) || Math.max(...xs) < 150 || Math.min(...xs) > 920 || Math.min(...ys) > 1215;
}).map((p) => {
  const xs = ptsOf(p.d).map((z) => z[0]);
  return { d: mirror(p.d), o: p.o, w: p.w, col: p.col, frame: true, band: isBand(p, xs) };
});

/* ── pen helpers: everything is built in local coordinates, then turned and placed ── */
const place = (cx, cy, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return ([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]; };
const P = (w, col, d) => ({ o: 0, w, col, d });
/** a rounded rectangle, w × h, centred on the origin, turned and placed by T */
function rrect(T, w, h, r) {
  const x0 = -w / 2, y0 = -h / 2, x1 = w / 2, y1 = h / 2;
  const pt = (x, y) => T([x, y]).map(f2).join(' ');
  return `M${pt(x0 + r, y0)}L${pt(x1 - r, y0)}A${r} ${r} 0 0 1 ${pt(x1, y0 + r)}L${pt(x1, y1 - r)}A${r} ${r} 0 0 1 ${pt(x1 - r, y1)}`
    + `L${pt(x0 + r, y1)}A${r} ${r} 0 0 1 ${pt(x0, y1 - r)}L${pt(x0, y0 + r)}A${r} ${r} 0 0 1 ${pt(x0 + r, y0)}`;
}
const line = (T, ...pts) => 'M' + pts.map((p) => T(p).map(f2).join(' ')).join('L');
const curve = (T, a, b, c, d) => `M${T(a).map(f2).join(' ')}C${[b, c, d].map((p) => T(p).map(f2).join(' ')).join(' ')}`;
const circle = (cx, cy, r, w, col) => P(w, col, `M${f2(cx - r)} ${f2(cy)}A${r} ${r} 0 1 0 ${f2(cx + r)} ${f2(cy)}A${r} ${r} 0 1 0 ${f2(cx - r)} ${f2(cy)}`);
/** a four-point sparkle */
const spark = (cx, cy, r, w, col) => { const k = r * 0.16, q = (x, y) => `${f2(x)} ${f2(y)} ${f2(x)} ${f2(y)}`;
  return P(w, col, `M${cx} ${cy - r}C${q(cx + k, cy - k)} ${cx + r} ${cy}C${q(cx + k, cy + k)} ${cx} ${cy + r}C${q(cx - k, cy + k)} ${cx - r} ${cy}C${q(cx - k, cy - k)} ${cx} ${cy - r}`); };

function gift() {
  const I = ([x, y]) => [x, y];
  const out = [
    // the box: the front, the right side, the opening's back edge
    P(6.8, NAVY, rrect(place(590, 840, 0), 380, 260, 14)),
    P(6.8, NAVY, line(I, [780, 724], [834, 672], [834, 900], [780, 956])),
    P(6.8, NAVY, line(I, [400, 724], [452, 672], [834, 672])),
    // the ribbon down the front and the side
    P(5.2, ORANGE, line(I, [568, 712], [568, 968])), P(5.2, ORANGE, line(I, [612, 712], [612, 968])),
    P(4.2, ORANGE, line(I, [807, 698], [807, 928])),
    P(5.2, ORANGE, line(I, [400, 818], [568, 818])), P(5.2, ORANGE, line(I, [612, 818], [780, 818])),
    P(5.2, ORANGE, line(I, [400, 858], [568, 858])), P(5.2, ORANGE, line(I, [612, 858], [780, 858])),
    P(4.2, ORANGE, line(I, [780, 838], [834, 786])),
  ];
  // the lid, floating up and to the right, with its ribbon and bow
  const L = place(318, 262, -16);
  out.push(P(6.8, NAVY, rrect(L, 262, 58, 12)));
  out.push(P(4.6, ORANGE, line(L, [-16, -29], [-16, 29])), P(4.6, ORANGE, line(L, [16, -29], [16, 29])));
  out.push(P(5.2, ORANGE, curve(L, [0, -30], [-38, -92], [-104, -64], [0, -30])));
  out.push(P(5.2, ORANGE, curve(L, [0, -30], [38, -92], [104, -64], [0, -30])));
  // the three vouchers rising out of the box are our real voucher fronts, laid over the drawing (GiftArt.astro, VOUCHERS below)
  // rising trails from the opening, and sparkles
  out.push(P(2.6, NAVY, 'M500 652C470 628 486 606 462 590'), P(2.6, NAVY, 'M592 648C604 626 586 610 598 588'), P(2.6, NAVY, 'M690 650C716 630 704 560 724 540'));
  out.push(spark(262, 452, 24, 4.2, ORANGE), spark(918, 318, 22, 4, ORANGE), spark(898, 606, 16, 3.6, NAVY), spark(318, 676, 14, 3.4, NAVY));
  out.push(circle(860, 200, 10, 3.4, NAVY), circle(232, 560, 8, 3.2, ORANGE));
  return out;
}

/* ── land (4:3): as service-art.mjs ── */
const xMap = (w, a, b) => { const ex = LW - w, kl = (a + ex / 2) / a, kr = (w - b + ex / 2) / (w - b);
  return (x) => (x <= a ? x * kl : x >= b ? b + ex / 2 + (x - b) * kr : x + ex / 2); };
const mapD = (d, fx) => { const t = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g); let out = '', cmd = '', k = 0;
  for (const v of t) { if (/[A-Za-z]/.test(v)) { cmd = v; k = 0; out += v; continue; }
    const n = +v; let r = n;
    if (cmd === 'A') { if (k % 7 === 5) r = fx(n); } else if (k % 2 === 0) r = fx(n);
    out += (out.match(/[A-Za-z]$/) ? '' : ' ') + f2(r); k++; }
  return out; };
function landVec(list, a, b) {
  const fx = xMap(W, a, b), ex = LW - W;
  return list.map((p) => {
    if (p.frame && !p.band) {   // a corner piece: moved whole, to its own side
      const xs = ptsOf(p.d).map((z) => z[0]), cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const dx = cx < a ? 0 : cx > b ? ex : ex / 2;
      return { ...p, d: mapD(p.d, (x) => x + dx) };
    }
    return { ...p, d: mapD(p.d, fx) };
  });
}

/* ── timing: one pen speed, then centre outwards ── */
const lenOf = (d) => { const t = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g), pts = []; let cmd = '', n = [];
  const flush = () => { const per = { M: 2, L: 2, C: 6, A: 7 }[cmd]; if (per) for (let i = 0; i + per <= n.length; i += per) pts.push([n[i + per - 2], n[i + per - 1]]); };
  for (const x of t) { if (/[A-Za-z]/.test(x)) { flush(); cmd = x; n = []; } else n.push(+x); } flush();
  let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s * 1.15; };
const timed = (list, w, h) => centreOut(list.map((p) => ({ d: p.d, o: p.o, w: p.w, col: p.col, delay: 0, dur: +Math.max(0.25, Math.min(2.2, lenOf(p.d) / 750)).toFixed(2) })), w, h);

const all = [...frame, ...gift()];
/** the real vouchers: centre, turn and width in drawing units (portrait); the 4:3 version moves them with the motif */
const VOUCHERS = [
  { id: '4.1', x: 600, y: 300, r: -5, w: 300 },
  { id: '3', x: 452, y: 500, r: -13, w: 300 },
  { id: 'VIP1', x: 742, y: 476, r: 11, w: 300 },
];
const BOX = [592, 690];   // the box's opening: where they come out of
const cards = (dx) => VOUCHERS.map((v) => ({ ...v, x: v.x + dx, from: [BOX[0] + dx, BOX[1]] }));
const out = { w: W, h: H, paths: timed(all, W, H), cards: cards(0),
  land: { w: LW, h: H, paths: timed(landVec(all, 250, 930), LW, H), cards: cards((LW - W) / 2) } };
fs.writeFileSync('src/data/giftArt.json', JSON.stringify(out));
console.log('gift', out.paths.length, 'paths; ends', Math.max(...out.paths.map((p) => p.delay + p.dur)).toFixed(2) + 's;', fs.statSync('src/data/giftArt.json').size, 'bytes');

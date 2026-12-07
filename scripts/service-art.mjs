/**
 * Builds the /servicii/ drawings as true vector lines (Cata, 29 Nov 2026: the PNGs were soft, the circles bad).
 *  - frame: the band and corner circles every voucher drawing shares, taken from the hero's clean vectors
 *    (src/data/heroStrokes.json, mirrored back: the hero art is flipped);
 *  - kineto: the stretching figure of voucher 15, traced (skeleton → strokes → smooth Bézier); the lines are
 *    bridged where the band crossed them, the small rings on the body become exact circles;
 *  - familie: a new motif drawn here in the same pen (a stethoscope whose tube forms a heart, an ECG line and
 *    the chest piece in rings), since no voucher drawing shows family medicine.
 * Timing as the hero: lines draw from their inner end outwards, a front spreading from the middle (centre-out.mjs).
 *
 * Usage: node scripts/service-art.mjs <M/desene folder>   → src/data/serviceArt.json
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { centreOut } from './centre-out.mjs';

const SRC = process.argv[2];
let W = 1179, H = 1400;
async function load(n) {
  const { data, info } = await sharp(`${SRC}/desen_voucher_${n}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}
/* ── skeleton ── */
function skeleton({ data, w, h }, thr = 90) {
  const b = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) b[i] = data[i * 4 + 3] > thr ? 1 : 0;
  const del = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (let pass = 0; pass < 2; pass++) {
      del.length = 0;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (!b[i]) continue;
        const p2 = b[i - w], p3 = b[i - w + 1], p4 = b[i + 1], p5 = b[i + w + 1], p6 = b[i + w], p7 = b[i + w - 1], p8 = b[i - 1], p9 = b[i - w - 1];
        const B = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
        if (B < 2 || B > 6) continue;
        const s = [p2, p3, p4, p5, p6, p7, p8, p9, p2];
        let A = 0; for (let k = 0; k < 8; k++) if (!s[k] && s[k + 1]) A++;
        if (A !== 1) continue;
        if (pass === 0 ? (p2 * p4 * p6 || p4 * p6 * p8) : (p2 * p4 * p8 || p2 * p6 * p8)) continue;
        del.push(i);
      }
      for (const i of del) b[i] = 0;
      if (del.length) changed = true;
    }
  }
  return b;
}

const N8 = (w) => [-w - 1, -w, -w + 1, -1, 1, w - 1, w, w + 1];

/* ── pieces between junctions/ends, then joined across crossings ── */
function strokes(b, w, h) {
  const nb = N8(w);
  const deg = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) if (b[i]) { let d = 0; for (const o of nb) if (b[i + o]) d++; deg[i] = d; }
  const isNode = (i) => deg[i] !== 2;
  const used = new Set(); // edge keys "a-b" of pixel steps
  const key = (a, c) => (a < c ? a + '-' + c : c + '-' + a);
  const pieces = [];
  const walk = (start, next) => {
    const path = [start, next]; used.add(key(start, next));
    let prev = start, cur = next;
    while (!isNode(cur)) {
      let nx = -1;
      for (const o of nb) { const j = cur + o; if (b[j] && j !== prev && !used.has(key(cur, j))) { nx = j; break; } }
      if (nx < 0) break;
      used.add(key(cur, nx)); path.push(nx); prev = cur; cur = nx;
      if (cur === start) break;
    }
    return path;
  };
  for (let i = 0; i < w * h; i++) if (b[i] && isNode(i) && deg[i] > 0)
    for (const o of nb) { const j = i + o; if (b[j] && !used.has(key(i, j))) pieces.push(walk(i, j)); }
  for (let i = 0; i < w * h; i++) if (b[i] && deg[i] === 2) // closed loops (circles)
    for (const o of nb) { const j = i + o; if (b[j] && !used.has(key(i, j))) pieces.push(walk(i, j)); }

  // junction clusters: neighbouring node pixels form one junction
  const P = pieces.map((p) => p.map((i) => [i % w, (i / w) | 0]));
  const ends = [];
  P.forEach((p, k) => { if (p.length < 2) return; ends.push({ k, at: 0 }, { k, at: 1 }); });
  const endPt = (e) => (e.at ? P[e.k][P[e.k].length - 1] : P[e.k][0]);
  const dirOut = (e) => { // direction pointing from the junction into the piece
    const p = P[e.k], n = Math.min(10, p.length - 1);
    const a = e.at ? p[p.length - 1] : p[0], c = e.at ? p[p.length - 1 - n] : p[n];
    const dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l];
  };
  // group ends that sit within 4 px of each other
  const groups = [];
  for (const e of ends) {
    const q = endPt(e);
    let g = groups.find((g) => Math.hypot(g.x - q[0], g.y - q[1]) < 4.5);
    if (!g) { g = { x: q[0], y: q[1], list: [] }; groups.push(g); }
    g.list.push(e);
  }
  const link = new Map(); // "k:at" -> {k, at}
  for (const g of groups) {
    if (g.list.length < 2) continue;
    const L = g.list.map((e) => ({ e, d: dirOut(e) }));
    const pairs = [];
    for (let a = 0; a < L.length; a++) for (let c = a + 1; c < L.length; c++) {
      if (L[a].e.k === L[c].e.k) continue;
      pairs.push([L[a].d[0] * L[c].d[0] + L[a].d[1] * L[c].d[1], a, c]);
    }
    pairs.sort((x, y) => x[0] - y[0]);
    const taken = new Set();
    for (const [dot, a, c] of pairs) {
      if (dot > -0.55 || taken.has(a) || taken.has(c)) continue;
      taken.add(a); taken.add(c);
      link.set(`${L[a].e.k}:${L[a].e.at}`, L[c].e); link.set(`${L[c].e.k}:${L[c].e.at}`, L[a].e);
    }
  }
  // chain pieces through the links
  const done = new Set(), out = [];
  const chainFrom = (k, at) => { // start at piece k, entering at end `at`
    let pts = [];
    let cur = { k, at };
    while (cur && !done.has(cur.k)) {
      done.add(cur.k);
      const p = cur.at ? [...P[cur.k]].reverse() : P[cur.k];
      pts = pts.concat(pts.length ? p.slice(1) : p);
      const exit = { k: cur.k, at: cur.at ? 0 : 1 };
      cur = link.get(`${exit.k}:${exit.at}`);
    }
    return pts;
  };
  P.forEach((p, k) => { // start from free ends first
    if (done.has(k) || p.length < 2) return;
    if (!link.has(`${k}:0`)) out.push(chainFrom(k, 0));
    else if (!link.has(`${k}:1`)) out.push(chainFrom(k, 1));
  });
  P.forEach((p, k) => { if (!done.has(k) && p.length >= 2) out.push(chainFrom(k, 0)); });
  return out.filter((p) => len(p) > 14);
}
const len = (p) => { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };

/* ── simplify + smooth ── */
function rdp(p, eps) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p[p.length - 1]];
  let dmax = 0, idx = 0;
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < p.length - 1; i++) {
    const d = Math.abs(dy * p[i][0] - dx * p[i][1] + b[0] * a[1] - b[1] * a[0]) / l;
    if (d > dmax) { dmax = d; idx = i; }
  }
  if (dmax < eps) return [a, b];
  return rdp(p.slice(0, idx + 1), eps).slice(0, -1).concat(rdp(p.slice(idx), eps));
}

const dist = (m) => {
  const d = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) d[i] = m[i] ? 1e9 : 0;
  for (let y = 1; y < H; y++) for (let x = 1; x < W - 1; x++) { const i = y*W+x; if (!d[i]) continue; d[i] = Math.min(d[i], d[i-1]+1, d[i-W]+1, d[i-W-1]+1.414, d[i-W+1]+1.414); }
  for (let y = H - 2; y >= 0; y--) for (let x = W - 2; x > 0; x--) { const i = y*W+x; if (!d[i]) continue; d[i] = Math.min(d[i], d[i+1]+1, d[i+W]+1, d[i+W+1]+1.414, d[i+W-1]+1.414); }
  return d;
};
const smooth = (p, k = 3) => p.map((q, i) => {
  if (i < 1 || i > p.length - 2) return q;
  let sx = 0, sy = 0, n = 0;
  for (let j = Math.max(0, i - k); j <= Math.min(p.length - 1, i + k); j++) { sx += p[j][0]; sy += p[j][1]; n++; }
  return [sx / n, sy / n];
});
const f2 = (n) => +n.toFixed(1);
const bez = (pts) => { // Catmull-Rom -> cubic
  const p = pts; let s = `M${f2(p[0][0])} ${f2(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    s += `C${f2(p1[0] + (p2[0] - p0[0]) / 6)} ${f2(p1[1] + (p2[1] - p0[1]) / 6)} ${f2(p2[0] - (p3[0] - p1[0]) / 6)} ${f2(p2[1] - (p3[1] - p1[1]) / 6)} ${f2(p2[0])} ${f2(p2[1])}`;
  }
  return s;
};
function join(list, gap = 10, dotMax = -0.85, endOk = () => true) {
  const L = list.map((p) => [...p]);
  const dir = (p, atEnd) => { const n = Math.min(12, p.length - 1); const a = atEnd ? p[p.length - 1] : p[0], b = atEnd ? p[p.length - 1 - n] : p[n]; const dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  let merged = true;
  while (merged) {
    merged = false;
    let best = null;
    for (let i = 0; i < L.length; i++) for (const ai of [0, 1]) for (let j = i + 1; j < L.length; j++) for (const aj of [0, 1]) {
      const pa = ai ? L[i].at(-1) : L[i][0], pb = aj ? L[j].at(-1) : L[j][0];
      const d = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]); if (d > gap || !endOk(pa) || !endOk(pb)) continue;
      const da = dir(L[i], ai), db = dir(L[j], aj);
      if (da[0] * db[0] + da[1] * db[1] > dotMax) continue;
      if (d > 1.5) { const gx = (pb[0] - pa[0]) / d, gy = (pb[1] - pa[1]) / d; if (gx * da[0] + gy * da[1] < 0.7) continue; }
      if (!best || d < best.d) best = { d, i, ai, j, aj };
    }
    if (best) {
      const { i, ai, j, aj } = best;
      const a = ai ? L[i] : [...L[i]].reverse(), b = aj ? [...L[j]].reverse() : L[j];
      L[i] = a.concat(b); L.splice(j, 1); merged = true;
    }
  }
  return L;
}
const fitCircle = (p) => {
  let sx = 0, sy = 0; for (const [x, y] of p) { sx += x; sy += y; } const mx = sx / p.length, my = sy / p.length;
  let suu = 0, svv = 0, suv = 0, suuu = 0, svvv = 0, suvv = 0, svuu = 0;
  for (const [x, y] of p) { const u = x - mx, v = y - my; suu += u * u; svv += v * v; suv += u * v; suuu += u * u * u; svvv += v * v * v; suvv += u * v * v; svuu += v * u * u; }
  const det = suu * svv - suv * suv; if (Math.abs(det) < 1e-6) return null;
  const bu = (suuu + suvv) / 2, bv = (svvv + svuu) / 2;
  const uc = (bu * svv - bv * suv) / det, vc = (bv * suu - bu * suv) / det;
  const cx = uc + mx, cy = vc + my, r = Math.sqrt(uc * uc + vc * vc + (suu + svv) / p.length);
  let e = 0; for (const [x, y] of p) e += (Math.hypot(x - cx, y - cy) - r) ** 2;
  return { cx, cy, r, rms: Math.sqrt(e / p.length) };
};

/* ───────────── frame: band + corner circles from the hero vectors, mirrored back ───────────── */
const hero = JSON.parse(fs.readFileSync('src/data/heroStrokes.json', 'utf8'));
const nums = (d) => d.match(/-?[\d.]+/g).map(Number);
const ptsOf = (d) => { const n = nums(d), p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; };
const mirror = (d) => { let k = 0; return d.replace(/-?[\d.]+/g, (v) => (k++ % 2 === 0 ? +(W - +v).toFixed(1) : v)); };
const frame = hero.paths.filter((p) => {
  const q = ptsOf(p.d), xs = q.map((z) => z[0]), ys = q.map((z) => z[1]);
  const band = p.w < 2.2 || (p.o && p.w > 4 && p.w < 5 && Math.max(...xs) - Math.min(...xs) > 300);
  return band || Math.max(...xs) < 150 || Math.min(...xs) > 920 || Math.min(...ys) > 1215;
}).map((p) => {
  const q = ptsOf(p.d), xs = q.map((z) => z[0]);
  const band = p.w < 2.2 || (p.o && p.w > 4 && p.w < 5 && Math.max(...xs) - Math.min(...xs) > 300);
  return { ...p, band, d: mirror(p.d), pts: ptsOf(mirror(p.d)) };
});

/* exact circle as two arcs (so a draw-in can run both halves) */
const circle = (cx, cy, r, o, w, col) => ({ o, w, col, d: `M${f2(cx - r)} ${f2(cy)}A${f2(r)} ${f2(r)} 0 1 0 ${f2(cx + r)} ${f2(cy)}A${f2(r)} ${f2(r)} 0 1 0 ${f2(cx - r)} ${f2(cy)}`, pts: [[cx - r, cy], [cx, cy + r], [cx + r, cy], [cx, cy - r]] });
const NAVY = '#324a90', ORANGE = '#ec8048';

/* ───────────── kineto: the figure of voucher 15 ───────────── */
async function kineto() {
  const A = await load('15'), refs = await Promise.all(['16', '17', '14'].map(load));
  W = A.w; H = A.h; const D = A.data;
  // the shared frame = what all three other drawings also have there (their own motifs differ)
  const near = (img, i, R) => { const x = i % W, y = (i / W) | 0; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && img.data[(Y * W + X) * 4 + 3] > 40) return true; } return false; };
  // the two ring sets (neck, hip) are redrawn as exact circles; their pixels are left out of the tracing
  const RC = [[657, 394], [528, 622]];
  const inRing = (i) => { const x = i % W, y = (i / W) | 0; return RC.some(([cx, cy]) => Math.hypot(x - cx, y - cy) < 46); };
  const lines = [];
  const m = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const r = D[i * 4], g = D[i * 4 + 1], b = D[i * 4 + 2], a = D[i * 4 + 3]; if (a < 90) continue;
    const L = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
    if (r > b + 30 || L > 0.62 || inRing(i)) continue;
    if (refs.every((img) => near(img, i, 3))) continue;
    m[i] = 1;
  }
  const md = new Uint8Array(W * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (m[i] || m[i - 1] || m[i + 1] || m[i - W] || m[i + W]) md[i] = 1; }
  const dt = dist(m);
  const img = { data: new Uint8Array(W * H * 4), w: W, h: H }; for (let i = 0; i < W * H; i++) img.data[i * 4 + 3] = md[i] ? 255 : 0;
  for (const p of join(strokes(skeleton(img, 128), W, H), 14, -0.8).filter((p) => len(p) > 16)) {
    const ds = p.map(([x, y]) => dt[y * W + x]).sort((a, b) => a - b);
    lines.push({ p, wdt: Math.max(2.5, 2 * ds[(ds.length * 0.5) | 0] - 0.5) });
  }
  // bridge the figure across the band (its lines were cut where the band ran over them): only ends in the band rows
  const inBand = ([, y]) => y > 870 && y < 1270;
  const L = join(join(lines.map((l) => l.p), 70, -0.85), 240, -0.85, inBand).filter((p) => len(p) > 40);
  const widthOf = (p) => { const ds = p.map(([x, y]) => dt[y * W + x]).filter((v) => v > 0).sort((a, b) => a - b); return ds.length ? 2 * ds[(ds.length * 0.5) | 0] - 0.5 : 4; };
  const fig = L.filter((p) => widthOf(p) >= 3.4 || len(p) > 260).map((p) => { let q = p; for (let k = 0; k < 3; k++) q = smooth(q, 5); return { o: 0, w: +Math.min(7.2, Math.max(3, widthOf(p))).toFixed(2), col: NAVY, pts: rdp(q, 0.45) }; });
  const ringOut = RC.flatMap(([cx, cy]) => [circle(cx, cy, 40, 1, 5, ORANGE), circle(cx, cy, 30, 0, 2.6, NAVY), circle(cx, cy, 21, 1, 4.6, ORANGE)]);
  if (process.env.DEBUG) console.log('kineto lines', fig.length);
  return [...fig.map((s) => ({ ...s, d: bez(s.pts) })), ...ringOut];
}

/* ───────────── familie: stethoscope heart, drawn here ───────────── */
function familie() {
  W = 1179; H = 1400;
  const P = (o, w, col, d) => ({ o, w, col, d, pts: ptsOf(d) });
  const out = [
    // ear tubes from the ear tips down into the Y
    P(0, 6.8, NAVY, 'M452 214C430 300 428 372 470 432C506 482 556 506 590 540'),
    P(0, 6.8, NAVY, 'M727 214C749 300 751 372 709 432C673 482 623 506 590 540'),
    // ear tips
    P(0, 11, NAVY, 'M438 196L466 232'), P(0, 11, NAVY, 'M741 196L713 232'),
    // the tube: down into the heart's notch, around the left lobe to the tip, up the right lobe, then out to the chest piece
    P(0, 6.8, NAVY, 'M590 540L590 640C566 584 470 560 418 616C360 680 392 772 470 842C520 888 566 924 590 952C614 924 660 888 710 842C788 772 820 680 762 616C722 572 668 574 640 600'),
    P(0, 6.8, NAVY, 'M640 600C612 628 616 664 652 676C720 700 830 728 860 832C884 914 852 990 812 1028'),
    // chest piece
    circle(790, 1060, 46, 0, 6.8, NAVY), circle(790, 1060, 26, 0, 4.2, NAVY),
    circle(790, 1060, 72, 1, 4.6, ORANGE), circle(790, 1060, 98, 1, 4.6, ORANGE), circle(790, 1060, 126, 0, 2.6, NAVY),
    // ECG line through the heart
    P(1, 5.2, ORANGE, 'M440 744L520 744L540 714L566 800L596 664L622 770L640 744L740 744'),
  ];
  return out;
}

/* ───────────── timing (hero rules) ───────────── */
function timed(list) {
  const PEN = 750, FRONT = 320, C = [W / 2, H * 0.47], rC = (q) => Math.hypot(q[0] - C[0], q[1] - C[1]);
  const R0 = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(rC));
  const paths = list.map((s) => {
    const q = s.pts, start = q.reduce((a, b) => (rC(b) > rC(a) ? b : a), q[0]);
    return { d: s.d, o: s.o, w: s.w, col: s.col, delay: +(0.15 + Math.max(0, R0 - rC(start)) / FRONT).toFixed(2), dur: +Math.max(0.25, len(q) / PEN).toFixed(2) };
  });
  const lag = Math.min(...paths.map((p) => p.delay)) - 0.15;
  for (const p of paths) p.delay = +(p.delay - lag).toFixed(2);
  return centreOut(paths.sort((a, b) => a.o - b.o), W, H);   // then centre outwards (Cata 6 Dec)
}

/* ───────────── beauty: the face of voucher 7 stays the picture (Cata: "only the face looks good"); it draws
   itself through a mask: these are the picture's own lines, traced roughly and stroked wide, so the dash
   animation uncovers the real art line by line. Same crop as src/assets/desene/desen-7.png (face centred). ── */
async function beautyMask(given) {
  let D;
  if (given) { W = given.w; H = given.h; D = given.data; } else {
    const X0 = 91, CW = 1088;
    const full = await load('7');
    W = CW; H = full.h;
    D = new Uint8Array(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = (y * full.w + x + X0) * 4, d = (y * W + x) * 4; for (let k = 0; k < 4; k++) D[d + k] = full.data[s + k]; }
  }
  const m = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) m[i] = D[i * 4 + 3] > 35 ? 1 : 0;
  const md = new Uint8Array(W * H);   // close small gaps (and merge the band's fine lines into strands)
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) { let on = 0; for (let dy = -2; dy <= 2 && !on; dy++) for (let dx = -2; dx <= 2; dx++) if (m[(y + dy) * W + x + dx]) { on = 1; break; } md[y * W + x] = on; }
  const dt = dist(md);
  const img = { data: new Uint8Array(W * H * 4), w: W, h: H }; for (let i = 0; i < W * H; i++) img.data[i * 4 + 3] = md[i] ? 255 : 0;
  const list = join(strokes(skeleton(img, 128), W, H), 16, -0.7).filter((p) => len(p) > 16).map((p) => {
    const ds = p.map(([x, y]) => dt[y * W + x]).sort((a, b) => a - b);
    return { o: 0, col: '#fff', w: +(2 * ds[(ds.length * 0.9) | 0] + 10).toFixed(1), pts: rdp(smooth(p, 2), 1.4) };
  });
  return list.map((s) => ({ ...s, d: bez(s.pts) }));
}

/* ───────────── landscape (Cata, phones: "adapt the drawings and make them landscape") ─────────────
   The subject in the middle stays as drawn; the band on either side is stretched sideways (its waves just get
   longer) and the corner circles move out to the new corners, unchanged. LW = 4:3 at the same height. */
const LW = Math.round(1400 * 4 / 3);
/** piecewise x: [0,a] stretched, [a,b] moved by half the extra, [b,w] stretched */
const xMap = (w, a, b) => { const ex = LW - w, kl = (a + ex / 2) / a, kr = (w - b + ex / 2) / (w - b);
  return (x) => (x <= a ? x * kl : x >= b ? b + ex / 2 + (x - b) * kr : x + ex / 2); };
const mapD = (d, fx) => { const t = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g); let out = '', cmd = '', k = 0;
  for (const v of t) { if (/[A-Za-z]/.test(v)) { cmd = v; k = 0; out += v; continue; }
    const n = +v; let r = n;
    if (cmd === 'A') { if (k % 7 === 5) r = fx(n); } else if (k % 2 === 0) r = fx(n);
    out += (out.match(/[A-Za-z]$/) ? '' : ' ') + f2(r); k++; }
  return out; };
const shiftD = (d, dx) => mapD(d, (x) => x + dx);
function landVec(list, a, b) {
  const fx = xMap(W, a, b), ex = LW - W;
  return list.map((p) => {
    if (p.frame && !p.band) {   // a corner piece: moved whole, to its own side
      const xs = p.pts.map((z) => z[0]), cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const dx = cx < a ? 0 : cx > b ? ex : ex / 2;
      return { ...p, d: shiftD(p.d, dx), pts: p.pts.map(([x, y]) => [x + dx, y]) };
    }
    return { ...p, d: mapD(p.d, fx), pts: p.pts.map(([x, y]) => [fx(x), y]) };
  });
}
/** the beauty picture: sides stretched as the vectors, its circles and corner arcs cut out and put back unstretched */
async function beautyLand() {
  const X0 = 91, CW = 1088, a = 185, b = 900, ex = LW - CW;
  const img = sharp(`${SRC}/desen_voucher_7.png`).extract({ left: X0, top: 0, width: CW, height: 1400 });
  const crop = await img.png().toBuffer();
  const part = (l, w, nw) => sharp(crop).extract({ left: l, top: 0, width: w, height: 1400 }).resize({ width: Math.round(nw), height: 1400, fit: 'fill' }).png().toBuffer();
  const lw = Math.round(a + ex / 2), rw = LW - lw - (b - a);
  let base = await sharp({ create: { width: LW, height: 1400, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: await part(0, a, lw), left: 0, top: 0 }, { input: await part(a, b - a, b - a), left: lw, top: 0 }, { input: await part(b, CW - b, rw), left: lw + b - a, top: 0 }]).png().toBuffer();
  const fx = xMap(CW, a, b);
  // [x0, y0, x1, y1] in the crop: the corner arcs and the small circles (none touch the band)
  const bits = [[0, 0, 172, 276], [64, 264, 116, 316], [0, 344, 42, 416], [24, 1134, 76, 1186], [78, 1204, 152, 1278], [0, 1248, 46, 1302],
    [848, 128, 912, 192], [944, 98, 1028, 182], [968, 228, 1012, 272], [994, 1104, 1046, 1156], [900, 1168, CW, 1400]];
  const clear = [], put = [];
  for (const [x0, y0, x1, y1] of bits) {
    const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2;
    const L = Math.round(fx(x0)), R = Math.round(fx(x1));
    clear.push({ input: { create: { width: Math.max(1, R - L), height: h, channels: 4, background: '#000' } }, left: L, top: y0, blend: 'dest-out' });
    const dx = cx < a ? 0 : cx > b ? ex : ex / 2;
    put.push({ input: await sharp(crop).extract({ left: x0, top: y0, width: w, height: h }).png().toBuffer(), left: Math.round(x0 + dx), top: y0 });
  }
  base = await sharp(base).composite(clear).png().toBuffer();
  base = await sharp(base).composite(put).png().toBuffer();
  await sharp(base).resize({ width: 1600 }).png({ compressionLevel: 9 }).toFile('src/assets/desene/desen-7-land.png');
  const { data, info } = await sharp(base).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

const fr = frame.map((p) => ({ ...p, frame: true }));
const kinL = await kineto(), famL = familie();
const kin = timed([...fr, ...kinL]), fam = timed([...fr, ...famL]);
const bm = await beautyMask(), beauty = { w: W, h: H, paths: timed(bm) };
W = 1179; H = 1400;
const lk = landVec([...fr, ...kinL], 250, 930), lf = landVec([...fr, ...famL], 250, 930);
const lb = await beautyLand();
W = LW; H = 1400;
const land = { w: LW, h: 1400, kineto: timed(lk), familie: timed(lf), beauty: { w: LW, h: 1400, paths: timed(await beautyMask(lb)) } };
const out = { w: 1179, h: 1400, kineto: kin, familie: fam, beauty, land };
fs.writeFileSync('src/data/serviceArt.json', JSON.stringify(out));
console.log('land', land.kineto.length, land.familie.length, land.beauty.paths.length, 'kineto', out.kineto.length, 'familie', out.familie.length, 'beauty mask', beauty.paths.length, 'bytes', fs.statSync('src/data/serviceArt.json').size);

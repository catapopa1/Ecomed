/**
 * Drawing timing, centre outwards (Cata 6 Dec: "make the drawing animations begin from the centre").
 * Every line starts at its end nearest the middle of the art and draws outwards; a front spreads from the
 * middle, so a line starts when the front reaches its inner end. One pen speed (the dur is kept).
 * Lines whose inner end is their last point get rev: true (the component draws them from the end, so the
 * path data itself is never touched: the hero's face lines stay as they are).
 * The generators (hero-strokes.mjs, service-art.mjs) call centreOut() before writing; run on its own it
 * redoes the timing of the JSON already in src/data:  node scripts/centre-out.mjs
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const FRONT = 320; // px per second: how fast the start front spreads from the middle

/** the on-curve points of an absolute M/L/C/A path */
function points(d) {
  const t = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g); const out = []; let cmd = '', nums = [];
  const flush = () => {
    const per = { M: 2, L: 2, C: 6, A: 7 }[cmd]; if (!per) return;
    for (let i = 0; i + per <= nums.length; i += per) out.push([nums[i + per - 2], nums[i + per - 1]]);
  };
  for (const x of t) { if (/[A-Za-z]/.test(x)) { flush(); cmd = x.toUpperCase(); nums = []; } else nums.push(+x); }
  flush();
  return out;
}

/** paths: [{ d, delay, dur, ... }] in a w×h viewBox → the same paths, retimed centre-out */
export function centreOut(paths, w, h) {
  const C = [w / 2, h * 0.47], rC = (q) => Math.hypot(q[0] - C[0], q[1] - C[1]);
  const out = paths.map((p) => {
    const q = points(p.d), a = q[0], b = q.at(-1);
    const closed = Math.hypot(a[0] - b[0], a[1] - b[1]) < 6;
    const r = closed ? Math.min(...q.map(rC)) : Math.min(rC(a), rC(b));
    const { rev, ...rest } = p;
    return { ...rest, ...(!closed && rC(b) < rC(a) ? { rev: 1 } : {}), delay: 0.15 + r / FRONT };
  });
  const lag = Math.min(...out.map((p) => p.delay)) - 0.15; // start with the first line, no empty wait
  for (const p of out) p.delay = +(p.delay - lag).toFixed(2);
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const H = 'src/data/heroStrokes.json', S = 'src/data/serviceArt.json';
  const h = JSON.parse(fs.readFileSync(H, 'utf8')), s = JSON.parse(fs.readFileSync(S, 'utf8'));
  h.paths = centreOut(h.paths, h.w, h.h);
  for (const set of [s, s.land]) {
    set.kineto = centreOut(set.kineto, set.w, set.h);
    set.familie = centreOut(set.familie, set.w, set.h);
    set.beauty.paths = centreOut(set.beauty.paths, set.beauty.w, set.beauty.h);
  }
  fs.writeFileSync(H, JSON.stringify(h)); fs.writeFileSync(S, JSON.stringify(s));
  const end = (a) => Math.max(...a.map((p) => p.delay + p.dur)).toFixed(2) + 's';
  console.log('hero', end(h.paths), 'kineto', end(s.kineto), 'familie', end(s.familie), 'beauty', end(s.beauty.paths));
}

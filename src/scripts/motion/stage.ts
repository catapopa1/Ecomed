/**
 * The stage (D1 test, Cata 25 Nov 2026: "not just simple scroll between sections, but animations").
 * All scenes are stacked full-screen layers inside one pinned stage; the scroll drives one timeline.
 * Each scene names how it ENTERS with data-tx; between transitions a scene "holds": if it is taller
 * than the screen its content scrolls inside it; [data-htrack] scrolls sideways; [data-quotes] steps.
 *
 *   <div data-stage> <div class="scene">…</div> <div class="scene" data-tx="zoomslide">…</div> … </div>
 *
 * Scrubbed, so scrolling up plays everything backwards. No JS / reduced motion: the scenes are
 * ordinary stacked sections (nothing is hidden by CSS; from-states are set here).
 */
import { gsap, ScrollTrigger } from './core';
import { getLenis } from './smooth';

type Tx = (tl: gsap.core.Timeline, a: HTMLElement, b: HTMLElement, t: number, d: number) => void;

/** a scene's content box (the Section inside the layer) */
const body = (s: HTMLElement) => s.firstElementChild as HTMLElement;
/** its content (moved, never scaled up: see the rule below) */
const inner = (s: HTMLElement) => body(s).querySelector<HTMLElement>(':scope > .section-inner') ?? body(s);

/* Rule: nothing is ever scaled ABOVE 1. Chrome rasterises a layer at its resting size; enlarging it shows a
   blurry copy that keeps snapping sharp mid-animation (Cata: "like a TV cable not properly put in"). */
const TX: Record<string, { d: number; run: Tx }> = {
  /** Cata's idea: the screen zooms out, slides away sideways, the next arrives zoomed out and zooms in */
  zoomslide: {
    d: 1.6,
    run(tl, a, b, t, d) {
      const r = '2.2rem';
      const g = 'sine.inOut';
      tl.to(a, { scale: 0.78, borderRadius: r, duration: d * 0.3, ease: g }, t)
        .fromTo(b, { xPercent: 112, scale: 0.78, borderRadius: r }, { xPercent: 0, duration: d * 0.42, ease: g }, t + d * 0.29)
        .to(a, { xPercent: -112, duration: d * 0.42, ease: g }, t + d * 0.29)
        .to(b, { scale: 1, borderRadius: 0, duration: d * 0.3, ease: g }, t + d * 0.7);
    },
  },
  /** a circle opens from the centre and the next scene grows out of it; the old one sinks back */
  iris: {
    d: 1.2,
    run(tl, a, b, t, d) {
      tl.fromTo(b, { clipPath: 'circle(0vmax at 50% 55%)' }, { clipPath: 'circle(82vmax at 50% 55%)', duration: d, ease: 'none' }, t)
        .fromTo(inner(b), { y: '3rem', opacity: 0.3 }, { y: 0, opacity: 1, duration: d, ease: 'none' }, t)
        .to(a, { scale: 0.88, rotate: -2, duration: d, ease: 'none' }, t);
    },
  },
  /** a window opens in the middle of the old scene, then we fly through it into the new one.
   *  The clip-path is written by hand each frame: the browser shortens inset() values when it reads them back,
   *  and tweening between a shortened and a full value made the window jump (Cata: "it instantly appears"). */
  portal: {
    d: 1.5,
    run(tl, a, b, t, d) {
      const st = { p: 0 };
      const lerp = (x: number, y: number, u: number) => x + (y - x) * u;
      const ease = gsap.parseEase('sine.inOut');
      const draw = () => {
        // 0 → 0.4: the window opens to 52% × 48% of the screen; 0.4 → 1: it grows to the full screen
        const p = st.p;
        let v: number, h: number, r: number;
        if (p < 0.4) { const u = ease(p / 0.4); v = lerp(50, 24, u); h = lerp(50, 26, u); r = 2.6; }
        else { const u = ease((p - 0.4) / 0.6); v = lerp(24, 0, u); h = lerp(26, 0, u); r = lerp(2.6, 0, u); }
        b.style.clipPath = `inset(${v}% ${h}% ${v}% ${h}% round ${r}rem)`;
      };
      draw();
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, ease: 'none', onUpdate: draw, immediateRender: false }, t)
        .fromTo(inner(b), { y: '2.5rem' }, { y: 0, duration: d, ease: 'none' }, t)
        .to(a, { scale: 0.9, opacity: 0.5, duration: d, ease: 'none' }, t);
    },
  },
  /** vertical blinds: the new scene rises in staggered columns (Codrops SVG-mask column pattern, in clip-path) */
  blinds: {
    d: 1.3,
    run(tl, a, b, t, d) {
      const N = 9, lag = 0.35;              // each column starts lag/N of the way after the previous
      const st = { p: 0 };
      const ease = gsap.parseEase('sine.inOut');
      const draw = () => {
        let pts = '0% 100%';
        for (let k = 0; k < N; k++) {
          const local = Math.min(1, Math.max(0, (st.p * (1 + lag) - (k / (N - 1)) * lag)));
          const top = (1 - ease(local)) * 100;
          const x0 = (k / N) * 100, x1 = ((k + 1) / N) * 100 + 0.05;
          pts += `,${x0}% 100%,${x0}% ${top}%,${x1}% ${top}%,${x1}% 100%`;
        }
        b.style.clipPath = `polygon(${pts},100% 100%)`;
      };
      draw();                              // hidden from the start (no frame of the full scene)
      tl.fromTo(st, { p: 0 }, { p: 1, duration: d, onUpdate: draw }, t)
        .fromTo(body(b), { yPercent: 8 }, { yPercent: 0, duration: d, ease: 'none' }, t)
        .to(a, { yPercent: -10, scale: 0.94, duration: d, ease: 'none' }, t);
    },
  },
  /** the stage turns like a cube: the old face tips away upwards, the new one comes up from below */
  cube: {
    d: 1.3,
    run(tl, a, b, t, d) {
      // origin set (not tweened) at the start: a tweened origin made the old face drift (Cata: "it glitches")
      tl.set(a, { transformOrigin: '50% 100%' }, t)
        .to(a, { yPercent: -100, rotateX: 62, duration: d, ease: 'none' }, t)
        .fromTo(b, { yPercent: 100, rotateX: -62, transformOrigin: '50% 0%' }, { yPercent: 0, rotateX: 0, duration: d, ease: 'none' }, t);
    },
  },
  /** a diagonal wipe sweeps across from the left; the old scene drifts away to the left and dims */
  diagonal: {
    d: 1.2,
    run(tl, a, b, t, d) {
      tl.fromTo(b, { clipPath: 'polygon(0% 0%, 0% 0%, -35% 100%, -35% 100%)' }, { clipPath: 'polygon(0% 0%, 135% 0%, 100% 100%, -35% 100%)', duration: d, ease: 'none' }, t)
        .fromTo(body(b), { xPercent: 8 }, { xPercent: 0, duration: d, ease: 'none' }, t)
        .to(a, { xPercent: -14, opacity: 0.4, duration: d, ease: 'none' }, t);
    },
  },
  /** the last card lifts up over the stage with rounded top corners; the old one falls back and dims */
  lift: {
    d: 1.1,
    run(tl, a, b, t, d) {
      tl.fromTo(b, { yPercent: 100, borderRadius: '2.6rem 2.6rem 0 0' }, { yPercent: 0, borderRadius: '0rem 0rem 0 0', duration: d, ease: 'none' }, t)
        .to(a, { scale: 0.9, yPercent: -4, opacity: 0.35, transformOrigin: '50% 0%', duration: d, ease: 'none' }, t);
    },
  },
};

/** Vouchere (Cata 29 Nov 2026): the 21st.dev "Animated Gallery" as a stretch of the stage timeline. The title leaves
 *  upwards while the wall comes up from below lying back (rotateX 75°), stands up, then settles (it is laid out 1.2×
 *  big and shrinks to its size, never scaled above 1) while the outer columns and the middle one drift apart.
 *  Returns its length in screens. Desktop only (phones: a plain list). */
function wallSegment(tl: gsap.core.Timeline, scene: HTMLElement, wall: HTMLElement, t: number) {
  const lift = wall.closest<HTMLElement>('[data-wall-lift]') ?? wall;
  const head = scene.querySelector<HTMLElement>('[data-wall-head]');
  const L = 2.6;
  if (head) tl.fromTo(head, { y: 0, opacity: 1 }, { y: '-55vh', opacity: 0, duration: 0.9 }, t);
  tl.fromTo(lift, { y: '44vh' }, { y: 0, duration: 1.1 }, t)
    .fromTo(wall, { rotateX: 75 }, { rotateX: 0, duration: 1.3 }, t)
    .fromTo(wall, { scale: 1 }, { scale: 1 / 1.2, duration: 1, ease: 'sine.inOut' }, t + 1.3)
    .fromTo(wall.querySelectorAll('[data-col="side"]'), { yPercent: -10 }, { yPercent: 0, duration: 1.1 }, t + 1.3)
    .fromTo(wall.querySelectorAll('[data-col="mid"]'), { yPercent: 15 }, { yPercent: 0, duration: 1.1 }, t + 1.3);
  return L;
}

let recSpan: [number, number, number] | null = null;
let recApply: ((t: number) => void) | null = null;   // [scene index, first stop, last stop] of the recommendations
const nativePager = (y: number, slow?: boolean) => {
  // phones: pager.ts glides (slow, for a jump link); the browser's own smooth scroll otherwise
  const d = { y, slow, done: false };
  if (matchMedia('(max-width: 820px)').matches) dispatchEvent(new CustomEvent('pager:glide', { detail: d }));
  if (!d.done) scrollTo({ top: y, behavior: 'smooth' });
};
let pageTo = nativePager;
/** paging.ts hands over its glide so the skip button moves like a scroll (slow: a jump link, calmer still) */
export function setPager(fn: ((y: number, slow?: boolean) => void) | null) { pageTo = fn ?? nativePager; }
/** a small seeded random, so each card's curves are the same on every visit */
const rnd = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
type Pt = [number, number];
type Curve = [Pt, Pt, Pt, Pt];
const bez = ([p0, p1, p2, p3]: Curve, u: number): Pt => {
  const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
};
const SVGNS = 'http://www.w3.org/2000/svg';

function recLines(tl: gsap.core.Timeline, scene: HTMLElement, box: HTMLElement, getT: () => number, setT: (x: number) => void, stops: number[], idx: number) {
  const cards = [...box.querySelectorAll<HTMLElement>('.q')];
  const wash = [...box.querySelectorAll<HTMLElement>('.rec-wash i')];
  if (cards.length < 2) return;
  // measure the layout with the stage's own transforms off (the entrance has already set its from-state)
  const sec = body(scene), keep = [scene.style.transform, sec.style.transform];
  scene.style.transform = sec.style.transform = 'none';
  const sr = sec.getBoundingClientRect(), cr = cards[0].getBoundingClientRect();
  scene.style.transform = keep[0]; sec.style.transform = keep[1];
  const W = sr.width, H = sr.height;
  const k = cr.width / cards[0].offsetWidth || 1;        // the section's fit-scale: card moves are in its own units
  const home: Pt = [cr.left - sr.left + cr.width / 2, cr.top - sr.top + cr.height / 2];
  const hw = cr.width / 2 + 6;                            // from the card's centre to just past its edge
  // one curve per side per card, from the card's CENTRE (the card rides it: Cata 6 Dec "the cards actually come
  // and go on the line"): leaves the card level, bends once, exits past the edge or the bottom
  const curve = (dir: 1 | -1, r: () => number): Curve => {
    const start = home, edge = home[0] + dir * hw;
    const room = dir > 0 ? W - edge : edge;
    const side = room > 120 && r() < 0.5;               // off the side, else off the bottom
    const end: Pt = side
      ? [dir > 0 ? W + 80 : -80, start[1] + H * (0.05 + r() * 0.3)]
      : [edge + dir * Math.max(60, room * (0.25 + r() * 0.6)), H + 80];
    const c1: Pt = [edge + dir * Math.min(room * 0.8, 70 + r() * 170), start[1] + (r() - 0.5) * 50];
    const c2: Pt = side ? [end[0] - dir * (140 + r() * 200), end[1] - (r() - 0.3) * 160] : [end[0] + dir * (r() - 0.5) * 220, end[1] - (150 + r() * 220)];
    return [start, c1, c2, end];
  };
  /** arc-length table: the point at a fraction f of the curve's length (what pathLength="1" dashes count in) */
  const table = (c: Curve) => {
    const N = 240, pts: Pt[] = [], acc = [0];
    for (let i = 0; i <= N; i++) pts.push(bez(c, i / N));
    for (let i = 1; i <= N; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const len = acc[N];
    const at = (f: number): Pt => {
      const goal = Math.min(1, Math.max(0, f)) * len; let i = 1; while (i < N && acc[i] < goal) i++;
      const s = (goal - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * s, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * s];
    };
    let e = 0; while (e < N && Math.abs(pts[e][0] - home[0]) < hw) e++;   // where the line comes out from under the card
    return { len, at, e: acc[e] / len };
  };
  const curves = cards.map((_, n) => { const r = rnd(9173 + n * 101); const L = curve(-1, r), R = curve(1, r); return { L, R, l: table(L), r: table(R) }; });
  // the drawing layer covers the scene; each card has its pair of paths, in its colour
  const svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('class', 'rec-lines'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('aria-hidden', 'true');
  const d = (c: Curve) => `M${c[0]} C${c[1]} ${c[2]} ${c[3]}`;
  const paths = cards.map((c, n) => {
    const col = getComputedStyle(c).getPropertyValue('--c').trim() || '#9cc8f0';
    return (['L', 'R'] as const).map((side) => {
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', d(curves[n][side])); p.setAttribute('pathLength', '1'); p.setAttribute('stroke', col); p.style.color = col;
      svg.append(p);
      return p;
    });
  });
  scene.append(svg);
  /** show only [a, b] of a line (fractions of its length) */
  const win = (p: SVGPathElement, a: number, b: number) => {
    if (b - a < 0.002) { p.style.strokeDasharray = '0 2'; return; }
    p.style.strokeDasharray = `0 ${a.toFixed(4)} ${(b - a).toFixed(4)} 2`; p.style.strokeDashoffset = '0';
  };
  const SHRINK = 0.7;                                    // a card is this much smaller at the line's far end
  const sc = (f: number) => 1 - SHRINK * Math.min(1, f * 1.1);
  /** a card riding a line: its centre on the line at fraction f; returns how far along the line its body reaches */
  const place = (c: HTMLElement, tb: ReturnType<typeof table>, f: number, out: boolean) => {
    const [px, py] = tb.at(f), s = sc(f);
    gsap.set(c, { x: (px - home[0]) / k, y: (py - home[1]) / k, scale: s, rotate: (out ? -1 : 1) * f * 6, opacity: f > 0.9 ? Math.max(0, (1 - f) / 0.1) : 1 });
    return (hw * s) / tb.len;                            // half the card, as a fraction of the line
  };
  const t0 = getT(), STEP = 1.3, LEAVE = 0.75, COME_AT = 0.2, COME = 0.8, GROW_AT = 1.0, GROW = 0.3;
  const easeIn = gsap.parseEase('power1.in'), easeOut = gsap.parseEase('power2.out'), easeGrow = gsap.parseEase('sine.out');
  // cards and lines follow the timeline's own time (works the same forwards, backwards and after a refresh):
  // a leaving card rides its left line out and eats it; the next one rides in on the right line and eats that;
  // then the new card grows its own pair from its edges
  const apply = (T: number) => cards.forEach((c, n) => {
    const comeA = t0 + (n - 1) * STEP + COME_AT, leaveA = t0 + n * STEP, growA = t0 + (n - 1) * STEP + GROW_AT;
    const [pl, pr] = paths[n], { l, r } = curves[n], last = n === cards.length - 1;
    // the card
    let lFrom = l.e;
    if (n && T < comeA) gsap.set(c, { opacity: 0 });
    else if (n && T < comeA + COME) place(c, curves[n - 1].r, 1 - easeOut((T - comeA) / COME), false);
    else if (!last && T > leaveA) { const f = Math.min(1, easeIn((T - leaveA) / LEAVE)); lFrom = Math.max(l.e, f + place(c, l, f, true)); }
    else place(c, l, 0, true);
    // its own lines: hidden until it has arrived, then they grow out of its edges
    const g = !n ? 1 : T < growA ? 0 : Math.min(1, easeGrow((T - growA) / GROW));
    win(pl, lFrom, l.e + (1 - l.e) * g);
    // the right line is the next card's way in: eaten from its far end as that card comes
    let rTo = r.e + (1 - r.e) * g;
    if (!last) {
      const nA = t0 + n * STEP + COME_AT;
      if (T >= nA) {
        const f = T < nA + COME ? 1 - easeOut((T - nA) / COME) : 0;
        rTo = Math.min(rTo, f - (hw * sc(f)) / r.len);
      }
    }
    win(pr, r.e, rTo);
  });
  recApply = apply;
  apply(-1);
  let t = t0;
  recSpan = [idx, t, 0];
  cards.forEach((_, n) => {
    if (!n) return;
    tl.to(wash[n - 1], { opacity: 0, duration: 0.6 }, t + 0.25)
      .fromTo(wash[n], { opacity: 0 }, { opacity: 1, duration: 0.6, immediateRender: false }, t + 0.25)
      .set({}, {}, t + STEP);                            // keeps the timeline as long as the steps
    t += STEP;
    stops.push(t);
  });
  recSpan[2] = t;
  setT(t);
}

const HOLD = 0;             // no rest between stops: the glide lands on the stop itself (popa)
let st: ScrollTrigger | null = null;
let tlMade: gsap.core.Timeline | null = null;

export function buildStage(root: ParentNode = document) {
  const stage = root.querySelector<HTMLElement>('[data-stage]');
  if (!stage) return;
  stage.classList.add('stage-on');
  // a scene hidden at this screen size (display: none, e.g. Contact's phone-only form scene) is not a scene here
  const scenes = [...stage.querySelectorAll<HTMLElement>(':scope > .scene')].filter((s) => getComputedStyle(s).display !== 'none');
  const vh = window.innerHeight;
  scenes.forEach((s, i) => { s.style.zIndex = String(i + 1); if (i) gsap.set(s, { visibility: 'hidden' }); });

  recSpan = null; recApply = null; tFree = []; tWalls = [];
  const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate() { recApply?.(this.time()); } });
  let t = 0;
  const stops: number[] = [0];
  const enterAt: number[] = [0];                 // timeline times the stepper stops at
  const arrive: number[] = [];                   // when each scene has fully arrived (in-page links glide there)
  /** split a continuous stretch [a, b] into stops about one screen apart */
  const stretch = (a: number, b: number) => { const n = Math.max(1, Math.round((b - a) / 0.85)); for (let k = 1; k <= n; k++) stops.push(a + ((b - a) * k) / n); };
  scenes.forEach((s, i) => {
    if (i) {
      enterAt[i] = t;
      const tx = TX[s.dataset.tx ?? ''] ?? TX.lift;
      tl.set(s, { visibility: 'visible' }, t);
      tx.run(tl, scenes[i - 1], s, t, tx.d);
      t += tx.d;
      tl.set(scenes[i - 1], { visibility: 'hidden' }, t);
    }
    t += HOLD / 2;
    // a little taller than the screen: shrink its content slightly so the whole section shows under the header
    const sec = body(s), inner = sec.querySelector<HTMLElement>(':scope > .section-inner');
    let extra = sec.offsetHeight - vh;
    if (extra > 2 && inner) {
      const cs = getComputedStyle(sec);
      const avail = vh - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const k = avail / inner.offsetHeight;
      // phones: only a slight shrink (Cata 7 Dec: Contact read "zoomed out" on a real phone at 76%); more than that, the
      // content keeps its size and scrolls inside the layer (below), one swipe
      if (k >= (innerWidth <= 820 ? 0.84 : 0.72)) { sec.style.height = `${vh}px`; gsap.set(inner, { scale: k, transformOrigin: '50% 50%' }); extra = 0; }
    }
    if (i) stops.push(t);                      // the scene has fully arrived
    arrive[i] = t;
    // the voucher wall: read freely (the wheel follows), and one gesture never carries past its end (paging.ts)
    if (innerWidth > 820) s.querySelectorAll<HTMLElement>('[data-wall]').forEach((wall) => {
      const len = wallSegment(tl, s, wall, t);
      tFree.push([t, t + len]); tWalls.push(t + len); stops.push(t + len);
      wall.dataset.end = String(t + len);
      t += len;
    });
    // the voucher wheel (group pages, Cata 30 Nov 2026): the cards ride a big circle; one stop per card, so one scroll
    // gesture turns it by exactly one card (phones: one swipe). The wheel draws itself from `wheel:p` (GroupPage.astro)
    s.querySelectorAll<HTMLElement>('[data-wheel]').forEach((wh) => {
      const n = wh.querySelectorAll('[data-card]').length;
      if (n < 2) return;
      const STEP = 0.9, w = { p: 0 };
      const put = () => wh.dispatchEvent(new CustomEvent('wheel:p', { detail: w.p }));
      tl.fromTo(w, { p: 0 }, { p: n - 1, duration: (n - 1) * STEP, ease: 'none', onUpdate: put, immediateRender: false }, t);
      const times = Array.from({ length: n }, (_, k) => t + k * STEP);
      stops.push(...times.slice(1));
      wh.dataset.times = times.map((x) => x.toFixed(4)).join(',');
      t += (n - 1) * STEP;
    });
    // sideways track
    s.querySelectorAll<HTMLElement>('[data-htrack]').forEach((track) => {
      const view = track.parentElement!, pcs = getComputedStyle(view);
      const dist = track.scrollWidth - (view.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight));   // ends with the last card fully in, at the gutter
      if (dist <= 0) return;
      const len = dist / vh * 1.1;
      tl.fromTo(track, { x: 0 }, { x: -dist, duration: len }, t);
      stretch(t, t + len);
      t += len;
    });
    // recommendations (Cata 25 Nov): the card has a line on its left and one on its right; each swerves once
    // and runs off the screen (left side or bottom / right side or bottom). Scrolling down, the card leaves
    // along its left line, the next one arrives along the right line from where it leaves the screen, and then
    // the lines move: the old pair goes, the new card's own pair draws out of its edges.
    // (phones: the cards are a swipe row instead)
    if (innerWidth > 820) s.querySelectorAll<HTMLElement>('[data-rec]').forEach((box) => recLines(tl, s, box, () => t, (x) => { t = x; }, stops, i));
    // taller than the screen: the content scrolls inside the layer
    if (extra > 4) { const len = extra / vh; tl.to(body(s), { y: -extra, duration: len }, t); stretch(t, t + len); t += len; }
    t += HOLD / 2;
  });
  stops.push(t);

  tlMade = tl;
  // which scene is on screen (past the middle of its entrance): the header follows its ground, and hides on
  // scenes marked data-no-header (the full-screen video)
  const mids = scenes.map((_, i) => (i ? enterAt[i] + (TX[scenes[i].dataset.tx ?? '']?.d ?? TX.lift.d) / 2 : -1));
  let shown = -1;
  const total = t;
  // skip button inside the recommendations: down → the next scene, up → the scene before
  const skip = recSpan ? scenes[recSpan[0]].querySelector<HTMLButtonElement>('.rec-skip') : null;
  let skipDir = 1;
  const span = recSpan;
  if (skip && span) {
    const prevStop = enterAt[span[0]];
    const nextScene = scenes[span[0] + 1];
    const nextStop = nextScene ? span[2] + (TX[nextScene.dataset.tx ?? ''] ?? TX.lift).d : span[2];
    skip.onclick = () => { if (st) pageTo(st.start + (skipDir > 0 ? nextStop : prevStop) * vh); };
  }
  const setSkip = (dir: number) => {
    if (!skip || dir === skipDir) return;
    skipDir = dir;
    skip.classList.toggle('up', dir < 0);
    skip.querySelector('.lbl')!.textContent = dir < 0 ? skip.dataset.up! : skip.dataset.down!;
  };
  // a scene is "settled" once its entrance has finished: heavy content (the Google map iframe) only shows then,
  // so it never rides a moving, clipped layer (Cata: the Program transition "is laggy")
  let settled: HTMLElement | null = null;
  const settle = (time: number) => {
    let s: HTMLElement | null = null;
    scenes.forEach((sc, i) => { const d = i ? (TX[sc.dataset.tx ?? ''] ?? TX.lift).d : 0; const end = i + 1 < scenes.length ? enterAt[i + 1] : Infinity; if (time >= (i ? enterAt[i] : 0) + d - 0.02 && time <= end + 0.02) s = sc; });   // settled through the stop where the next entrance starts (no hold between)
    if (s === settled) return;
    settled?.classList.remove('settled'); settled = s; (s as HTMLElement | null)?.classList.add('settled');
  };
  const tell = (time: number) => {
    settle(time);
    let k = 0;
    for (let i = 0; i < mids.length; i++) if (time >= mids[i]) k = i;
    if (k === shown) return;
    shown = k;
    const sec = body(scenes[k]);
    dispatchEvent(new CustomEvent('stage-scene', { detail: { ground: sec.dataset.ground ?? 'light', noHeader: scenes[k].hasAttribute('data-no-header') } }));
  };
  st = ScrollTrigger.create({ trigger: stage, start: 'top top', end: () => `+=${t * vh}`, pin: true, scrub: 0.14, animation: tl,
    onUpdate: (self) => { tell(self.progress * total); if (span && self.progress * total < span[1] + 0.3) setSkip(1); else if (span && self.progress * total > span[2] - 0.3) setSkip(-1); else if (self.direction) setSkip(self.direction); }, onRefresh: (self) => tell(self.progress * total) });
  tStops = [...new Set(stops.map((x) => +x.toFixed(4)))].sort((a, b) => a - b);
  // in-page links (#id) to a scene: glide through the stage to that scene, not to its layer's place in the page
  jump = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const id = a?.getAttribute('href')!.slice(1);
    const el = id ? document.getElementById(id) : null;
    const k = el ? scenes.findIndex((s) => s.contains(el)) : -1;
    if (k < 0 || !st) return;
    e.preventDefault();
    pageTo(st.start + arrive[k] * vh, true);   // Cata: a jump link glided too fast, so it goes calmer
  };
  document.addEventListener('click', jump);
  stageVh = vh;
  // data-stage-footer: as the stage lets go, the footer rises over it with rounded top corners and its content comes up;
  // the last scene shrinks into a dark card behind it (Cata 29 Nov 2026, Vouchere)
  const foot = document.querySelector<HTMLElement>('.site-footer');
  if (stage.hasAttribute('data-stage-footer') && foot) {
    const last = scenes[scenes.length - 1];
    const fs = foot.firstElementChild as HTMLElement, fi = fs.querySelector<HTMLElement>('.section-inner') ?? fs;   // the footer's own Section clips its corners
    // no rounded corners and no shrinking card: the white page showed in the corners (Cata 2 Dec: "looks awful").
    // Desktop: the last scene stays nearly put (it drifts up at a third of the scroll) and darkens under a black veil
    // while the footer slides over it with a shadow on its edge. Only transform and opacity move, so it stays smooth
    // (a filter on a whole screen made phones lag). Phones: plain scroll, the footer's parts come up on their own below.
    const ft = gsap.timeline({ defaults: { ease: 'none' } });
    if (innerWidth > 820) {
      let veil = last.querySelector<HTMLElement>(':scope > .stage-veil');
      if (!veil) {
        veil = document.createElement('div');
        veil.className = 'stage-veil';
        Object.assign(veil.style, { position: 'absolute', inset: '0', background: '#000', opacity: '0', pointerEvents: 'none', zIndex: '5' });
        if (getComputedStyle(last).position === 'static') last.style.position = 'relative';
        last.append(veil);
      }
      ft.fromTo(fs, { boxShadow: '0 -2rem 4rem -0.5rem rgb(0 0 0 / 0.55)' }, { boxShadow: '0 0 0 0 rgb(0 0 0 / 0)' }, 0)
        .fromTo(fi, { y: '9rem', opacity: 0.25 }, { y: 0, opacity: 1 }, 0)
        .fromTo(last, { y: 0 }, { y: () => innerHeight * 0.66 }, 0)
        .fromTo(veil, { opacity: 0 }, { opacity: 0.55 }, 0);
    }
    // phones: the swipe glides there in under a second, so anything tied to the scroll is over before it is seen;
    // once the footer has arrived its parts come up one by one on their own clock (Cata: "add animation on footer entry")
    if (innerWidth <= 820) {
      const parts = [...fi.querySelectorAll<HTMLElement>('.fp-main > *, .fp-bot')];
      if (parts.length) {
        const play = gsap.fromTo(parts, { y: '2.4rem', opacity: 0, filter: 'blur(6px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', stagger: 0.08, paused: true });
        footIn = ScrollTrigger.create({ trigger: foot, start: 'top 30%', animation: play,
          onEnter: () => play.timeScale(1).play(), onLeaveBack: () => play.timeScale(1.8).reverse(), toggleActions: 'none none none none' });
      }
    }
    if (innerWidth > 820) footST = ScrollTrigger.create({ trigger: foot, start: 'top bottom', end: 'top top', scrub: 0.14, animation: ft, invalidateOnRefresh: true });
  }
  if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__stage = () => ({ stops: tStops, extra: scenes.map((c) => body(c).offsetHeight - vh) });
}

/** the stage's stops and range in page pixels, for the site-wide wheel paging (paging.ts) */
let tStops: number[] = [], stageVh = 0, tFree: [number, number][] = [], tWalls: number[] = [];
export function stagePaging(): { stops: number[]; range: [number, number]; free: [number, number][]; walls: number[] } | null {
  if (!st) return null;
  const y = (t: number) => st!.start + t * stageVh;
  return { stops: tStops.map(y), range: [st.start, st.end], free: tFree.map(([a, b]) => [y(a), y(b)]), walls: tWalls.map(y) };
}

/** a page asks to glide to a time of the stage's timeline (the voucher wheel: a click on a side card) */
addEventListener('stage-to', (e) => { if (st) pageTo(st.start + (e as CustomEvent<number>).detail * stageVh); });

/* Phones, keyboard up (kblock.ts): the stage stands still. Focusing a field makes the browser scroll the page to it
   (iOS always does), and every pixel of that scroll drove the stage on: the form slid halfway into the map (Cata
   11 Dec). Disabled with no revert, the pin stays exactly where it is and scrolling does nothing to it; when the
   keyboard has gone the page goes back to where it was and the stage carries on. Leaving the form = a scroll after
   typing, or a button. */
let frozenY = -1;
addEventListener('kb:lock', () => {
  if (!st || frozenY >= 0) return;
  frozenY = scrollY;
  st.disable(false);
});
addEventListener('kb:unlock', () => {
  if (frozenY < 0) return;
  const y = frozenY;
  frozenY = -1;
  if (!st) return;
  const l = getLenis();
  if (l) l.scrollTo(y, { immediate: true, force: true });
  else scrollTo({ top: y, behavior: 'instant' });
  st.enable(false, false);
  st.update();
});

let jump: ((e: MouseEvent) => void) | null = null;
let footST: ScrollTrigger | null = null, footIn: ScrollTrigger | null = null;
export function killStage() {
  tStops = []; tFree = []; tWalls = [];
  if (footST) { footST.animation?.revert(); footST.kill(); footST = null; }
  if (footIn) { footIn.animation?.revert(); footIn.kill(); footIn = null; }
  if (jump) document.removeEventListener('click', jump); jump = null;
  document.querySelectorAll('.rec-lines').forEach((x) => x.remove());
  st?.kill(); st = null; frozenY = -1;
  recApply = null;   // the revert below must not place the cards again
  tlMade?.revert(); tlMade = null;
  // the recommendations' cards are placed with gsap.set outside the timeline (recLines): clear them, or after a
  // desktop → phone resize the stories card kept quotes 2–5 at opacity 0 (only the first one showed)
  document.querySelectorAll<HTMLElement>('[data-rec] .q, [data-rec] .rec-wash i').forEach((x) => gsap.set(x, { clearProps: 'opacity,transform' }));
  document.querySelectorAll<HTMLElement>('[data-stage]').forEach((s) => {
    s.classList.remove('stage-on');
    // only a wall the stage animated (desktop): clearing an untouched one makes GSAP read the CSS intro's `translate`
    // and write it back as an inline transform that stays (phones: the pile sat 6rem low)
    s.querySelectorAll<HTMLElement>('[data-wall][data-end]').forEach((wall) => {
      delete wall.dataset.end;
      const sc = wall.closest('.scene') ?? s;
      [wall, wall.closest('[data-wall-lift]'), sc.querySelector('[data-wall-head]'), ...wall.querySelectorAll('[data-col]')].forEach((w) => w && gsap.set(w, { clearProps: 'all' }));
    });
    s.querySelectorAll<HTMLElement>(':scope > .scene').forEach((c) => { c.style.zIndex = ''; (c.firstElementChild as HTMLElement).style.height = ''; gsap.set([c, c.firstElementChild, c.querySelector('.section-inner')], { clearProps: 'all' }); });
  });
}

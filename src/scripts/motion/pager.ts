/**
 * Phone section paging, ported 1:1 from popa-insolventa (src/scripts/pager.ts), Cata 27 Nov 2026.
 * Stops here: every home scene (the stage is off on phones), every other top-level section, the footer.
 * Changes from popa: the sideways selector (swipe rows and the map), and `stage`: the home stage's own stops
 * (one per scene, in page pixels) and its range, which is never cut into extra screens.
 */
// Phone section paging (≤820px, every page), the touch counterpart of the desktop wheel stops in scenes.ts.
// The page follows the finger while it is down; on release it glides, eased, to the next stop in the
// direction of the swipe (or back to the one it left, after a short, slow drag). One stop per swipe; a new swipe
// the same way while it is still gliding goes on to the stop after the one it was heading to, so swiping fast
// pages fast.
// Stops: the top of every section (`selector`, minus those marked data-nostop). Where a section, or a run of
// sections, is taller than the screen, it is read a screen at a time: each next screen starts at the first
// `.pb` element (a question, a paragraph, a list item) the screen before did not show whole, so nothing is
// cut in half; without one, a screen is 0.85 of the height. The last screen ends where the next section starts.
// A long list ([data-free]: the questions, the models) reads the ordinary way: the page follows the finger and
// coasts on after a flick, but stops at the list's first and last screen; the next swipe from there pages on.
// Sideways swipes on a card row, a map or a wide table, and text that scrolls inside a card, are left alone.
// Links to a place on the page (#…) glide the same way; a page script can take over a link by calling
// preventDefault() on its click, and ask for a glide with the 'pager:go' event (detail: the element).
// Without this script, CSS snapping takes over.
const typing = () => document.activeElement?.matches('input, textarea, select, [contenteditable]') ?? false;

export function initPager(selector: string, stage: () => { stops: number[]; range: [number, number] } | null = () => null) {
  const mq = matchMedia('(max-width: 820px)');
  const root = document.documentElement;
  // reduced motion, or a page that scrolls the ordinary way all through (<html class="free">)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('free')) return;
  // off while the menu is open or the keyboard is up (the browser keeps the field in view itself)
  const on = () => mq.matches && !root.classList.contains('menu-open') && !root.classList.contains('kb') && !typing();   // kb: kblock.ts, the keyboard is up or just closing
  const sync = () => root.classList.toggle('pager', mq.matches);
  mq.addEventListener('change', sync);
  sync();

  let stops: number[] = [];
  const maxY = () => root.scrollHeight - innerHeight;
  const margin = (el: Element) => parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  // where an item sits in the page, leaving out the scroll animations that move the card it is in
  const layoutTop = (el: HTMLElement) => { let y = 0; for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y; };
  const topOf = (el: Element) => el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
  // when what is left of a long section after its last full screen is less than a screen, that screen would
  // start halfway through an item; instead it starts at the item, and the section gets the room it is short
  // of as a bottom margin (so the next section still does not show at the bottom)
  const padded = new Set<HTMLElement>();
  // the long lists read freely: [first screen, last screen] of each
  let free: [number, number][] = [];
  const zoneAt = (y: number) => free.find(([a, b]) => y >= a - 2 && y <= b + 2);
  const pass = (padOne: boolean) => {
    const m = maxY(), vh = innerHeight;
    const hard = [0, m];
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => { if (!el.hasAttribute('data-nostop') && el.offsetParent !== null) hard.push(topOf(el)); });
    const sg = stage();
    if (sg) hard.push(...sg.stops, sg.range[1]);
    // the page's last screen is always a stop (a stop a few pixels above it would hide the very bottom)
    const clean = (a: number[]) => {
      const s = a.map((y) => Math.round(Math.max(0, Math.min(m, y)))).sort((x, y) => x - y).filter((y, i, s) => i === 0 || y - s[i - 1] > 24);
      s[s.length - 1] = Math.round(m);
      return s;
    };
    free = [];
    document.querySelectorAll<HTMLElement>('[data-free]').forEach((el) => {
      const top = layoutTop(el);
      const a = Math.round(Math.max(0, top - margin(el))), b = Math.round(Math.min(m, top + el.offsetHeight - vh));
      if (b - a > 24) { free.push([a, b]); hard.push(b); }
    });
    const base = clean(hard);
    const breaks = [...document.querySelectorAll<HTMLElement>('.pb')]
      .filter((el) => el.offsetParent !== null)
      .map((el) => { const y = layoutTop(el); return { el, at: y - margin(el), end: y + el.offsetHeight }; })
      .sort((a, b) => a.at - b.at);
    const out = [...base];
    for (let i = 0; i < base.length - 1; i++) {
      if (free.some(([a, b]) => base[i] >= a - 2 && base[i + 1] <= b + 2)) continue; // read freely: no screens
      if (sg && base[i] >= sg.range[0] - 2 && base[i + 1] <= sg.range[1] + 2) continue; // a stage transition: one swipe
      const end = base[i + 1] - vh; // the last screen before the next stop
      for (let s = base[i], n = 0; end - s > 24 && n < 200; n++) {
        const cut = breaks.find((b) => b.at < base[i + 1] && b.end > s + vh + 1 && b.at > s + 40);
        let next = cut && cut.at < s + vh ? cut.at : s + vh * 0.85;
        if (padOne && cut && next === cut.at && next > end + 24) {
          const host = cut.el.parentElement?.closest<HTMLElement>(selector);
          if (host) { host.style.marginBottom = `${next - end}px`; padded.add(host); return true; }
        }
        if (next >= end - 24) next = end;
        out.push(next);
        s = next;
      }
    }
    stops = clean(out);
    return false;
  };
  const computeStops = () => {
    // taking the margins off can shorten the page under a reader at its very end: put them back before
    // anything is drawn, and keep the page where it was
    const y = scrollY;
    padded.forEach((el) => (el.style.marginBottom = ''));
    padded.clear();
    if (mq.matches) {
      for (let k = 0; k < 6 && pass(true); k++);
      pass(false);
    }
    if (Math.abs(scrollY - y) > 0.5) scrollTo({ top: y, behavior: 'instant' });
    seen = `${innerWidth}x${innerHeight}x${root.scrollHeight}`;
  };
  // measuring the page costs a layout pass: done again only when the page or the screen changed size
  // (fonts, images, rotation), never at the start of every touch, which made the drag start late
  let seen = '';
  const ensure = () => { if (seen !== `${innerWidth}x${innerHeight}x${root.scrollHeight}`) computeStops(); };
  mq.addEventListener('change', computeStops);
  addEventListener('load', computeStops);
  document.fonts?.ready.then(computeStops);
  const nearest = (y: number) => stops.reduce((b, s) => (Math.abs(s - y) < Math.abs(b - y) ? s : b), 0);
  const ahead = (y: number, dir: number) => (dir > 0 ? stops.find((s) => s > y + 2) : stops.findLast((s) => s < y - 2));

  // glide from wherever the page is now. It starts at the speed the finger let go with (no jolt when a
  // slow drag is released, no brake after a flick) and comes to rest softly: a cubic curve whose start
  // slope is the finger's speed (0 = ease in and out, 3 = ease out), so it never overshoots
  let raf = 0, gliding = false;
  let goal = 0, goalDir = 0; // where the glide under way is heading, and which way
  const stopGlide = () => { cancelAnimationFrame(raf); gliding = false; };
  const glideTo = (to: number, v = 0, slow = false) => {
    stopGlide();
    const from = scrollY, d = to - from;
    if (Math.abs(d) < 1) return;
    goal = to; goalDir = Math.sign(d);
    // a jump link through the stage (slow, Cata: it went too fast): ~0.45 s a screen, 1–4 s
    const base = slow ? Math.min(4000, 1000 + (Math.abs(d) / innerHeight) * 450) : 620 + Math.min(Math.abs(d), innerHeight) * 0.3;
    let dur = base, m = (v * dur) / d;
    if (m > 3) { dur = Math.max(380, (3 * d) / v); m = (v * dur) / d; } // a fast flick: a shorter glide
    m = Math.max(0, Math.min(3, m));
    const curve = (k: number) => m * (k * k * k - 2 * k * k + k) + (3 * k * k - 2 * k * k * k);
    const t0 = performance.now();
    gliding = true;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      scrollTo({ top: from + d * curve(k), behavior: 'instant' });
      if (k < 1) raf = requestAnimationFrame(step); else gliding = false;
    };
    raf = requestAnimationFrame(step);
  };

  // a flick inside a long list coasts on and slows down the way the phone's own scrolling does, but stops
  // softly at the list's first or last screen
  const TAU = 480;
  const fling = (v: number, lo: number, hi: number) => {
    stopGlide();
    const from = scrollY, dist = v * TAU;
    if (Math.abs(dist) < 2) return;
    if (from + dist > hi || from + dist < lo) { glideTo(from + dist > hi ? hi : lo, v); return; }
    const t0 = performance.now();
    gliding = true;
    const step = (t: number) => {
      const left = Math.exp(-(t - t0) / TAU);
      scrollTo({ top: from + dist * (1 - left), behavior: 'instant' });
      if (Math.abs(dist) * left > 0.5) raf = requestAnimationFrame(step); else gliding = false;
    };
    raf = requestAnimationFrame(step);
  };

  // what the finger can scroll by itself (long text in a card, the menu): found once per touch, so a move
  // only compares numbers
  const scrollersAt = (t: EventTarget | null) => {
    const out: Element[] = [];
    for (let el = t instanceof Element ? t : null; el && el !== document.body; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) out.push(el);
    }
    return out;
  };
  const innerScroller = (dy: number) =>
    scrollers.find((el) => (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) ?? null;

  // a card row, a map, or something wider than its box that scrolls sideways (a table)
  const sideways = (t: EventTarget | null) => {
    if (!(t instanceof Element)) return false;
    if (t.closest('[data-swipe], [data-team], [data-sideways], .map')) return true;   // [data-sideways]: a row with its own swipe (the vouchere pile)
    for (let el: Element | null = t; el && el !== document.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
    }
    return false;
  };

  let x0 = 0, y0 = 0, lastY = 0, startScroll = 0, axis: '' | 'x' | 'y' = '', active = false;
  let samples: [number, number][] = [];
  let inRow = false;
  let zone: [number, number] | undefined;
  let chain: { to: number; dir: number } | null = null; // the glide this touch interrupted
  let scrollers: Element[] = [];
  // the page follows the finger once per frame, however often the screen reports the finger
  let want = 0, top = 0, moveRaf = 0;
  const follow = () => { moveRaf = 0; if (active && Math.abs(want - scrollY) >= 0.5) scrollTo({ top: want, behavior: 'instant' }); };

  addEventListener('touchstart', (e) => {
    if (!on() || e.touches.length !== 1) { active = false; return; }
    const t = e.touches[0];
    chain = gliding && goalDir ? { to: goal, dir: goalDir } : null;
    stopGlide();
    ensure();
    active = true; axis = '';
    x0 = t.clientX; y0 = lastY = t.clientY; startScroll = scrollY;
    samples = [[performance.now(), scrollY]];
    want = scrollY; top = maxY();
    zone = zoneAt(scrollY);
    inRow = sideways(e.target);
    scrollers = scrollersAt(e.target);
  }, { passive: true });

  addEventListener('touchmove', (e) => {
    if (!active || !on()) return;
    const t = e.touches[0];
    const dx = t.clientX - x0, dy = t.clientY - y0;
    if (!axis) {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) { if (e.cancelable) e.preventDefault(); return; }
      axis = inRow && Math.abs(dx) > Math.abs(dy) * 0.8 ? 'x' : 'y';
    }
    if (axis === 'x') return; // a card row: the browser scrolls it sideways
    if (e.cancelable) e.preventDefault();
    const step = lastY - t.clientY; // finger up = page down
    lastY = t.clientY;
    const inner = innerScroller(step);
    if (inner) { inner.scrollTop += step; return; }
    want = Math.max(0, Math.min(top, want + step));
    if (!moveRaf) moveRaf = requestAnimationFrame(follow);
    samples.push([performance.now(), want]);
    if (samples.length > 6) samples.shift();
  }, { passive: false });

  const release = () => {
    if (!active) return;
    if (moveRaf) { cancelAnimationFrame(moveRaf); moveRaf = 0; follow(); } // the last move, not drawn yet
    active = false;
    if (axis !== 'y') return;
    const now = performance.now();
    const recent = samples.filter(([t]) => now - t < 120);
    const [ta, ya] = recent[0] ?? samples[samples.length - 1];
    const v = now - ta > 8 ? (scrollY - ya) / (now - ta) : 0; // px per ms, + = down
    if (zone) {
      // started in a long list: inside it, coast; dragged out past its first or last screen, page on from
      // there (or settle back on it after a short, slow pull)
      const [a, b] = zone, y = scrollY;
      if (y >= a - 1 && y <= b + 1) { fling(v, a, b); return; }
      const edge = y > b ? b : a, out = y > b ? 1 : -1;
      const pushed = Math.abs(v) > 0.25 ? Math.sign(v) === out : Math.abs(y - edge) > innerHeight * 0.12;
      glideTo(pushed ? (ahead(edge, out) ?? edge) : edge, v);
      return;
    }
    const moved = scrollY - startScroll;
    const dir = Math.abs(v) > 0.25 ? Math.sign(v) : Math.abs(moved) > innerHeight * 0.12 ? Math.sign(moved) : 0;
    if (!dir) { glideTo(nearest(scrollY)); return; }
    // swiped on while gliding the same way: the stop after the one it was heading to
    const from = chain && chain.dir === dir ? ahead(chain.to, dir) ?? chain.to : ahead(startScroll, dir);
    let to = from ?? nearest(scrollY);
    // dragged past the next stop already: go on to the one after it in that direction
    if (from !== undefined && (scrollY - from) * dir > 2) to = ahead(scrollY, dir) ?? from;
    glideTo(to, v);
  };
  addEventListener('touchend', release, { passive: true });
  addEventListener('touchcancel', release, { passive: true });

  const go = (el: Element) => { ensure(); glideTo(Math.max(0, Math.min(maxY(), topOf(el)))); };
  addEventListener('pager:glide', (e) => { const d = (e as CustomEvent<{ y: number; slow?: boolean; done: boolean }>).detail; if (!on()) return; d.done = true; ensure(); glideTo(Math.max(0, Math.min(maxY(), d.y)), 0, !!d.slow); });
  addEventListener('pager:go', (e) => { const el = (e as CustomEvent<Element>).detail; if (el && mq.matches) go(el); });

  // links to a place on this page
  addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || !on() || a.hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    go(el);
  });

  // the page moved some other way (keyboard, the browser restoring a position): settle on the nearest section
  let idle = 0;
  addEventListener('scroll', () => {
    if (gliding || active || !on()) return;
    clearTimeout(idle);
    idle = window.setTimeout(() => {
      if (gliding || active || !on()) return;
      ensure();
      if (zoneAt(scrollY)) return; // inside a long list the page rests wherever it is
      const n = nearest(scrollY);
      if (Math.abs(n - scrollY) > 2 && Math.abs(n - scrollY) < innerHeight * 0.5) glideTo(n);
    }, 160);
  }, { passive: true });
}

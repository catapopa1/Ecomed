/** Swipe rows (phones), ported 1:1 from popa-insolventa (src/scripts/swipe.ts). */
// Swipe rows (phones): a horizontal row of cards ([data-swipe="<id of its dots or tabs>"]) and the
// buttons that go with it. The card in the middle (and its button) is marked current; a tap on a button
// glides to its card; the round arrows ([data-next] / [data-prev] = the same id) glide one card forward or back.
// The first card shows only the forward arrow, the last only the back one.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 820px)');

export function initSwipes() {
  document.querySelectorAll<HTMLElement>('[data-swipe]').forEach((row) => {
    const id = row.dataset.swipe ?? '';
    const nav = document.getElementById(id);
    const btns = nav ? [...nav.querySelectorAll<HTMLButtonElement>('button:not(.snext)')] : [];
    // arrows: a row can have more than one pair (service cards: one in the phone tab bar, one beside the desktop text box)
    const prev = [...document.querySelectorAll<HTMLButtonElement>(`[data-prev="${id}"]`)];
    const next = [...document.querySelectorAll<HTMLButtonElement>(`[data-next="${id}"]`)];
    const items = [...row.children] as HTMLElement[];
    const centre = (it: HTMLElement) => it.offsetLeft - (row.clientWidth - it.offsetWidth) / 2;
    const current = () => {
      let best = 0;
      items.forEach((it, i) => { if (Math.abs(centre(it) - row.scrollLeft) < Math.abs(centre(items[best]) - row.scrollLeft)) best = i; });
      return best;
    };
    // [data-fit] (phones): the row is as tall as the text showing, not the longest one, so there is no
    // empty band under a short text; the card gives the rest to its drawing
    const fit = row.hasAttribute('data-fit');
    let fitted = -1;
    const fitTo = (c: number) => {
      if (!phone.matches) { row.style.height = ''; return; }
      const it = items[c], cs = getComputedStyle(it);
      const h = [...it.children].reduce((s, el) => s + (el as HTMLElement).offsetHeight, 0);
      row.style.height = `${Math.ceil(h + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom))}px`;
    };
    if (fit) {
      const ro = new ResizeObserver(() => { if (fitted >= 0) fitTo(fitted); });
      items.forEach((it) => [...it.children].forEach((el) => ro.observe(el)));
      phone.addEventListener('change', () => fitTo(Math.max(0, fitted)));
    }
    const mark = () => {
      const c = current();
      if (fit && c !== fitted) { fitted = c; fitTo(c); }
      btns.forEach((b, i) => b.setAttribute('aria-selected', String(i === c)));
      items.forEach((it, i) => it.classList.toggle('cur', i === c));
      next.forEach((b) => b.classList.toggle('off', c === items.length - 1));
      prev.forEach((b) => b.classList.toggle('off', c === 0));
    };

    // eased glide: snapping is switched off while the row moves, so it cannot fight the animation
    let raf = 0;
    const stop = () => { cancelAnimationFrame(raf); row.classList.remove('gliding'); };
    const glide = (i: number) => {
      stop();
      const from = row.scrollLeft, d = Math.max(0, centre(items[i])) - from;
      if (Math.abs(d) < 1) return;
      if (reduce) { row.scrollLeft = from + d; return; }
      const dur = Math.min(950, 520 + Math.abs(d) * 0.35), t0 = performance.now();
      row.classList.add('gliding');
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        row.scrollLeft = from + d * ease(k);
        if (k < 1) raf = requestAnimationFrame(step); else row.classList.remove('gliding');
      };
      raf = requestAnimationFrame(step);
    };
    row.addEventListener('pointerdown', stop, { passive: true });

    let queued = false;
    row.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; mark(); }); } }, { passive: true });
    btns.forEach((b, i) => b.addEventListener('click', () => glide(i)));
    next.forEach((b) => b.addEventListener('click', () => glide(Math.min(items.length - 1, current() + 1))));
    prev.forEach((b) => b.addEventListener('click', () => glide(Math.max(0, current() - 1))));
    mark();
  });
}

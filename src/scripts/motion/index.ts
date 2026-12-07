/**
 * Motion engine boot (S11). Idempotent build/teardown so a client router could rebuild it.
 * Failsafe: global.css never hides anything; all from-states are set by GSAP at build time,
 * so a failed bundle leaves the complete, readable page.
 */
import { ScrollTrigger, motionOK, isPhone } from './core';
import { stopSmooth } from './smooth';
import { buildReveals, killReveals } from './reveal';
import { buildDeck, killDeck } from './deck';
import { buildDraws, killDraws } from './draw';
import { buildStage, killStage, stagePaging } from './stage';
import { buildPaging, killPaging } from './paging';
import { initPager } from './pager';
import { initSwipes } from './swipe';

export function teardown() {
  killReveals(); killDeck(); killDraws(); killStage(); killPaging();
}

export function build() {
  teardown();
  if (!motionOK()) { stopSmooth(); return; }
  const q = new URLSearchParams(location.search);       // A5 lab switch: ?exit=0
  if (q.get('exit') === '0') document.querySelectorAll('[data-exit]').forEach((el) => el.removeAttribute('data-exit'));
  // desktop: the wheel pages section by section (paging.ts, whole site). Phones: native scroll paged by
  // pager.ts (popa), so Lenis is off everywhere now. The home stage runs on phones too (Cata 29 Nov: the
  // same transitions between sections as on desktop)
  stopSmooth();
  if (!isPhone()) buildDeck();
  buildStage();
  buildReveals();
  buildDraws();
  ScrollTrigger.refresh();
  buildPaging();
  document.documentElement.classList.add('motion-ready');
  dispatchEvent(new Event('motion-ready'));   // the hero drawing waits for this (Hero.astro)
}

const boot = async () => {
  // the stage measures the page once: with the font in (a first visit drew the fallback font first), at most 1 s
  void document.body.offsetHeight;
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1000))]);
  build();
  // phones (popa): one swipe = the next section; card rows swipe sideways. Both watch the 820px query themselves.
  // with the stage on, its scenes are layers in one pinned screen: the stage hands over its own stops
  initPager('main > :not([data-stage]), [data-stage]:not(.stage-on) > .scene, .site-footer', stagePaging);
  initSwipes();
  // the page was held until now (Base.astro): one frame later, so the stage's start states are painted before it shows
  requestAnimationFrame(() => (window as unknown as { __booted?: () => void }).__booted?.());
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();

// crossing the phone width rebuilds (a media query fires reliably, also for DevTools' device toolbar, where a resize event may not)
window.matchMedia('(max-width: 820px)').addEventListener('change', build);
window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', build);

// desktop: the stage measures the screen once (stops, fit-scale, recommendation lines), so a window that changes size
// (a resize, DevTools docked at the bottom) rebuilds it once the resizing stops. Phones never: there the URL bar
// changes the height while scrolling (the media query above covers rotating across 820px)
let seen = `${innerWidth}x${innerHeight}`, resizeT = 0;
addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = window.setTimeout(() => {
    const now = `${innerWidth}x${innerHeight}`;
    if (now === seen) return;
    seen = now;
    if (innerWidth > 820 && document.querySelector('[data-stage]')) build();
  }, 300);
}, { passive: true });

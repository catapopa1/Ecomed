/**
 * The one place GSAP is set up (pattern from dataexpert/src/scripts/motion/core.ts).
 * Every other motion module imports from here, so ScrollTrigger is registered exactly once.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
/* phones show/hide the URL bar while scrolling; without this every trigger re-measures mid-gesture */
ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load' });
/* resize: re-measure ourselves, never while a field is focused. A refresh unwraps and rewraps every pin (the contact
   form is a scene in a pinned stage on phones), which takes the focused field out of the page for a moment: the
   keyboard closed again as soon as it opened (Cata 11 Dec). Height-only changes on touch screens (URL bar, keyboard)
   are skipped as before (ignoreMobileResize). */
let refreshW = innerWidth, refreshT = 0;
addEventListener('resize', () => {
  clearTimeout(refreshT);
  refreshT = window.setTimeout(() => {
    const heightOnly = innerWidth === refreshW;
    refreshW = innerWidth;
    if (document.documentElement.classList.contains('kb') || document.activeElement?.matches('input, textarea, select, [contenteditable]')) return;
    if (heightOnly && ScrollTrigger.isTouch) return;
    ScrollTrigger.refresh();
  }, 200);
}, { passive: true });

export { gsap, ScrollTrigger };

/** Scroll-scrubbed timelines trail the scrollbar by this much (expo-out), so wheel steps never show. */
export const SCRUB = 0.6;

/** Motion timing tokens (A5). Seconds, for GSAP. CSS has the same values in tokens.css. */
const q = new URLSearchParams(location.search);   // A5 lab only: ?enter=0.7 to compare speeds
export const T = {
  enter: Number(q.get('enter')) || 1.0,  // a section's content arriving
  stagger: 0.09,     // between marks inside one group
  exit: 0.6,
};
export const EASE_OUT = 'expo.out';

export const motionOK = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isPhone = () => window.matchMedia('(max-width: 820px)').matches;

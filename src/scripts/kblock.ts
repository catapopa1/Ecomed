/**
 * Phones: the on-screen keyboard must not reflow the page (Cata 11 Dec: the contact form "breaks" when it opens).
 * Browsers that shrink the layout viewport for the keyboard (Samsung Internet, Firefox, older Chrome) shrink every
 * svh / dvh with it: the root font (clamp …1.9svh) drops 16 → 13px and the full-screen form scene halves, so the
 * page jumps under the field. The viewport meta asks for resizes-visual; where that is ignored, this freezes the
 * root font and the heights of the sections around the field while it is focused, and lets go once the keyboard
 * has gone. html.kb also tells the pager to keep still meanwhile.
 */
const mq = matchMedia('(max-width: 820px)');
const root = document.documentElement;
const isField = (el: EventTarget | null) => el instanceof HTMLElement && el.matches('input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), textarea, select, [contenteditable]');
let locked: HTMLElement[] = [];
let releaseT = 0;

const lock = () => {
  if (root.classList.contains('kb')) return;
  root.style.fontSize = getComputedStyle(root).fontSize;
  locked = [...document.querySelectorAll<HTMLElement>('main .section, main .cf-fill')];
  const hs = locked.map((el) => el.offsetHeight);   // read all, then write all (one layout pass)
  locked.forEach((el, i) => (el.style.minHeight = `${hs[i]}px`));
  root.classList.add('kb');
  dispatchEvent(new Event('kb:lock'));
};
const unlock = () => {
  root.style.fontSize = '';
  locked.forEach((el) => (el.style.minHeight = ''));
  locked = [];
  root.classList.remove('kb');
  dispatchEvent(new Event('kb:unlock'));
};

addEventListener('focusin', (e) => {
  if (!mq.matches || !isField(e.target)) return;
  clearTimeout(releaseT);
  lock();
});
addEventListener('focusout', () => {
  clearTimeout(releaseT);
  // moving to the next field keeps the lock; otherwise wait until the keyboard has closed and the screen is whole again
  releaseT = window.setTimeout(function check() {
    if (isField(document.activeElement)) return;
    const vv = window.visualViewport;
    if (vv && vv.height < innerHeight * 0.85) { releaseT = window.setTimeout(check, 150); return; }
    unlock();
  }, 450);
});

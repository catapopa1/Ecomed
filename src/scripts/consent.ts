/**
 * Cookie consent (E23, 2 Dec 2026), after dataexpert's consent.ts, nestos's CookieConsent and popa-insolventa's banner.
 *
 * What it guards: Google Analytics 4 (only once `site.ga4` is set) and the Google Maps embed on /contact/. The site
 * sets no cookies of its own; the answer itself is strictly necessary storage (localStorage, no personal data).
 * - Nothing loads before a choice: "Refuz" loads nothing, and neither does ignoring the banner.
 * - Both answers are one click, the same size.
 * - Withdrawing is as easy as giving (GDPR art. 7(3)): any `[data-consent-open]` (the footer's "Setări cookie-uri",
 *   the button on the cookie policy) reopens the banner; a refusal unloads the map at once, and reloads the page if
 *   Analytics had already run (a loaded gtag cannot be taken back out).
 * - Gated embeds: `<iframe data-consent-src>` inside `[data-consent-embed]`; the holder's data-state goes
 *   off → loading → on, so its placeholder covers the frame until it has loaded.
 */
import { site } from '../data/site';

const KEY = 'ecomed-consent';
/** bump when what the banner covers changes: every stored answer is asked again */
const VERSION = 1;

export type Choice = 'granted' | 'denied';
let session: Choice | null = null;   // storage blocked (some private modes): remember for this visit only

function stored(): Choice | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { v?: number; c?: string } | null;
    return v && v.v === VERSION && (v.c === 'granted' || v.c === 'denied') ? v.c : null;
  } catch { return null; }
}
export const getConsent = (): Choice | null => stored() ?? session;

/* ── Google Analytics 4, Consent Mode v2 ── */
let gaLoaded = false;
function loadGA() {
  if (gaLoaded || !site.ga4) return;
  gaLoaded = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() { w.dataLayer.push(arguments); };   // gtag needs the arguments object itself
  w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('js', new Date());
  w.gtag('config', site.ga4, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.ga4}`;
  document.head.appendChild(s);
}

/* ── gated embeds ── */
function apply() {
  const ok = getConsent() === 'granted';
  if (ok) loadGA();
  document.querySelectorAll<HTMLIFrameElement>('iframe[data-consent-src]').forEach((frame) => {
    const holder = frame.closest<HTMLElement>('[data-consent-embed]');
    const live = frame.hasAttribute('src');
    if (ok && !live) {
      holder?.setAttribute('data-state', 'loading');
      frame.addEventListener('load', () => holder?.setAttribute('data-state', 'on'), { once: true });
      frame.src = frame.dataset.consentSrc!;
    } else if (!ok && live) {
      const fresh = frame.cloneNode() as HTMLIFrameElement;   // removing src does not unload the document; a new element does
      fresh.removeAttribute('src');
      frame.replaceWith(fresh);
      holder?.setAttribute('data-state', 'off');
    }
  });
}

/* ── banner ── */
const bar = () => document.getElementById('consent');
let returnTo: HTMLElement | null = null;
let hideTimer = 0;

function show(focus: boolean) {
  const el = bar();
  if (!el) return;
  clearTimeout(hideTimer);
  const c = getConsent();
  el.querySelectorAll<HTMLElement>('[data-consent-choice]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.consentChoice === c)));
  el.hidden = false;
  void el.offsetWidth;   // one frame in the closed pose, so the entrance runs
  el.classList.add('in');
  if (focus) el.querySelector<HTMLElement>('[data-consent-choice]')?.focus({ preventScroll: true });
}

function hide() {
  const el = bar();
  if (!el || el.hidden) return;
  el.classList.remove('in');
  hideTimer = window.setTimeout(() => (el.hidden = true), 320);   // a timer, not transitionend (reduced motion)
  if (el.contains(document.activeElement)) (returnTo?.isConnected ? returnTo : null)?.focus({ preventScroll: true });
  returnTo = null;
}

export function setConsent(choice: Choice) {
  session = choice;
  try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, c: choice, at: new Date().toISOString().slice(0, 10) })); } catch { /* session only */ }
  if (choice === 'denied' && gaLoaded) { location.reload(); return; }
  hide();
  apply();
  document.dispatchEvent(new CustomEvent('consent:change', { detail: choice }));
}

export function openConsent(from?: HTMLElement | null) { returnTo = from ?? null; show(true); }

/** the first showing waits for the page's own arrival: the home intro, or a moment after load */
function whenSettled(cb: () => void) {
  const intro = document.documentElement.classList.contains('intro');
  window.setTimeout(cb, intro ? 3600 : 1200);
}

let started = false;
export function initConsent() {
  if (started) return;
  started = true;
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null;
    const choice = t?.closest<HTMLElement>('[data-consent-choice]');
    if (choice) { setConsent(choice.dataset.consentChoice === 'granted' ? 'granted' : 'denied'); return; }
    const opener = t?.closest<HTMLElement>('[data-consent-open]');
    if (opener) { e.preventDefault(); openConsent(opener); }
  });
  apply();
  if (getConsent() === null) whenSettled(() => getConsent() === null && show(false));
}

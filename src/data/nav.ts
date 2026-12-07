/**
 * One page list for the header and the footer (SEO.md §6), so nothing goes missing.
 */
import type { IconName } from '../components/ui/Icon.astro';
import { GROUPS } from './vouchers';
import { AUX } from './services';

/** `short`: the label in the desktop bar, where room is tight (the phone menu and the footer show `label`) */
export interface NavLink { href: string; label: string; short?: string }
export interface AuxLink extends NavLink { icon: IconName; group: 'Investigații' | 'Terapii' }

/** The 3 main services, in order of importance. */
export const MAIN_SERVICES: NavLink[] = [
  { href: '/medicina-de-familie/', label: 'Medicină de familie' },
  { href: '/kinetoterapie/', label: 'Kinetoterapie și recuperare medicală', short: 'Kinetoterapie' },
  { href: '/terapii-beauty/', label: 'Terapii beauty' },
];

/** The 8 „servicii suplimentare” pages (owner's answers, 5 Dec 2026), from services.ts, in its order: Investigații, then Terapii. */
export const AUX_SERVICES: AuxLink[] = AUX.map((s) => ({ href: s.href, label: s.name, icon: s.icon, group: s.group }));

export const VOUCHER_GROUPS: NavLink[] = GROUPS.map((g) => ({ href: g.slug, label: g.title }));

/** Top level, after the logo. Servicii and Vouchere are split: the label goes to the hub, the arrow opens a panel
 *  (desktop; Vouchere's panel lists the 7 groups, Cata 2 Dec 2026). Întrebări frecvente: 6 Dec 2026 (PLAN_raspunsuri). */
export const TOP: (NavLink & { panel?: 'svc' | 'vou'; icon: 'home' | 'heart-pulse' | 'gift' | 'users' | 'help' | 'mail' })[] = [
  { href: '/', label: 'Acasă', icon: 'home' },
  { href: '/servicii/', label: 'Servicii', panel: 'svc', icon: 'heart-pulse' },
  { href: '/vouchere/', label: 'Vouchere', panel: 'vou', icon: 'gift' },
  { href: '/despre-noi/', label: 'Despre noi', icon: 'users' },
  { href: '/intrebari-frecvente/', label: 'Întrebări frecvente', short: 'Întrebări', icon: 'help' },
  { href: '/contact/', label: 'Contact', icon: 'mail' },
];

export const LEGAL: NavLink[] = [
  { href: '/politica-de-confidentialitate/', label: 'Politica de confidențialitate' },
  { href: '/politica-cookies/', label: 'Politica de cookie-uri' },
  { href: '/termeni-si-conditii/', label: 'Termeni și condiții' },
];

const strip = (p: string) => (p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p);
/** Exact page match. */
export const isPage = (path: string, href: string) => strip(path) === strip(href);
/** The page or anything under it (Servicii label: only the hub itself, SEO.md §6). */
export const isUnder = (path: string, href: string) => isPage(path, href) || strip(path).startsWith(strip(href) + '/');

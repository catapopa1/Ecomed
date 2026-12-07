/**
 * /cadouri-de-sarbatori/ (Cata 7 Dec 2026): the seasonal gifts page. SEO: searches that start with „cadouri de
 * Crăciun / de Sărbători” + beauty / sănătate / vouchere (cadouri Crăciun beauty, cadouri Sărbători sănătate,
 * vouchere cadou Crăciun Oradea). The vouchers themselves are the /vouchere/ gallery (vouchers.ts).
 * The Christmas promo (FACTS §5) shows only on builds made before it ends: after 7 Jan 2027 the page reads as a
 * plain gift-voucher page; from Feb 2027 it redirects to /vouchere/ (SEO.md §14).
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/Icon.astro';
import { GROUPS, type GroupId } from './vouchers';
import fata from '../assets/grupe/grupa-fata.jpg';
import durere from '../assets/grupe/grupa-durere.jpg';
import recuperare from '../assets/grupe/grupa-recuperare.jpg';
import domiciliu from '../assets/grupe/grupa-domiciliu.jpg';

export const PROMO_ON = Date.now() < Date.parse('2027-01-08T00:00:00+02:00');
export const PROMO_END = '7 ianuarie 2027';
/** the gift button and its little box show on every page until the season ends */
export const SEASON_ON = Date.now() < Date.parse('2027-02-01T00:00:00+02:00');
export const GIFTS_HREF = '/cadouri-de-sarbatori/';

export const seo = {
  title: 'Cadouri de Crăciun beauty și sănătate în Oradea | Ecomed',
  description: PROMO_ON
    ? 'Cadouri de Crăciun și de Sărbători în Oradea: vouchere beauty și pentru sănătate, cu o ședință cadou sau 20% reducere până pe 7 ianuarie.'
    : 'Cadouri de Sărbători în Oradea: vouchere beauty, pentru sănătate și recuperare, de la Clinica Ecomed. Valabile 12 luni, la recepție sau la telefon.',
};

export const hero = {
  chip: 'Crăciun și Sărbători',
  h1: ['Cadouri de Crăciun și de Sărbători', 'beauty și pentru sănătate'] as [string, string],
  lead: 'Vouchere cadou Ecomed, în Oradea: îngrijire pentru față și corp, terapii pentru durere, recuperare și fiziokinetoterapie la domiciliu. Valabile 12 luni.',
  tags: PROMO_ON ? ['+1 ședință cadou', '−20% la ședințe', 'Valabile 12 luni'] : ['Pentru ea și pentru el', 'Pentru părinți', 'Valabile 12 luni'],
  promo: PROMO_ON ? 'Ofertă de Sărbători până pe 7 ianuarie' : null,
};

const group = (id: GroupId) => GROUPS.find((g) => g.id === id)!;
export interface Idea { title: string; who: string; text: string; icon: IconName; img: ImageMetadata; alt: string; links: { label: string; href: string }[] }
export const ideas: Idea[] = [
  { title: 'Cadouri beauty', who: 'Pentru ea', icon: 'sparkles', img: fata, alt: 'Desenul grupei Îngrijire pentru față',
    text: 'Un ten odihnit, o piele îngrijită, o siluetă tonifiată. Fără ace și fără bisturiu.',
    links: [{ label: 'Față', href: group('fata').slug }, { label: 'Corp', href: group('corp').slug }, { label: 'Piele', href: group('piele').slug }] },
  { title: 'Cadouri pentru sănătate', who: 'Pentru părinți și bunici', icon: 'heart-pulse', img: durere, alt: 'Desenul grupei Durere de călcâi, articulații sau coloană',
    text: 'Mai puțină durere de călcâi, articulații sau coloană și pași mai ușori pentru picioarele obosite.',
    links: [{ label: 'Durere', href: group('durere').slug }, { label: 'Picioare', href: group('picioare').slug }] },
  { title: 'Cadouri pentru cei activi', who: 'Pentru sportivi', icon: 'activity', img: recuperare, alt: 'Desenul grupei Recuperare după leziune sau operație',
    text: 'Recuperare după o leziune, o ruptură sau o operație, pas cu pas, cu terapeuții noștri.',
    links: [{ label: 'Recuperare', href: group('recuperare').slug }] },
  { title: 'Cadouri pentru acasă', who: 'Pentru cei dragi', icon: 'home', img: domiciliu, alt: 'Desenul grupei Fiziokinetoterapie la domiciliu',
    text: 'Fiziokinetoterapie la domiciliu, în pachete VIP de 10 sau 15 zile, pentru cine nu se poate deplasa.',
    links: [{ label: 'La domiciliu', href: group('domiciliu').slug }] },
];

export const steps = [
  { t: 'Alegeți cadoul', d: 'Din ideile de mai sus sau la telefon.' },
  { t: 'Cumpărați voucherul', d: 'La recepție sau la telefon.' },
  { t: 'Oferiți voucherul', d: 'Tipărit, gata de pus sub brad.' },
  { t: 'Programarea', d: 'Cel care îl primește sună oricând în 12 luni.' },
];

export const wall = {
  title: PROMO_ON ? 'Vouchere cadou de Crăciun, cu ofertă' : 'Vouchere cadou pentru Sărbători',
  lead: PROMO_ON
    ? `Alegeți o categorie și vedeți voucherele ei. Până pe ${PROMO_END}: o ședință cadou sau 20% reducere, după pachet.`
    : 'Alegeți o categorie și vedeți voucherele ei. Toate sunt valabile 12 luni.',
};

export const call = {
  title: 'Sunați-ne pentru un voucher cadou',
  lead: 'Vă ajutăm să alegeți cadoul potrivit, pentru cineva drag, și pregătim voucherul.',
};

export const nudge = {
  q: 'Căutați cadouri de Crăciun?',
  text: 'Vouchere beauty și pentru sănătate, valabile 12 luni.' + (PROMO_ON ? ' Cu ofertă până pe 7 ianuarie.' : ''),
  cta: 'Vezi ideile de cadouri',
};

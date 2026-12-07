/**
 * The 8 „servicii suplimentare” pages (PLAN_raspunsuri.md · Agent C, 6 Dec 2026), all rendered by AuxPage.astro.
 * Title, meta and H1: SEO.md §4 entries 20–27, verbatim. Hrefs and icons: AUX in services.ts.
 *
 * Sources (line numbers point into _client/raspunsuri-proprietar-2026-12-05.txt):
 * - Ecografie 40–42 · EKG 47–50 · Holter TA 52–55 · Kinetoterapie la domiciliu 257–272 · Laser 233–239;
 * - FACTS_Ecomed.md §3 (staff: Dr. Teușdea has „competență în ecografie generală”; Dr. Baiduca does home consults;
 *   Bodogai Anca makes the treatment plan for the home packages) and §6;
 * - vouchers.ts: the only source of prices (VIP 1 / VIP 2 and the home consult), the Piele group (voucher #9, the
 *   dermatological laser, „Preț după consult”; its front lists the short conditions used below) and the pain
 *   packages that include laser (#10, #14).
 * Osteodensitometrie: ours, general (the device is not in FACTS; the photo is the TV still).
 * Soundsory and Forbrain: everything is MOCK (general, cautious descriptions) until the owner confirms it.
 *
 * MOCK: every fact we don't have is written and marked `mock: true` (or `// MOCK` on the line); nothing is shown
 * differently on the page. Before launch the owner checks every MOCK line (list in the agent report / Phase 2).
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/Icon.astro';
import { AUX } from './services';
import { GROUPS, VOUCHERS, lei } from './vouchers';
import { SITE_URL, webPage } from './schema';
import imgEco from '../assets/clinica/ecografie.png';
import imgEkg from '../assets/clinica/ekg_B.png';
import imgTa from '../assets/clinica/tensiune.png';
import imgOsteo from '../assets/clinica/osteodensitometrie.png';
import imgDom from '../assets/grupe/grupa-domiciliu.jpg';
import imgPiele from '../assets/grupe/grupa-piele.jpg';

export type AuxGroup = 'Investigații' | 'Terapii';

/** `short`: the label on phones, where the related links are compact pills */
export interface AuxLink { label: string; href: string; icon: IconName; note?: string; short?: string }

export interface AuxFact {
  icon: IconName;
  label: string;
  /** the big value; a price tile shows `price` instead (orange pill, from vouchers.ts) */
  value?: string;
  price?: { amount: string; unit?: string; promo?: string };
  note?: string;
  mock?: boolean;
}

export interface AuxPageData {
  id: string;
  href: string;
  group: AuxGroup;
  icon: IconName;
  seoTitle: string;
  seoDescription: string;
  /** H1 in two parts: the service and the accent („în Oradea”) */
  h1: [string, string];
  lead: string;
  tags: [string, string, string];
  /** the glass tag over the photo's corner */
  badge: string;
  /** a photo in a white frame, or (no photo) rings around a big icon */
  art: { img: ImageMetadata; alt: string; pos?: string } | { icon: IconName };
  /** 2 · ce este și când se recomandă (≤ 60 words, ≤ 6 chips) */
  about: { title: string; text: string; forTitle?: string; for: string[]; mock?: boolean };
  /** 3 · cum decurge (3–4 steps for StepGraph) */
  steps: { title: string; items: { t: string; d: string }[]; mock?: boolean };
  /** 4 · bine de știut (3–4 tiles) */
  facts: { title: string; lead: string; items: AuxFact[]; /** the line under the FAQ link (default: „Pentru un diagnostic corect, consultați medicul.”) */ note?: string };
  /** question number on /intrebari-frecvente/ (Agent A) and the link's label */
  faq: { n: number; label: string };
  call: { title: string; lead: string };
  /** 5 · the main page it belongs to, and related pages */
  parent: AuxLink;
  related: AuxLink[];
  /** whole page copy is MOCK (Soundsory, Forbrain) */
  mock?: boolean;
}

/** group colour: the plate behind the photo, icon discs (Investigații = Medicină de familie's sky, Terapii = Kinetoterapie's orange) */
export const GROUP_C: Record<AuxGroup, string> = { 'Investigații': '#7FB0EC', 'Terapii': '#FFB547' };

const aux = (href: string) => {
  const a = AUX.find((x) => x.href === href);
  if (!a) throw new Error(`auxPages: no AUX entry for ${href}`);
  return a;
};
const link = (href: string, note?: string): AuxLink => { const a = aux(href); return { label: a.name, href, icon: a.icon, note: note ?? a.line }; };

const MF: AuxLink = { label: 'Medicină de familie', href: '/medicina-de-familie/', icon: 'stethoscope', note: 'Consultații, prevenție și investigații în clinică' };
const KINETO: AuxLink = { label: 'Kinetoterapie și recuperare medicală', short: 'Kinetoterapie', href: '/kinetoterapie/', icon: 'movement', note: 'Evaluare, plan de recuperare și terapii cu aparatură' };
const SERVICII: AuxLink = { label: 'Toate serviciile', href: '/servicii/', icon: 'grid', note: 'Medicină de familie, recuperare, investigații și terapii' };
const group = (id: 'domiciliu' | 'piele' | 'durere', short: string, note: string): AuxLink => {
  const g = GROUPS.find((x) => x.id === id)!;
  return { label: `Vouchere: ${g.title}`, short, href: g.slug, icon: 'gift', note };
};

/* ── prices: only from vouchers.ts ── */
const v = (id: string) => VOUCHERS.find((x) => x.id === id)!;
const amount = (n: number) => lei(n).replace(/ lei$/, '');
/** the Christmas promo (FACTS §5) shows only on builds made before it ends */
const PROMO_ON = Date.now() < Date.parse('2027-01-08T00:00:00+02:00');
const promo = (id: string) => { const p = v(id).promo; return PROMO_ON && p?.type === 'bonusSession' ? '+1 ședință cadou, până pe 7 ianuarie' : undefined; };
/** the home consult (349 lei) is printed in the VIP vouchers' note: „… recuperare medicală: 349 lei, se achită separat” */
const consult = Number(v('VIP1').note?.match(/(\d[\d.]*) lei/)?.[1].replace('.', '') ?? NaN);

export const AUX_PAGES: AuxPageData[] = [
  // ═══ 20 · Ecografie ═══
  {
    id: 'ecografie', href: '/ecografie/', group: 'Investigații', icon: 'monitor',
    seoTitle: 'Ecografie Oradea · Dr. Alina Teușdea | Clinica Ecomed',
    seoDescription: 'Ecografie generală în Oradea, făcută de Dr. Alina Teușdea: investigație cu ultrasunete, nedureroasă și fără radiații. Rezultatul îl discutați cu medicul.',
    h1: ['Ecografie', 'în Oradea'],
    lead: 'Ecografie generală făcută în clinică de Dr. Alina Teușdea, medic cu competență în ecografie generală. O investigație cu ultrasunete, nedureroasă și fără radiații.',
    tags: ['Nedureroasă', 'Fără radiații', 'În clinică'],
    badge: 'Făcută de Dr. Teușdea',
    art: { img: imgEco, alt: 'Ecograf într-un cabinet luminos, lângă patul de consultație', pos: '55% 50%' },
    about: {
      title: 'Ce este ecografia și când se recomandă',
      // owner line 42, rewritten
      text: 'Ecografia este o investigație imagistică cu ultrasunete, neinvazivă și nedureroasă, care permite evaluarea rapidă a organelor interne. Nu folosește radiații. Alături de consultație, ajută medicul să stabilească un diagnostic corect și să urmărească în timp o afecțiune cunoscută.',
      for: ['Dureri sau disconfort abdominal', 'Control preventiv', 'Urmărirea unei afecțiuni', 'Clarificarea unor analize', 'La recomandarea medicului'],
      mock: true,   // MOCK: the chips are general; which ecografii exactly is not confirmed (SEO.md note)
    },
    steps: {
      title: 'Cum decurge o ecografie',
      items: [   // MOCK: general
        { t: 'Programarea', d: 'Sunați-ne; vă spunem atunci dacă este nevoie de pregătire.' },
        { t: 'Investigația', d: 'Medicul aplică un gel și examinează zona cu sonda.' },
        { t: 'Rezultatul', d: 'Vă explică pe înțeles ce a văzut.' },
        { t: 'Pașii următori', d: 'La nevoie, primiți recomandări, tratament sau trimitere.' },
      ],
      mock: true,
    },
    facts: {
      title: 'Bine de știut despre ecografie',
      lead: 'Câteva lucruri practice înainte de programare. Pentru orice nelămurire, sunați-ne.',
      items: [
        { icon: 'user', label: 'Cine o face', value: 'Dr. Alina Teușdea', note: 'Medic primar, competență în ecografie generală' },
        { icon: 'clock', label: 'Durată', value: '20–30 de minute', note: 'Depinde de zona examinată', mock: true },
        { icon: 'clipboard', label: 'Pregătire', value: 'După zonă', note: 'Pentru abdomen, de obicei nemâncat; vă spunem la programare', mock: true },
        { icon: 'file', label: 'Rezultat', value: 'Explicat de medic', note: 'Îl discutați cu medicul, pe înțelesul dumneavoastră' },
      ],
    },
    faq: { n: 31, label: 'Întrebări despre ecografie' },
    call: { title: 'Programați o ecografie', lead: 'Sunați-ne și stabilim împreună ziua și ora. Vă spunem atunci dacă este nevoie de vreo pregătire.' },
    parent: MF,
    related: [link('/ekg/'), link('/holter-ta/')],
  },

  // ═══ 21 · EKG ═══
  {
    id: 'ekg', href: '/ekg/', group: 'Investigații', icon: 'activity',
    seoTitle: 'EKG (electrocardiogramă) Oradea | Clinica Ecomed',
    seoDescription: 'EKG în Oradea, la Clinica Ecomed: o electrocardiogramă rapidă și nedureroasă, care arată ritmul și activitatea electrică a inimii. Programări: 0785 234 432.',
    h1: ['EKG', 'în Oradea'],
    lead: 'Electrocardiograma înregistrează activitatea electrică a inimii. Este rapidă și nedureroasă și se face chiar în clinică.',
    tags: ['Rapidă', 'Nedureroasă', 'În clinică'],
    badge: 'Electrocardiogramă',
    art: { img: imgEkg, alt: 'Pacientă întinsă pe pat în timpul unei electrocardiograme, cu traseul EKG pe monitor', pos: '60% 40%' },
    about: {
      title: 'Ce este EKG-ul și când se recomandă',
      // owner lines 47–50 + the owner's blog topic „De ce este important EKG-ul chiar dacă nu ai simptome?”
      text: 'EKG-ul (electrocardiograma) este o investigație rapidă care înregistrează activitatea electrică a inimii. Ajută la depistarea tulburărilor de ritm și la urmărirea în timp a afecțiunilor cardiovasculare. Este util și la controlul periodic, chiar dacă nu aveți simptome.',
      for: ['Palpitații', 'Amețeli', 'Hipertensiune arterială', 'Afecțiuni ale inimii urmărite în timp', 'Control periodic'],
      mock: true,   // MOCK: the chips are general
    },
    steps: {
      title: 'Cum decurge un EKG',
      items: [   // MOCK: general
        { t: 'Pregătirea', d: 'Vă întindeți pe pat; se aplică electrozii pe piept și membre.' },
        { t: 'Înregistrarea', d: 'Câteva momente de liniște, cât aparatul înregistrează.' },
        { t: 'Interpretarea', d: 'Medicul citește traseul și vă explică rezultatul.' },
        { t: 'Pașii următori', d: 'La nevoie, primiți recomandări sau trimitere la cardiolog.' },
      ],
      mock: true,
    },
    facts: {
      title: 'Bine de știut despre EKG',
      lead: 'O investigație simplă, pe care o puteți face fără pregătiri speciale.',
      items: [
        { icon: 'clock', label: 'Durată', value: 'Câteva minute', note: 'Înregistrarea propriu-zisă e și mai scurtă', mock: true },
        { icon: 'heart-pulse', label: 'Senzație', value: 'Nedureroasă', note: 'Electrozii doar se lipesc pe piele' },
        { icon: 'clipboard', label: 'Pregătire', value: 'Nu este nevoie', note: 'Evitați cremele pe piept în ziua EKG-ului', mock: true },
        { icon: 'file', label: 'Rezultat', value: 'Pe loc', note: 'Traseul este interpretat de medic', mock: true },
      ],
    },
    faq: { n: 33, label: 'Întrebări despre EKG' },
    call: { title: 'Programați un EKG', lead: 'Sunați-ne și stabilim împreună ziua și ora potrivite pentru dumneavoastră.' },
    parent: MF,
    related: [link('/holter-ta/'), link('/ecografie/')],
  },

  // ═══ 22 · Holter TA ═══
  {
    id: 'holter-ta', href: '/holter-ta/', group: 'Investigații', icon: 'gauge',
    seoTitle: 'Holter TA Oradea, tensiunea pe 24 de ore | Clinica Ecomed',
    seoDescription: 'Holter TA în Oradea: tensiunea arterială măsurată automat timp de 24 de ore, în timpul activităților obișnuite. Rezultatul îl discutați cu medicul.',
    h1: ['Holter TA', 'în Oradea'],
    lead: 'Un aparat mic, purtat la braț, vă măsoară automat tensiunea arterială timp de 24 de ore, în timpul activităților obișnuite. Rezultatul îl discutați cu medicul.',
    tags: ['24 de ore', 'Măsurare automată', 'Program obișnuit'],
    badge: 'Un aparat mic, purtat la braț',
    art: { img: imgTa, alt: 'Tensiunea arterială măsurată la braț, cu manșetă și tensiometru', pos: '50% 50%' },
    about: {
      title: 'Ce este Holterul TA și când se recomandă',
      // owner lines 52–55, rewritten
      text: 'Holterul TA înregistrează tensiunea arterială pe parcursul unei zile întregi, inclusiv noaptea. Oferă medicului informații valoroase pentru diagnosticarea și monitorizarea hipertensiunii arteriale, mai ales atunci când valorile măsurate la cabinet nu spun totul.',
      for: ['Tensiune mare sau variabilă', 'Valori diferite acasă și la cabinet', 'Verificarea tratamentului', 'Dureri de cap sau amețeli repetate', 'Hipertensiune urmărită în timp'],
      mock: true,   // MOCK: the chips are general
    },
    steps: {
      title: 'Cum decurge monitorizarea',
      items: [   // MOCK: general (24 h is the owner's)
        { t: 'Montarea', d: 'La clinică, vă montăm manșeta pe braț și aparatul.' },
        { t: 'O zi obișnuită', d: 'Aparatul măsoară singur tensiunea, la intervale regulate.' },
        { t: 'Returnarea', d: 'După 24 de ore, aduceți aparatul înapoi la clinică.' },
        { t: 'Interpretarea', d: 'Medicul analizează valorile și vă explică rezultatul.' },
      ],
      mock: true,
    },
    facts: {
      title: 'Bine de știut despre Holter TA',
      lead: 'Cu cât ziua de monitorizare seamănă mai mult cu una obișnuită, cu atât rezultatul spune mai mult.',
      items: [
        { icon: 'clock', label: 'Durată', value: '24 de ore', note: 'Ziua și noaptea, cu aparatul la dumneavoastră' },
        { icon: 'calendar', label: 'Program', value: 'Cel obișnuit', note: 'Vă continuați activitățile de zi cu zi', mock: true },
        { icon: 'info', label: 'De reținut', value: 'Brațul nemișcat', note: 'Când manșeta se umflă, opriți-vă și relaxați brațul', mock: true },
        { icon: 'file', label: 'Rezultat', value: 'După returnare', note: 'Medicul vă explică valorile și ce urmează', mock: true },
      ],
    },
    faq: { n: 34, label: 'Întrebări despre Holter TA' },
    call: { title: 'Programați montarea Holterului TA', lead: 'Sunați-ne și stabilim ziua montării și a returnării aparatului.' },
    parent: MF,
    related: [link('/ekg/'), link('/ecografie/')],
  },

  // ═══ 23 · Osteodensitometrie (ours, general) ═══
  {
    id: 'osteodensitometrie', href: '/osteodensitometrie/', group: 'Investigații', icon: 'bone',
    seoTitle: 'Osteodensitometrie Oradea | Clinica Ecomed',
    seoDescription: 'Osteodensitometrie în Oradea: evaluarea densității osoase, utilă pentru depistarea osteoporozei. Rapidă și nedureroasă. Programări: 0785 234 432.',
    h1: ['Osteodensitometrie', 'în Oradea'],
    lead: 'Evaluarea densității osoase, utilă pentru depistarea din timp a osteoporozei. O investigație rapidă și nedureroasă, făcută în clinică.',
    tags: ['Rapidă', 'Nedureroasă', 'Depistare din timp'],
    badge: 'Densitatea osoasă',
    art: { img: imgOsteo, alt: 'Pacient cu piciorul așezat într-un aparat de osteodensitometrie', pos: '50% 60%' },
    about: {
      title: 'Când se recomandă osteodensitometria',
      text: 'Osteodensitometria arată cât de dense, deci cât de rezistente, sunt oasele. Osteoporoza nu doare la început, de aceea i se spune „boala tăcută”; investigația o poate semnala din timp, înaintea unei fracturi. Rezultatul îl discutați cu medicul, care vă spune dacă sunt necesare alte investigații sau un tratament.',
      for: ['Femei după menopauză', 'Persoane peste 50 de ani', 'Fracturi după traumatisme minore', 'Tratamente îndelungate cu corticoizi', 'Osteoporoză în familie', 'Urmărirea unui tratament'],
      mock: true,   // MOCK: ours, general (owner to confirm)
    },
    steps: {
      title: 'Cum decurge investigația',
      items: [   // MOCK: general
        { t: 'Programarea', d: 'Sunați-ne și stabilim ziua; nu e nevoie de pregătire specială.' },
        { t: 'Măsurarea', d: 'Stați comod, iar aparatul măsoară densitatea osului.' },
        { t: 'Rezultatul', d: 'Medicul vă explică valorile și ce înseamnă ele.' },
        { t: 'Pașii următori', d: 'La nevoie: analize, tratament sau mișcare potrivită.' },
      ],
      mock: true,
    },
    facts: {
      title: 'Bine de știut despre osteodensitometrie',
      lead: 'Depistată din timp, osteoporoza poate fi urmărită și tratată înainte de o fractură.',
      items: [
        { icon: 'clock', label: 'Durată', value: 'Câteva minute', note: 'Măsurarea în sine este scurtă', mock: true },
        { icon: 'heart-pulse', label: 'Senzație', value: 'Nedureroasă', note: 'Stați comod pe durata măsurării' },
        { icon: 'clipboard', label: 'Pregătire', value: 'Nu este nevoie', note: 'Vă spunem la programare dacă e altfel', mock: true },
        { icon: 'file', label: 'Rezultat', value: 'Explicat de medic', note: 'Împreună cu pașii următori, dacă sunt necesari', mock: true },
      ],
    },
    faq: { n: 36, label: 'Întrebări despre osteodensitometrie' },
    call: { title: 'Programați o osteodensitometrie', lead: 'Sunați-ne și stabilim împreună ziua. Rezultatul îl discutați apoi cu medicul.' },
    parent: MF,
    related: [link('/ecografie/'), { ...KINETO, note: 'Exerciții potrivite pentru oase și echilibru' }],
  },

  // ═══ 24 · Kinetoterapie la domiciliu ═══
  {
    id: 'kinetoterapie-la-domiciliu', href: '/kinetoterapie-la-domiciliu/', group: 'Terapii', icon: 'home',
    seoTitle: 'Kinetoterapie la domiciliu Oradea | Clinica Ecomed',
    seoDescription: 'Kinetoterapie la domiciliu în Oradea, pentru pacienții care nu se pot deplasa: după AVC, după operație sau cu mobilitate redusă. Pachete de 10 și 15 zile.',
    h1: ['Kinetoterapie la domiciliu', 'în Oradea'],
    // owner lines 257–259 + FACTS §3 (Dr. Baiduca: home consults; Bodogai Anca: the plan for the home packages)
    lead: 'Pentru pacienții care nu se pot deplasa la clinică: medicul de recuperare vă consultă acasă, iar terapeutul vine la dumneavoastră cu un program de recuperare personalizat.',
    tags: ['Pachete de 10 sau 15 zile', 'Consult la domiciliu', 'Plan personalizat'],
    badge: 'Recuperare acasă',
    art: { img: imgDom, alt: 'Desenul voucherului VIP de fiziokinetoterapie la domiciliu: o terapeută sprijină un pacient vârstnic să meargă prin casă', pos: '50% 50%' },
    about: {
      title: 'Recuperare acasă, când drumul la clinică este greu',
      text: 'Recuperarea se face în confortul casei dumneavoastră. Medicul specialist de recuperare medicală vă evaluează la domiciliu, iar fiziokinetoterapeutul stabilește planul de tratament și lucrează cu dumneavoastră pe toată durata pachetului. Urmărim reducerea durerii, creșterea mobilității și a forței, un echilibru mai bun și revenirea la activitățile zilnice.',
      forTitle: 'Recomandată pentru',
      for: ['Persoane vârstnice', 'Recuperare după AVC', 'Recuperare după operație', 'Mobilitate redusă'],   // owner lines 260–264
    },
    steps: {
      title: 'Cum decurge recuperarea acasă',
      items: [
        { t: 'Consultul acasă', d: 'Medicul specialist de recuperare vă evaluează la domiciliu.' },
        { t: 'Planul de tratament', d: 'Fiziokinetoterapeutul stabilește exercițiile și ritmul potrivit.' },
        { t: 'Ședințele', d: 'Terapeutul vine la dumneavoastră, pe durata pachetului.' },
        { t: 'Progresul', d: 'Ajustăm exercițiile pe măsură ce mobilitatea crește.' },   // MOCK: general (the aims are the owner's, 265–271)
      ],
    },
    facts: {
      title: 'Pachete și prețuri',
      lead: 'Pachetele se pot cumpăra și ca voucher cadou, valabil 12 luni, la recepție sau telefonic.',
      note: 'Planul de recuperare îl stabilește medicul, după consult.',
      items: [
        { icon: 'calendar', label: 'Pachet VIP de 15 zile', price: { amount: amount(v('VIP1').price!), promo: promo('VIP1') }, note: 'Fiziokinetoterapie la domiciliu' },
        { icon: 'calendar', label: 'Pachet VIP de 10 zile', price: { amount: amount(v('VIP2').price!), promo: promo('VIP2') }, note: 'Fiziokinetoterapie la domiciliu' },
        { icon: 'stethoscope', label: 'Consult la domiciliu', price: { amount: amount(consult) }, note: 'Cu medicul specialist de recuperare, se achită separat' },
        { icon: 'user', label: 'Cine vine acasă', value: 'Bodogai Anca', note: 'Fiziokinetoterapeut, face planul pentru pachetele la domiciliu' },
      ],
    },
    faq: { n: 37, label: 'Întrebări despre kinetoterapia la domiciliu' },
    call: { title: 'Programați recuperarea la domiciliu', lead: 'Sunați-ne și stabilim consultul la domiciliu. Vă explicăm apoi cum decurg pachetele.' },
    parent: KINETO,
    related: [group('domiciliu', 'Vouchere', 'Pachetele VIP, și ca voucher cadou'), { label: 'Echipa noastră', short: 'Echipa', href: '/despre-noi/', icon: 'users', note: 'Dr. Baiduca Alexandru și Bodogai Anca' }],
  },

  // ═══ 25 · Terapie cu laser ═══
  {
    id: 'terapie-laser', href: '/terapie-laser/', group: 'Terapii', icon: 'zap',
    seoTitle: 'Terapie laser Oradea, acnee și cicatrici | Clinica Ecomed',
    seoDescription: 'Terapie laser în Oradea pentru acnee și cicatrici acneice, cuperoză, herpes, zona zoster, cheloide și plăgi, plus laser în pachetele pentru durere.',
    h1: ['Terapie cu\u00a0laser', 'în Oradea'],   // nbsp: on phones the break falls before „în Oradea”
    // owner line 235
    lead: 'Laserul terapeutic contribuie la reducerea inflamației și a durerii și stimulează regenerarea țesuturilor. Îl folosim în recuperarea medicală și pentru unele probleme ale pielii.',
    tags: ['Durere și inflamație', 'Acnee și cicatrici', 'Herpes și zona zoster'],
    badge: 'Laser terapeutic',
    art: { img: imgPiele, alt: 'Desenul voucherului Piele, plăgi și cicatrici: un braț, cu punctul unde se aplică laserul', pos: '50% 50%' },
    about: {
      title: 'Ce este terapia cu laser și când se recomandă',
      text: 'Laserul terapeutic ajută la reducerea inflamației, la regenerarea țesuturilor și la scăderea durerii. În recuperare face parte din pachetele pentru durere de călcâi și pentru luxații și traumatisme. Pentru piele, terapia laser dermatologică se stabilește după un consult.',
      // owner lines 236–239 + the Piele voucher front (vouchers.ts #9 todo: the short version)
      for: ['Afecțiuni articulare', 'Leziuni musculare', 'Afecțiuni inflamatorii', 'Acnee și cicatrici acneice', 'Herpes și zona zoster', 'Cicatrici și cheloide'],
    },
    steps: {
      title: 'Cum decurge terapia',
      items: [
        { t: 'Consultul', d: 'Medicul stabilește dacă laserul vi se potrivește.' },
        { t: 'Planul', d: 'Primiți numărul de ședințe și ritmul potrivit.' },   // MOCK
        { t: 'Ședințele', d: 'Laserul se aplică pe zona tratată, câteva minute.' },   // MOCK
        { t: 'Evaluarea', d: 'Urmărim evoluția și ajustăm tratamentul la nevoie.' },   // MOCK
      ],
    },
    facts: {
      title: 'Bine de știut despre terapia cu laser',
      lead: 'Laserul se folosește singur sau împreună cu alte terapii, după recomandarea medicului.',
      items: [
        { icon: 'file', label: 'Preț', value: 'După consult', note: 'Pentru terapia laser dermatologică' },
        { icon: 'layers', label: 'În pachete', value: 'Durere și traumatisme', note: 'Durere de călcâi · Luxații și traumatisme' },
        { icon: 'clock', label: 'Ședință', value: 'Câteva minute', note: 'Pentru laserul aplicat pe o zonă', mock: true },
        { icon: 'heart-pulse', label: 'Senzație', value: 'Nedureroasă', note: 'Cel mult o căldură ușoară', mock: true },
      ],
    },
    faq: { n: 38, label: 'Întrebări despre terapia cu laser' },
    call: { title: 'Programați un consult pentru terapia cu laser', lead: 'Sunați-ne și stabilim consultul. Medicul vă spune apoi câte ședințe sunt potrivite.' },
    parent: KINETO,
    related: [
      { label: 'Terapii beauty', href: '/terapii-beauty/', icon: 'sparkles', note: 'Tratamente pentru corp și față' },
      group('piele', 'Vouchere piele', 'Terapie laser dermatologică'),
      group('durere', 'Vouchere durere', 'Pachetele cu laser pentru durere'),
    ],
  },

  // ═══ 26 · Soundsory (all MOCK) ═══
  {
    id: 'soundsory', href: '/soundsory/', group: 'Terapii', icon: 'headphones', mock: true,
    seoTitle: 'Soundsory Oradea | Clinica Ecomed',
    seoDescription: 'Soundsory la Clinica Ecomed din Oradea: un program care îmbină muzica și mișcarea, cu căști speciale, pentru echilibru, coordonare și atenție.',
    h1: ['Soundsory', 'în Oradea'],
    lead: 'Un program care îmbină muzica și mișcarea, cu căști speciale și exerciții simple, pentru echilibru, coordonare și atenție. Se stabilește după o evaluare.',   // MOCK
    tags: ['Muzică și mișcare', 'Echilibru și coordonare', 'Atenție'],   // MOCK
    badge: 'Program audio-motor',   // MOCK
    art: { icon: 'headphones' },
    about: {
      title: 'Ce este Soundsory și cui i se potrivește',
      text: 'Soundsory este un program audio-motor: muzică prelucrată special, ascultată cu căști, împreună cu exerciții de mișcare. Ritmul și mișcarea lucrează împreună pentru a susține echilibrul, coordonarea și procesarea senzorială. Se folosește mai ales la copii, după o evaluare, și se urmărește în timp.',
      for: ['Echilibru', 'Coordonare și motricitate', 'Atenție și concentrare', 'Procesare senzorială', 'Dezvoltarea copilului'],
      mock: true,   // MOCK: general, cautious; owner to confirm
    },
    steps: {
      title: 'Cum decurge programul',
      items: [
        { t: 'Evaluarea', d: 'Discutăm nevoile și vedem dacă programul se potrivește.' },
        { t: 'Instruirea', d: 'Primiți căștile și exercițiile, explicate pas cu pas.' },
        { t: 'Exersarea', d: 'Sesiuni scurte, de regulă zilnice, cu muzică și mișcare.' },
        { t: 'Urmărirea', d: 'Ne revedem, vedem progresul și ajustăm exercițiile.' },
      ],
      mock: true,   // MOCK
    },
    facts: {
      title: 'Bine de știut despre Soundsory',
      lead: 'Programul se adaptează fiecărui pacient; detaliile le stabilim împreună, după evaluare.',
      items: [   // MOCK: all
        { icon: 'clock', label: 'Sesiune', value: 'Aprox. 30 min', note: 'De regulă zilnic', mock: true },
        { icon: 'calendar', label: 'Program', value: 'Câteva săptămâni', note: 'Durata exactă se stabilește după evaluare', mock: true },
        { icon: 'home', label: 'Unde', value: 'Acasă', note: 'Cu exercițiile explicate la clinică', mock: true },
        { icon: 'users', label: 'Pentru cine', value: 'Copii și adulți', note: 'La recomandarea specialistului', mock: true },
      ],
    },
    faq: { n: 39, label: 'Întrebări despre Soundsory' },
    call: { title: 'Aflați dacă Soundsory vi se potrivește', lead: 'Sunați-ne și vă explicăm cum decurge programul și ce presupune.' },
    parent: SERVICII,
    related: [link('/forbrain/'), KINETO],
  },

  // ═══ 27 · Forbrain (all MOCK) ═══
  {
    id: 'forbrain', href: '/forbrain/', group: 'Terapii', icon: 'ear', mock: true,
    seoTitle: 'Forbrain Oradea | Clinica Ecomed',
    seoDescription: 'Forbrain la Clinica Ecomed din Oradea: căști cu conducție osoasă care vă redau propria voce, pentru exersarea vorbirii, a atenției și a memoriei.',
    h1: ['Forbrain', 'în Oradea'],
    lead: 'Căști cu conducție osoasă care vă redau propria voce, mai clar, în timp ce vorbiți sau citiți cu voce tare. Un sprijin pentru exersarea vorbirii, a atenției și a memoriei.',   // MOCK
    tags: ['Conducție osoasă', 'Vorbire și citire', 'Atenție și memorie'],   // MOCK
    badge: 'Propria voce, mai clar',   // MOCK
    art: { icon: 'mic' },
    about: {
      title: 'Ce este Forbrain și cui i se potrivește',
      text: 'Forbrain este un set de căști cu microfon și conducție osoasă. Când vorbiți, căștile vă transmit propria voce, filtrată, prin oasele craniului. Auzind-o mai clar, vă corectați mai ușor pronunția și vă concentrați mai bine. Se folosește în exerciții scurte, de citit cu voce tare sau de repetat.',
      for: ['Exersarea vorbirii', 'Citit cu voce tare', 'Atenție și concentrare', 'Memorie', 'Dezvoltarea limbajului la copii'],
      mock: true,   // MOCK: general, cautious; owner to confirm
    },
    steps: {
      title: 'Cum decurge programul',
      items: [
        { t: 'Evaluarea', d: 'Stabilim obiectivele: vorbire, citire, atenție sau memorie.' },
        { t: 'Instruirea', d: 'Vă arătăm cum se poartă căștile și ce exerciții faceți.' },
        { t: 'Exersarea', d: 'Sesiuni scurte, vorbind sau citind cu voce tare.' },
        { t: 'Urmărirea', d: 'Ne revedem, vedem progresul și ajustăm exercițiile.' },
      ],
      mock: true,   // MOCK
    },
    facts: {
      title: 'Bine de știut despre Forbrain',
      lead: 'Căștile se folosesc în exerciții scurte; programul îl stabilim împreună, după evaluare.',
      items: [   // MOCK: all
        { icon: 'clock', label: 'Sesiune', value: 'Aprox. 20 min', note: 'De regulă zilnic', mock: true },
        { icon: 'calendar', label: 'Program', value: 'Câteva săptămâni', note: 'Durata exactă se stabilește după evaluare', mock: true },
        { icon: 'home', label: 'Unde', value: 'Acasă', note: 'Cu exercițiile explicate la clinică', mock: true },
        { icon: 'users', label: 'Pentru cine', value: 'Copii și adulți', note: 'La recomandarea specialistului', mock: true },
      ],
    },
    faq: { n: 40, label: 'Întrebări despre Forbrain' },
    call: { title: 'Aflați dacă Forbrain vi se potrivește', lead: 'Sunați-ne și vă explicăm cum se folosesc căștile și ce presupune programul.' },
    parent: SERVICII,
    related: [link('/soundsory/'), { ...MF, note: 'Consultații pentru copii și adulți' }],
  },
];

export const auxPageById = (id: string) => {
  const p = AUX_PAGES.find((x) => x.id === id);
  if (!p) throw new Error(`auxPages: unknown page ${id}`);
  return p;
};

export const faqHref = (n: number) => `/intrebari-frecvente/#intrebarea-${n}`;

/** JSON-LD (SEO.md §7): MedicalWebPage + Service (provider #clinic, areaServed Oradea) + BreadcrumbList.
 *  The breadcrumb is schema only (no visible breadcrumb, Cata); an extra page sits under its main page (SEO.md §6). */
export const auxSchema = (p: AuxPageData) => {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const name = p.h1[0].replace(/\u00a0/g, ' ');
  const trail = [
    { name: 'Acasă', href: '/' },
    { name: 'Servicii', href: '/servicii/' },
    ...(p.parent.href !== '/servicii/' ? [{ name: p.parent.label, href: p.parent.href }] : []),
    { name, href: p.href },
  ];
  const crumbs = {
    '@type': 'BreadcrumbList', '@id': `${url(p.href)}#breadcrumb`,
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: url(c.href) })),
  };
  const page = { ...webPage(p.href, p.seoTitle, p.seoDescription), '@type': 'MedicalWebPage', breadcrumb: { '@id': crumbs['@id'] } };
  const service = {
    '@type': 'Service', name, url: url(p.href), description: p.seoDescription, category: p.group,
    provider: { '@id': `${SITE_URL}#clinic` }, areaServed: { '@type': 'City', name: 'Oradea' },
  };
  return [page, service, crumbs];
};

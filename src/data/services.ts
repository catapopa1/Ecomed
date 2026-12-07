/**
 * The clinic's services for /servicii/ (and later the service pages).
 *
 * MOCK COPY (Cata, 29 Nov 2026: "add stuff from you, make it realistic"): the descriptions, the "included"
 * lists and the auxiliary services marked `mock: true` are placeholders written to look like the real thing.
 * Replace them once the owner's services list arrives (PLAN T1), and check every line before launch.
 */
import type { IconName } from '../components/ui/Icon.astro';

export interface MainService {
  id: string; href: string; name: string; short: string;
  /** the section title in two parts: the big word(s) and an optional smaller second line */
  title: [string, string?]; icon: IconName; colour: string;
  /** 'familie' / 'kineto': vector art (src/data/serviceArt.json, scripts/service-art.mjs); a number: PNG in src/assets/desene */
  art: 'familie' | 'kineto' | 'beauty';
  lead: string;
  /** one line for the hero tile, shown on hover */
  hover: string;
  includes: { icon: IconName; t: string }[];
  mock: boolean;
}

export const MAIN: MainService[] = [
  {
    id: 'medicina-de-familie', href: '/medicina-de-familie/', name: 'Medicină de familie', short: 'Medicină de familie', title: ['Medicină de familie'],
    icon: 'stethoscope', colour: '#7FB0EC', art: 'familie',
    hover: 'Consultații pentru adulți și copii, prevenție, ecografie și EKG.',
    lead: 'Medicul care vă cunoaște pe dumneavoastră și familia: consultații pentru adulți și copii, prevenție, investigații în clinică și îndrumare către specialist atunci când este nevoie.',
    includes: [
      { icon: 'stethoscope', t: 'Consultații adulți și copii' },
      { icon: 'calendar', t: 'Controale periodice' },
      { icon: 'monitor', t: 'Ecografie generală' },
      { icon: 'activity', t: 'EKG și Holter TA' },
      { icon: 'heart-pulse', t: 'Analize și teste rapide' },
      { icon: 'check', t: 'Adeverințe și trimiteri' },
    ],
    mock: true,
  },
  {
    id: 'kinetoterapie', href: '/kinetoterapie/', name: 'Kinetoterapie și recuperare medicală', short: 'Kinetoterapie', title: ['Kinetoterapie', 'și recuperare medicală'],
    icon: 'movement', colour: '#FFB547', art: 'kineto',
    hover: 'Recuperare după operații și dureri, la clinică sau la domiciliu.',
    lead: 'Program de recuperare făcut pentru dumneavoastră, după o evaluare atentă: exerciții, terapii cu aparatură și îndrumare pas cu pas, la clinică sau la domiciliu.',
    includes: [
      { icon: 'check', t: 'Evaluare și plan personalizat' },
      { icon: 'movement', t: 'Recuperare după operații' },
      { icon: 'bone', t: 'Dureri de spate și articulații' },
      { icon: 'zap', t: 'Electroterapie și laser' },
      { icon: 'waves', t: 'Masaj terapeutic' },
      { icon: 'home', t: 'Kinetoterapie la domiciliu' },
    ],
    mock: true,
  },
  {
    id: 'terapii-beauty', href: '/terapii-beauty/', name: 'Terapii beauty', short: 'Terapii beauty', title: ['Terapii beauty'],
    icon: 'sparkles', colour: '#FF9C7E', art: 'beauty',
    hover: 'Corp și față, fără ace și fără bisturiu.',
    lead: 'Proceduri pentru corp și față, fără ace și fără bisturiu: remodelare corporală, tratamente faciale și pachete pe care le puteți face cadou.',
    includes: [
      { icon: 'sparkles', t: 'Remodelare corporală' },
      { icon: 'waves', t: 'Tratamente anticelulitice' },
      { icon: 'sparkles', t: 'Tratamente faciale' },
      { icon: 'activity', t: 'Lifting fără bisturiu' },
      { icon: 'zap', t: 'Cuperoză și cearcăne' },
      { icon: 'gift', t: 'Pachete cu voucher' },
    ],
    mock: true,
  },
];

export interface AuxService {
  name: string; line: string; icon: IconName; href: string; group: 'Investigații' | 'Terapii';
  /** detail panel: 2 sentences and three short facts */
  desc: string; facts: [string, string][];
  mock: boolean;
}

/** The 8 extra services the owner confirmed (answers of 5 Dec 2026), each with its own page (Cata, 6 Dec 2026; the pages:
 * src/data/auxPages.ts + AuxPage.astro). Laser HPL and Neurofeedback are dropped: the owner didn't list them.
 * Sources: the owner's answers (ecografie 40–42, EKG 47–50, Holter TA 52–55, laser 233–239, domiciliu 257–264), FACTS §3/§6.
 * `mock: true` = at least one line is invented (marked `// MOCK` below), to be confirmed by the owner. No prices here:
 * the hub shows these facts in navy, and prices are always orange (they are on the pages, from vouchers.ts). */
export const AUX: AuxService[] = [
  { group: 'Investigații', name: 'Ecografie generală', line: 'Cu ultrasunete, făcută în clinică', icon: 'monitor', href: '/ecografie/', mock: true,
    desc: 'Investigație nedureroasă și fără radiații, făcută de Dr. Teușdea, medic cu competență în ecografie generală. Rezultatul îl discutați cu medicul.',
    facts: [['Făcută de', 'Dr. Teușdea'], ['Radiații', 'fără'], ['Durată', '20–30 min']] },   // MOCK: Durată
  { group: 'Investigații', name: 'EKG', line: 'Activitatea electrică a inimii', icon: 'activity', href: '/ekg/', mock: true,
    desc: 'Investigație rapidă și nedureroasă care înregistrează activitatea electrică a inimii și ajută la depistarea tulburărilor de ritm.',
    facts: [['Durată', 'câteva minute'], ['Rezultat', 'pe loc'], ['Pregătire', 'nu este nevoie']] },   // MOCK: the 3 facts
  { group: 'Investigații', name: 'Holter TA', line: 'Tensiunea monitorizată 24 de ore', icon: 'gauge', href: '/holter-ta/', mock: true,
    desc: 'Un aparat mic vă măsoară automat tensiunea timp de 24 de ore, în timpul activităților obișnuite, ca medicul să vadă cum variază de fapt.',
    facts: [['Durată', '24 de ore'], ['Rezultat', 'după returnare'], ['Program', 'cel obișnuit']] },   // MOCK: Rezultat, Program
  { group: 'Investigații', name: 'Osteodensitometrie', line: 'Densitatea osoasă, rapid și nedureros', icon: 'bone', href: '/osteodensitometrie/', mock: true,
    desc: 'Arată cât de rezistente sunt oasele, pentru depistarea din timp a osteoporozei. Rezultatul îl discutați cu medicul.',
    facts: [['Durată', 'câteva minute'], ['Senzație', 'nedureroasă'], ['Pregătire', 'nu este nevoie']] },   // MOCK: Durată, Pregătire
  { group: 'Terapii', name: 'Kinetoterapie la domiciliu', line: 'Terapeutul vine la dumneavoastră', icon: 'home', href: '/kinetoterapie-la-domiciliu/', mock: false,
    desc: 'Pentru pacienții care nu se pot deplasa: consult la domiciliu cu medicul de recuperare și pachete de 10 sau 15 zile, cu un program personalizat.',
    facts: [['Pachete', '10 sau 15 zile'], ['Consult', 'la domiciliu'], ['Plan', 'personalizat']] },
  { group: 'Terapii', name: 'Terapie cu laser', line: 'Pentru durere, inflamație și piele', icon: 'zap', href: '/terapie-laser/', mock: false,
    desc: 'Laserul terapeutic ajută la reducerea inflamației și a durerii și stimulează regenerarea țesuturilor, în recuperare și pentru unele probleme ale pielii.',
    facts: [['Recuperare', 'durere, inflamație'], ['Piele', 'acnee, cicatrici'], ['Preț', 'după consult']] },
  { group: 'Terapii', name: 'Soundsory', line: 'Muzică și mișcare', icon: 'headphones', href: '/soundsory/', mock: true,   // MOCK: all
    desc: 'Program care îmbină muzica și mișcarea, cu căști speciale și exerciții simple, pentru echilibru, coordonare și atenție.',
    facts: [['Sesiune', 'aprox. 30 min'], ['Program', 'câteva săptămâni'], ['Unde', 'acasă']] },
  { group: 'Terapii', name: 'Forbrain', line: 'Vorbire, atenție și memorie', icon: 'ear', href: '/forbrain/', mock: true,   // MOCK: all
    desc: 'Căști cu conducție osoasă care vă redau propria voce, pentru exersarea vorbirii, a atenției și a memoriei.',
    facts: [['Sesiune', 'aprox. 20 min'], ['Program', 'câteva săptămâni'], ['Unde', 'acasă']] },
];

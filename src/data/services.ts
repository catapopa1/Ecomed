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

/** ecografie, EKG, Holter TA, osteodensitometrie, domiciliu and laser are confirmed (FACTS); every desc/fact is MOCK */
export const AUX: AuxService[] = [
  { group: 'Investigații', name: 'Ecografie generală', line: 'Abdominală, tiroidiană, de părți moi', icon: 'monitor', href: '/medicina-de-familie/', mock: false,
    desc: 'Investigație rapidă și nedureroasă, făcută de Dr. Teușdea în cabinet. Rezultatul îl discutați pe loc cu medicul.',
    facts: [['Durată', '20–30 min'], ['Rezultat', 'pe loc'], ['Pregătire', 'à jeun, pentru abdomen']] },
  { group: 'Investigații', name: 'EKG', line: 'Electrocardiogramă, rezultat pe loc', icon: 'activity', href: '/medicina-de-familie/', mock: false,
    desc: 'Înregistrarea activității inimii, utilă la controlul periodic sau când apar palpitații, amețeli ori dureri în piept.',
    facts: [['Durată', '10 min'], ['Rezultat', 'pe loc'], ['Pregătire', 'nu este nevoie']] },
  { group: 'Investigații', name: 'Holter TA', line: 'Tensiunea monitorizată 24 de ore', icon: 'gauge', href: '/medicina-de-familie/', mock: false,
    desc: 'Un aparat mic vă măsoară tensiunea pe parcursul unei zile obișnuite, ca medicul să vadă cum variază de fapt.',
    facts: [['Durată', '24 de ore'], ['Rezultat', 'a doua zi'], ['Pregătire', 'program obișnuit']] },
  { group: 'Investigații', name: 'Osteodensitometrie', line: 'Densitatea osoasă, rapid și nedureros', icon: 'bone', href: '/medicina-de-familie/', mock: false,
    desc: 'Arată cât de rezistente sunt oasele, pentru depistarea din timp a osteoporozei, mai ales după 50 de ani.',
    facts: [['Durată', '10 min'], ['Rezultat', 'pe loc'], ['Pregătire', 'nu este nevoie']] },
  { group: 'Terapii', name: 'Kinetoterapie la domiciliu', line: 'Terapeutul vine la dumneavoastră', icon: 'home', href: '/kinetoterapie/', mock: false,
    desc: 'Pentru pacienții care nu se pot deplasa: evaluare și ședințe de recuperare acasă, cu programul stabilit împreună.',
    facts: [['Ședință', '50 min'], ['Zonă', 'Oradea'], ['Programare', 'telefonic']] },
  { group: 'Terapii', name: 'Terapie cu laser', line: 'Pentru durere și inflamație', icon: 'zap', href: '/kinetoterapie/', mock: false,
    desc: 'Laserul terapeutic reduce durerea și inflamația și grăbește vindecarea, ca parte din programul de recuperare.',
    facts: [['Ședință', '10–15 min'], ['Serie', '8–10 ședințe'], ['Senzație', 'nedureros']] },
  { group: 'Terapii', name: 'Laser HPL', line: 'Laser de mare putere', icon: 'zap', href: '/kinetoterapie/', mock: true,
    desc: 'Laser de mare putere, care ajunge mai în profunzime: pentru dureri articulare, tendinite și contracturi.',
    facts: [['Ședință', '10 min'], ['Serie', '6–8 ședințe'], ['Senzație', 'căldură ușoară']] },
  { group: 'Terapii', name: 'Neurofeedback', line: 'Antrenament pentru atenție și somn', icon: 'brain', href: '/contact/', mock: true,
    desc: 'Antrenament fără medicamente, în care creierul învață să-și regleze singur activitatea, urmărind un ecran.',
    facts: [['Ședință', '40 min'], ['Serie', '20 de ședințe'], ['Vârstă', 'copii și adulți']] },
  { group: 'Terapii', name: 'Soundsory', line: 'Program audio-motor', icon: 'headphones', href: '/contact/', mock: true,
    desc: 'Program acasă, cu căști și exerciții de mișcare, pentru echilibru, coordonare și procesare senzorială.',
    facts: [['Zilnic', '30 min'], ['Durată', '40 de zile'], ['Unde', 'acasă']] },
  { group: 'Terapii', name: 'Forbrain', line: 'Vorbire, atenție și memorie', icon: 'headphones', href: '/contact/', mock: true,
    desc: 'Căști cu conducere osoasă care vă redau propria voce, pentru exersarea vorbirii, atenției și memoriei.',
    facts: [['Zilnic', '20 min'], ['Durată', '8–12 săptămâni'], ['Unde', 'acasă']] },
];

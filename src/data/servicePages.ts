/**
 * The three main service pages (E3–E5, Cata 29 Nov 2026): one template (ServicePage.astro), one entry per page.
 * Same sections on all three: hero → ce includem (ring gallery) → a two-way switch → cum decurge (the line graph)
 * → echipa → vouchere (not on Medicină de familie) → întrebări → call.
 *
 * Sources: FACTS_Ecomed.md (§2 hours, §3 staff, §4 vouchers and prices, §6 investigations, §7 family medicine),
 * the legacy /inscrieri/ page (steps + documents) and the voucher backs (device and therapy names).
 * MOCK COPY: every line marked `// MOCK` (and every FAQ answer) is realistic invented wording, to be checked
 * by the owner before launch. Prices are FACTS §4 normal prices.
 */
import type { IconName } from '../components/ui/Icon.astro';
import type { GroupId } from './vouchers';

export interface SwitchTab {
  label: string; icon: IconName; title: string; lead: string;
  items: { t: string; p?: string }[];
  note?: string;
}
export interface ServicePageData {
  id: 'medicina-de-familie' | 'kinetoterapie' | 'terapii-beauty';
  href: string;
  /** <title> and meta (SEO.md §3–5) */
  seoTitle: string; seoDescription: string;
  /** the H1 in two parts: the words and the accented rest (together they read as SEO.md's H1) */
  h1: [string, string];
  art: 'familie' | 'kineto' | 'beauty';
  /** phones: how much the landscape hero drawing is zoomed in (Cata 30 Nov: the heart and the face were too small) */
  artZoom?: number;
  /** the point the zoom keeps in place (CSS transform-origin), default centre */
  artOrigin?: string;
  colour: string; icon: IconName;
  chip: string;
  lead: string;
  tags: string[];
  inc: { title: string; items: { icon: IconName; t: string; d: string }[] };
  sw: { eyebrow: string; title: string; tabs: [SwitchTab, SwitchTab] };
  steps: { title: string; items: { t: string; d: string }[] };
  /** staff names, as in HomeStage (the photos and roles live in ServicePage.astro) */
  team: { title: string; names: string[]; mock?: boolean };
  groups?: GroupId[];
  faq: { q: string; a: string }[];
  call: { title: string; lead: string };
}

export const PAGES: ServicePageData[] = [
  {
    id: 'medicina-de-familie', href: '/medicina-de-familie/',
    seoTitle: 'Medicină de familie Oradea, adulți și copii | Clinica Ecomed',
    seoDescription: 'Medic de familie în Oradea pentru adulți și copii: consultații, control periodic, prevenție, boli cronice, rețete și trimiteri. Contract cu CAS Bihor.',
    h1: ['Medicină de familie', 'în Oradea, pentru adulți și copii'],
    art: 'familie', artZoom: 1.8, artOrigin: '50% 62%', colour: '#7FB0EC', icon: 'stethoscope',
    chip: 'Contract cu CAS Bihor',
    lead: 'Medicul care vă cunoaște pe dumneavoastră și familia: consultații, prevenție, investigații în clinică și îndrumare către specialist atunci când este nevoie.',
    tags: ['Adulți și copii', 'Ecografie în clinică', 'Programare telefonică'],
    inc: {
      title: 'Ce facem pentru dumneavoastră',
      items: [
        { icon: 'stethoscope', t: 'Consultații adulți și copii', d: 'Pentru o problemă nouă, o boală cronică sau orice întrebare despre sănătatea dumneavoastră.' },   // MOCK
        { icon: 'calendar', t: 'Controale periodice', d: 'Controlul anual pentru adulți și bilanțul copiilor, ca problemele să fie găsite din timp.' },   // MOCK
        { icon: 'monitor', t: 'Ecografie generală', d: 'Investigație rapidă și neinvazivă, cu ultrasunete, făcută chiar în clinică.' },
        { icon: 'activity', t: 'EKG și Holter TA', d: 'Activitatea inimii, pe loc, și tensiunea arterială urmărită timp de 24 de ore.' },
        { icon: 'heart-pulse', t: 'Analize și teste rapide', d: 'Vă recomandăm analizele potrivite și vă explicăm rezultatele pe înțelesul dumneavoastră.' },   // MOCK
        { icon: 'check', t: 'Adeverințe și trimiteri', d: 'Rețete, bilete de trimitere, concediu medical și adeverințe pentru școală, sport sau angajare.' },
      ],
    },
    sw: {
      eyebrow: 'Înscriere', title: 'Doriți un medic de familie?',
      tabs: [
        { label: 'Înscriere nouă', icon: 'user-plus', title: 'Prima înscriere pe listă',
          lead: 'Sunați pentru o programare la consultația de înscriere și veniți cu actele de mai jos.',
          items: [{ t: 'Actul de identitate' }, { t: 'Cardul național de asigurări de sănătate' }, { t: 'Adeverința de asigurat (salariat, pensionar sau student)' }, { t: 'Cererea de înscriere' }],
          note: 'Copiii se înscriu cu certificatul de naștere și actul unui părinte.' },   // MOCK (the note)
        { label: 'Transfer', icon: 'repeat', title: 'Vă mutați la noi',
          lead: 'Aduceți aceleași acte ca la înscriere, plus dosarul medical de la medicul de familie anterior.',
          items: [{ t: 'Actul de identitate' }, { t: 'Cardul național de asigurări de sănătate' }, { t: 'Adeverința de asigurat' }, { t: 'Cererea de transfer' }, { t: 'Dosarul medical de la medicul anterior' }],
          note: 'Vă spunem la telefon tot ce trebuie, înainte să veniți.' },   // MOCK (the note)
      ],
    },
    steps: {
      title: 'Cum decurge o consultație',
      items: [
        { t: 'Programare', d: 'Sunați-ne cu cel puțin 24 de ore înainte.' },
        { t: 'Consultația', d: 'Vă ascultăm, vă examinăm și vă explicăm ce urmează.' },   // MOCK
        { t: 'Investigații', d: 'Ecografie, EKG sau analize, multe chiar în clinică.' },   // MOCK
        { t: 'Tratament și control', d: 'Rețeta, trimiterea dacă e nevoie și revenirea la control.' },   // MOCK
      ],
    },
    team: { title: 'Medicul dumneavoastră de familie', names: ['Dr. Teușdea Alina'] },
    faq: [   // MOCK (all answers)
      { q: 'Consultațiile sunt decontate de CAS?', a: 'Pentru pacienții asigurați înscriși pe lista noastră, serviciile din pachetul de bază sunt decontate de CAS Bihor. Unele investigații se plătesc separat; vă spunem dinainte.' },
      { q: 'Îi pot aduce și pe copii?', a: 'Da. Consultăm adulți și copii, iar copiii au nevoie de evaluări periodice, nu doar atunci când sunt bolnavi.' },
      { q: 'Cum mă transfer de la alt medic de familie?', a: 'Programați consultația de înscriere și veniți cu actele și dosarul medical de la medicul anterior. Restul formalităților le facem noi.' },
      { q: 'Pentru o boală cronică trebuie să vin de fiecare dată?', a: 'Pentru afecțiunile cronice urmărite la noi, unele consultații se pot face și la distanță. Întrebați-ne la telefon.' },
    ],
    call: { title: 'Doriți o programare?', lead: 'Sunați-ne cu cel puțin 24 de ore înainte. Consultațiile se fac pe bază de programare.' },
  },
  {
    id: 'kinetoterapie', href: '/kinetoterapie/',
    seoTitle: 'Kinetoterapie și recuperare medicală Oradea | Clinica Ecomed',
    seoDescription: 'Kinetoterapie și recuperare medicală în Oradea, la clinică sau la domiciliu, cu kinetoterapeut și medic specialist în medicină fizică și de reabilitare.',
    h1: ['Kinetoterapie și recuperare medicală', 'în Oradea'],
    art: 'kineto', colour: '#FFB547', icon: 'movement',
    chip: 'La clinică sau la domiciliu',
    lead: 'Program de recuperare făcut pentru dumneavoastră, după o evaluare atentă: exerciții, terapii cu aparatură și îndrumare pas cu pas.',
    tags: ['Medic de recuperare', 'Shock Wave și laser', 'Pachete la domiciliu'],
    inc: {
      title: 'Ce tratăm și cum',
      items: [
        { icon: 'check', t: 'Evaluare și plan', d: 'Medicul de recuperare vă evaluează și stabilește planul de tratament potrivit.' },   // MOCK
        { icon: 'movement', t: 'Recuperare după operații', d: 'Pas cu pas, după operații, rupturi de tendon sau de fibră musculară.' },
        { icon: 'bone', t: 'Dureri de spate și articulații', d: 'Pentru dureri de călcâi, de articulații sau de coloană, luxații și traumatisme.' },
        { icon: 'zap', t: 'Terapii cu aparatură', d: 'Terapie Shock Wave, laser, ultrasunet, electrostimulare și crioterapie.' },
        { icon: 'waves', t: 'Drenaj limfatic', d: 'Drenaj și terapie Deep Oscillation pentru picioare grele sau umflate.' },
        { icon: 'home', t: 'Kinetoterapie la domiciliu', d: 'Terapeutul vine la dumneavoastră, cu pachete de 10 sau 15 zile.' },
      ],
    },
    sw: {
      eyebrow: 'Unde facem recuperarea', title: 'La clinică sau acasă la dumneavoastră',
      tabs: [
        { label: 'La clinică', icon: 'movement', title: 'În sala de recuperare',
          lead: 'Ședințe programate, cu aparatura clinicii și cu terapeutul alături.',   // MOCK
          items: [{ t: 'Terapie Shock Wave' }, { t: 'Terapie Deep Oscillation' }, { t: 'Laser terapie și ultrasunet' }, { t: 'Electrostimulare și crioterapie' }, { t: 'Drenaj limfatic' }],
          note: 'Multe terapii au pachete cu voucher, pe ședință sau pe tot pachetul.' },
        { label: 'La domiciliu', icon: 'home', title: 'Pentru cine nu se poate deplasa',
          lead: 'Fiziokinetoterapeutul vine acasă, după planul stabilit pentru dumneavoastră.',
          items: [{ t: 'Consultația medicului de recuperare, la domiciliu', p: '349 lei' }, { t: 'Pachet VIP de 15 zile', p: '1.989 lei' }, { t: 'Pachet VIP de 10 zile', p: '1.489 lei' }],
          note: 'Consultația se plătește separat de pachet.' },
      ],
    },
    steps: {
      title: 'Cum decurge recuperarea',
      items: [   // MOCK
        { t: 'Evaluare', d: 'Medicul vă consultă și vede de unde vine durerea.' },
        { t: 'Plan', d: 'Stabilim terapiile, numărul de ședințe și ritmul.' },
        { t: 'Ședințe', d: 'La clinică sau acasă, cu terapeutul alături.' },
        { t: 'Reevaluare', d: 'Urmărim progresul și ajustăm planul până la final.' },
      ],
    },
    team: { title: 'Cine vă îngrijește', names: ['Dr. Teușdea Alina', 'Dr. Baiduca Alexandru', 'Bodogai Anca', 'Gelnic Corina Maria'] },   // Cata: Teușdea too
    groups: ['picioare', 'durere', 'recuperare', 'domiciliu'],
    faq: [   // MOCK (all answers)
      { q: 'Am nevoie de trimitere?', a: 'Nu este obligatorie pentru pachetele cu voucher. Sunați-ne, iar medicul de recuperare vă evaluează la prima vizită.' },
      { q: 'Câte ședințe sunt necesare?', a: 'Depinde de problemă. Numărul de ședințe îl stabilește medicul după evaluare; pe pachete este trecut pe voucher.' },
      { q: 'Terapiile sunt dureroase?', a: 'Majoritatea nu dor. Unele, precum Shock Wave, se simt, iar intensitatea se potrivește pentru dumneavoastră.' },
      { q: 'Veniți și acasă?', a: 'Da, pentru pacienții care nu se pot deplasa, cu pachetele de 10 sau 15 zile. Consultația medicului se plătește separat.' },
    ],
    call: { title: 'Vă doare sau vă recuperați după o operație?', lead: 'Sunați-ne și stabilim împreună prima evaluare, la clinică sau acasă.' },
  },
  {
    id: 'terapii-beauty', href: '/terapii-beauty/',
    seoTitle: 'Terapii beauty pentru corp și față Oradea | Clinica Ecomed',
    seoDescription: 'Terapii beauty în Oradea, fără ace și fără bisturiu: tratament anticelulitic, remodelare abdominală, lifting facial, cuperoză, cearcăne și terapie laser.',
    h1: ['Terapii beauty pentru corp și față', 'în Oradea'],
    art: 'beauty', artZoom: 1.25, colour: '#FF9C7E', icon: 'sparkles',
    chip: 'Fără ace și fără bisturiu',
    lead: 'Proceduri pentru corp și față, cu aparatură și mâini atente: remodelare corporală, tratamente faciale și pachete pe care le puteți face cadou.',
    tags: ['Corp și față', 'Pachete pe ședințe', 'Voucher cadou'],
    inc: {
      title: 'Ce vă putem oferi',
      items: [
        { icon: 'waves', t: 'Remodelare corporală', d: 'Pentru abdomen, fese și coapse, în pachete de mai multe ședințe.' },
        { icon: 'activity', t: 'Tratamente anticelulitice', d: 'Masaj anticelulitic și terapii cu aparatură, pe zonele care vă deranjează.' },
        { icon: 'sparkles', t: 'Tratamente faciale', d: 'Masaj facial, crioterapie și electrostimulare facială, pentru un ten odihnit.' },
        { icon: 'heart-pulse', t: 'Lifting fără bisturiu', d: 'Pentru față și decolteu, fără ace și fără bisturiu.' },
        { icon: 'zap', t: 'Cuperoză și cearcăne', d: 'Terapii pentru cuperoză, rozacee și cearcăne.' },
        { icon: 'gift', t: 'Pachete cadou', d: 'Orice pachet se poate oferi cadou, cu voucher valabil 12 luni.' },
      ],
    },
    sw: {
      eyebrow: 'Corp și față', title: 'Alegeți ce vreți să îngrijiți',
      tabs: [
        { label: 'Corp', icon: 'waves', title: 'Pachete pentru corp', lead: 'Simțiți-vă bine în pielea dumneavoastră.',
          items: [{ t: 'Anticelulitic · abdomen', p: '639 lei' }, { t: 'Abdomen + masaj', p: '739 lei' }, { t: 'Fese și coapse', p: '939 lei' }, { t: 'Remodelare abdominală', p: '489 lei' }],
          note: 'Ofertă de Crăciun: o ședință cadou, până pe 7 ianuarie 2027.' },
        { label: 'Față', icon: 'sparkles', title: 'Îngrijire pentru față', lead: 'Un ten odihnit și luminos, fără ace și fără bisturiu.',
          items: [{ t: 'Facial · regenerare', p: '149 lei / ședință' }, { t: 'Cuperoză și rozacee', p: '489 lei' }, { t: 'Lifting · față și decolteu', p: '439 lei' }, { t: 'Terapie pentru cearcăne', p: '249 lei' }],
          note: 'Ofertă de Crăciun: o ședință cadou sau 20% reducere, după pachet.' },
      ],
    },
    steps: {
      title: 'Cum decurge un pachet',
      items: [   // MOCK
        { t: 'Consultație', d: 'Vedem ce vă doriți și ce vi se potrivește.' },
        { t: 'Plan', d: 'Alegem terapia și numărul de ședințe.' },
        { t: 'Ședințe', d: 'Programate când vă convine, la clinică.' },
        { t: 'Urmărire', d: 'Discutăm cum vă simțiți și ce mai putem face.' },
      ],
    },
    team: { title: 'Cine vă îngrijește', names: ['Dr. Teușdea Alina'], mock: true },   // Cata: Teușdea for now
    groups: ['corp', 'fata', 'piele'],
    faq: [   // MOCK (all answers)
      { q: 'Sunt dureroase procedurile?', a: 'Majoritatea sunt confortabile. Vă spunem dinainte ce veți simți și ne oprim oricând ne cereți.' },
      { q: 'Câte ședințe are un pachet?', a: 'Numărul de ședințe este trecut pe fiecare voucher. Vă ajutăm să alegeți pachetul potrivit la consultație.' },
      { q: 'Există contraindicații?', a: 'Pentru unele terapii, da (de exemplu în sarcină sau la anumite afecțiuni). Vă întrebăm înainte de prima ședință.' },
      { q: 'Pot oferi un pachet cadou?', a: 'Da. Orice pachet se poate cumpăra ca voucher, valabil 12 luni, la recepție sau la telefon.' },
    ],
    call: { title: 'Vreți să începeți?', lead: 'Sunați-ne și vă recomandăm pachetul potrivit, pentru dumneavoastră sau cadou.' },
  },
];

export const pageById = (id: ServicePageData['id']) => PAGES.find((p) => p.id === id)!;

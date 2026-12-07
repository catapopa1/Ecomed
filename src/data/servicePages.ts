/**
 * The three main service pages (E3–E5, Cata 29 Nov 2026): one template (ServicePage.astro), one entry per page.
 * Same sections on all three: hero → ce includem (ring gallery; each card opens its detail in place) → a two-way
 * switch → cum decurge (the line graph) → de ce noi (only Medicină de familie, `why`) → echipa → vouchere (not on
 * Medicină de familie) → call. The FAQ moved to /intrebari-frecvente/ (6 Dec 2026); the call scene links to it.
 *
 * Sources: FACTS_Ecomed.md (§2 hours, §3 staff, §4 vouchers and prices, §6 investigations, §7 family medicine),
 * the legacy /inscrieri/ page (steps + documents), the voucher backs (device and therapy names), and the owner's
 * answers of 5 Dec 2026 (_client/raspunsuri-proprietar-2026-12-05.txt; heroes from SEO.md §4, each card's `more`
 * adapted from the owner's longer texts, line numbers beside each card).
 * MOCK COPY: every line marked `// MOCK` is realistic invented wording, to be checked by the owner before launch.
 * Prices are FACTS §4 normal prices (src/data/vouchers.ts).
 */
import type { IconName } from '../components/ui/Icon.astro';
import type { GroupId } from './vouchers';

export interface SwitchTab {
  label: string; icon: IconName; title: string; lead: string;
  items: { t: string; p?: string }[];
  note?: string;
}
/** a card's detail, opened in place by its „Detalii” button: intro ≤ 45 words, list ≤ 8 items of ≤ 4 words.
 *  A list item written „Nume: rost” shows the name in bold (Terapii cu aparatură). */
export interface IncMore {
  title: string;
  intro: string;
  list?: string[];
  links?: { label: string; href: string }[];
}
export interface IncItem { icon: IconName; t: string; d: string; more: IncMore }
export interface ServicePageData {
  id: 'medicina-de-familie' | 'kinetoterapie' | 'terapii-beauty';
  href: string;
  /** <title> and meta (SEO.md §4) */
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
  /** at most 6 cards (Cata, 6 Dec 2026) */
  inc: { title: string; items: IncItem[] };
  sw: { eyebrow: string; title: string; tabs: [SwitchTab, SwitchTab] };
  steps: { title: string; items: { t: string; d: string }[] };
  /** „De ce ne aleg pacienții” (WhyUs) as a scene after „Pas cu pas”; only Medicină de familie */
  why?: true;
  /** staff names, as in HomeStage (the photos and roles live in ServicePage.astro) */
  team: { title: string; names: string[]; mock?: boolean };
  groups?: GroupId[];
  call: { title: string; lead: string };
}

export const PAGES: ServicePageData[] = [
  {
    id: 'medicina-de-familie', href: '/medicina-de-familie/',
    seoTitle: 'Medicină de familie Oradea, adulți și copii | Clinica Ecomed',
    seoDescription: 'Medicină de familie în Oradea: consultații pentru adulți și copii, prevenție, boli cronice, EKG, Holter TA și ecografie în clinică. Contract cu CAS Bihor.',
    h1: ['Medicină de familie', 'în Oradea, pentru adulți și copii'],
    art: 'familie', artZoom: 1.8, artOrigin: '50% 62%', colour: '#7FB0EC', icon: 'stethoscope',
    chip: 'Contract cu CAS Bihor',
    lead: 'Consultații pentru adulți și copii, prevenție și monitorizarea bolilor cronice, cu EKG, Holter TA și ecografie chiar în clinică. Contract cu CAS Bihor.',
    tags: ['Adulți și copii', 'Ecografie în clinică', 'Programare telefonică'],
    inc: {
      title: 'Ce facem pentru dumneavoastră',
      items: [
        // owner 33–34 + bilanț pediatric 76–79
        { icon: 'stethoscope', t: 'Consultații adulți și copii', d: 'Pentru o problemă nouă, o boală cronică sau orice întrebare despre sănătatea dumneavoastră.',
          more: { title: 'Consultații pentru toate vârstele',
            intro: 'Consultăm toate vârstele, de la nou-născuți și copii până la adulți și vârstnici. Evaluăm simptomele acute, urmărim afecțiunile cronice și vă dăm recomandări potrivite. La copii urmărim dezvoltarea prin bilanțuri adaptate vârstei și îi sfătuim pe părinți.',
            list: ['Nou-născuți și copii', 'Adulți și vârstnici', 'Simptome acute', 'Afecțiuni cronice', 'Bilanț pediatric', 'Sfaturi pentru părinți'] } },
        // owner 36–38 + 81–84 + stil de viață 71–74
        { icon: 'shield', t: 'Prevenție și controale periodice', d: 'Controlul anual pentru adulți și bilanțul copiilor, ca problemele să fie găsite din timp.',
          more: { title: 'Medicină preventivă și screening',
            intro: 'Prevenția vă ajută să evitați complicațiile. Recomandăm controale periodice pentru toate vârstele, ca factorii de risc cardiovascular, metabolic și oncologic să fie descoperiți din timp. Primiți și sfaturi despre alimentație, mișcare și greutate.',
            list: ['Control anual', 'Risc cardiovascular', 'Risc metabolic', 'Screening oncologic', 'Alimentație și mișcare', 'Controlul greutății'] } },
        // owner 86–96
        { icon: 'heart-pulse', t: 'Boli cronice, urmărite în timp', d: 'Vă vedem periodic, de la o consultație la alta, ca boala să rămână sub control.',
          more: { title: 'Monitorizarea afecțiunilor cronice',
            intro: 'Urmărim periodic pacienții cu boli cronice, nu doar atunci când apare o problemă. Scopul nostru este un control cât mai bun al bolii și prevenirea complicațiilor.',
            list: ['Hipertensiune arterială', 'Diabet zaharat', 'Dislipidemie', 'Afecțiuni cardiovasculare', 'Afecțiuni respiratorii cronice', 'Boli endocrine'] } },
        // owner: ecografie 40–42, EKG 47–50, Holter TA 52–55, osteodensitometrie (the 4 extra-service pages)
        { icon: 'scan', t: 'Investigații în clinică', d: 'Ecografie, EKG, Holter TA și osteodensitometrie, făcute chiar aici, la noi.',
          more: { title: 'Investigații fără drumuri în altă parte',
            intro: 'Ecografia evaluează organele interne fără durere și fără radiații. EKG-ul arată activitatea electrică a inimii, iar Holterul TA înregistrează tensiunea arterială timp de 24 de ore. Osteodensitometria măsoară densitatea oaselor.',
            links: [{ label: 'Ecografie', href: '/ecografie/' }, { label: 'EKG', href: '/ekg/' }, { label: 'Holter TA', href: '/holter-ta/' }, { label: 'Osteodensitometrie', href: '/osteodensitometrie/' }] } },
        // owner 57–59
        { icon: 'flask', t: 'Analize și teste rapide', d: 'Vă recomandăm analizele potrivite și vă explicăm rezultatele pe înțelesul dumneavoastră.',
          more: { title: 'Interpretarea analizelor medicale',
            intro: 'Vă recomandăm investigațiile de care aveți nevoie și vă explicăm rezultatele într-un limbaj clar și accesibil, ca să înțelegeți corect starea dumneavoastră de sănătate și ce urmează.',
            list: ['Analizele potrivite', 'Rezultate explicate clar', 'Ce urmează'],
            links: [{ label: 'Întrebări despre analize', href: '/intrebari-frecvente/#intrebarea-7' }] } },   // Q7: „Ce analize sunt recomandate anual?”
        // owner 61–69
        { icon: 'file', t: 'Rețete, trimiteri și adeverințe', d: 'Bilete de trimitere, concediu medical și adeverințe pentru școală, sport sau angajare.',
          more: { title: 'Documente medicale și acte administrative',
            intro: 'Eliberăm documentele medicale de care aveți nevoie pentru tratament, pentru școală și sport sau pentru locul de muncă.',
            list: ['Rețete compensate și gratuite', 'Bilete de trimitere', 'Concedii medicale', 'Adeverințe medicale', 'Avize școală și sport', 'Acte pentru angajare'] } },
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
    why: true,
    team: { title: 'Medicul dumneavoastră de familie', names: ['Dr. Teușdea Alina'] },
    call: { title: 'Doriți o programare?', lead: 'Sunați-ne cu cel puțin 24 de ore înainte. Consultațiile se fac pe bază de programare.' },
  },
  {
    id: 'kinetoterapie', href: '/kinetoterapie/',
    seoTitle: 'Recuperare medicală și kinetoterapie Oradea | Clinica Ecomed',
    seoDescription: 'Recuperare medicală și kinetoterapie în Oradea, la clinică sau acasă: evaluare, exerciții și terapii cu aparatură, cu medic specialist și kinetoterapeut.',
    h1: ['Recuperare medicală și kinetoterapie', 'în Oradea'],
    art: 'kineto', colour: '#FFB547', icon: 'movement',
    chip: 'La clinică sau la domiciliu',
    lead: 'Recăpătați mobilitatea, reduceți durerea și reveniți la activitățile zilnice, cu un program de recuperare făcut pentru dumneavoastră.',
    tags: ['Medic de recuperare', 'Shock Wave și laser', 'Pachete la domiciliu'],
    inc: {
      title: 'Ce tratăm și cum',
      items: [
        // owner 172–175
        { icon: 'clipboard', t: 'Evaluare și plan', d: 'Medicul de recuperare vă evaluează și stabilește planul de tratament potrivit.',
          more: { title: 'Evaluare și plan individual de recuperare',
            intro: 'Fiecare pacient este evaluat complet de medicul specialist în medicină fizică și de reabilitare. După diagnostic, simptome și obiectivele dumneavoastră, stabilim un plan care poate include kinetoterapie, fizioterapie și terapii complementare.',
            list: ['Evaluare medicală completă', 'Obiective clare', 'Kinetoterapie', 'Fizioterapie', 'Terapii complementare'] } },
        // owner 203–211 + recuperare sportivă (195)
        { icon: 'movement', t: 'Recuperare după operații și accidentări', d: 'Pas cu pas, după operații, rupturi de tendon sau de fibră musculară.',
          more: { title: 'Recuperare după intervenții chirurgicale',
            intro: 'Recuperarea este o etapă esențială după o operație ortopedică sau o accidentare. Programul urmărește reducerea durerii, creșterea mobilității și revenirea cât mai rapidă la activitățile zilnice, iar pentru sportivi, la antrenament.',
            list: ['Artroscopii', 'Proteze de genunchi', 'Proteze de șold', 'Reconstrucții ligamentare', 'Intervenții la coloană', 'Fracturi', 'Recuperare sportivă'] } },
        // owner 213–220 + the afecțiuni list 184–200
        { icon: 'bone', t: 'Dureri de spate și articulații', d: 'Pentru dureri de călcâi, de articulații sau de coloană, luxații și traumatisme.',
          more: { title: 'Tratamentul durerilor de coloană și articulații',
            intro: 'Durerile de spate sunt una dintre cele mai frecvente cauze care limitează activitatea zilnică. Prin evaluare și exerciții potrivite pentru dumneavoastră, urmărim reducerea durerii și prevenirea recidivelor.',
            list: ['Dureri lombare și cervicale', 'Hernie de disc', 'Sciatică', 'Gonartroză și coxartroză', 'Tendinite', 'Dureri de umăr', 'Fasceită plantară', 'Entorse și luxații'] } },
        // owner 226–248, one line each
        { icon: 'zap', t: 'Terapii cu aparatură', d: 'Terapie Shock Wave, laser, ultrasunet, electrostimulare și crioterapie.',
          more: { title: 'Aparatura care vă ajută să vă recuperați',
            intro: 'Terapiile cu aparatură completează exercițiile: ajută la reducerea durerii și a inflamației și susțin recuperarea țesuturilor. Medicul alege terapia potrivită după evaluare.',
            list: ['Shock Wave: dureri cronice', 'Laser: inflamație și durere', 'Ultrasunete: inflamație locală', 'Electrostimulare: tonus muscular', 'Crioterapie: durere și inflamație'],
            links: [{ label: 'Terapie cu laser', href: '/terapie-laser/' }] } },
        // owner 250–255
        { icon: 'waves', t: 'Drenaj limfatic și Deep Oscillation', d: 'Pentru picioare grele sau umflate și pentru recuperarea după operații.',
          more: { title: 'Drenaj limfatic și terapie Deep Oscillation',
            intro: 'Ajută la reducerea edemelor și susține circulația limfatică. Este recomandat în recuperarea după operații, în limfedem și atunci când simțiți picioarele grele.',
            list: ['Mai puțină umflătură', 'Circulație stimulată', 'Confort crescut'] } },
        // owner 257–272
        { icon: 'home', t: 'Kinetoterapie la domiciliu', d: 'Terapeutul vine la dumneavoastră, cu pachete de 10 sau 15 zile.',
          more: { title: 'Recuperare acasă la dumneavoastră',
            intro: 'Pentru pacienții care nu se pot deplasa la clinică, fiziokinetoterapeutul vine acasă, după un plan făcut pentru dumneavoastră. Urmărim reducerea durerii, mai multă mobilitate, forță și echilibru și revenirea la activitățile zilnice.',
            list: ['Persoane vârstnice', 'Recuperare după AVC', 'Recuperare postoperatorie', 'Mobilitate redusă'],
            links: [{ label: 'Kinetoterapie la domiciliu', href: '/kinetoterapie-la-domiciliu/' }] } },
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
    call: { title: 'Vă doare sau vă recuperați după o operație?', lead: 'Sunați-ne și stabilim împreună prima evaluare, la clinică sau acasă.' },
  },
  {
    id: 'terapii-beauty', href: '/terapii-beauty/',
    seoTitle: 'Terapii beauty, remodelare corporală Oradea | Clinica Ecomed',
    seoDescription: 'Terapii beauty în Oradea, fără ace și fără bisturiu: remodelare corporală, tratament anticelulitic, rejuvenare facială, lifting, cuperoză și cearcăne.',
    h1: ['Terapii beauty și remodelare corporală', 'în Oradea'],
    art: 'beauty', artZoom: 1.25, colour: '#FF9C7E', icon: 'sparkles',
    chip: 'Fără ace și fără bisturiu',
    lead: 'Proceduri non-invazive pentru remodelare corporală, rejuvenare facială și o piele mai sănătoasă, cu aparatură profesională și un plan făcut pentru dumneavoastră.',
    tags: ['Corp și față', 'Pachete pe ședințe', 'Voucher cadou'],
    inc: {
      title: 'Ce vă putem oferi',
      items: [
        // owner 341–354
        { icon: 'layers', t: 'Remodelare corporală', d: 'Pentru abdomen, fese și coapse, în pachete de mai multe ședințe.',
          more: { title: 'Remodelare corporală personalizată',
            intro: 'Programele de remodelare urmăresc conturarea siluetei, o piele mai fermă și mai uniformă și stimularea circulației. După o evaluare inițială, stabilim protocolul potrivit obiectivelor dumneavoastră. Zonele pe care lucrăm:',
            list: ['Abdomen', 'Talie', 'Șolduri', 'Coapse', 'Brațe', 'Fese'] } },
        // owner 357–367 + drenaj estetic 369–376
        { icon: 'activity', t: 'Tratamente anticelulitice', d: 'Masaj anticelulitic și terapii cu aparatură, pe zonele care vă deranjează.',
          more: { title: 'Tratamente anticelulitice și drenaj limfatic',
            intro: 'Celulita poate apărea la orice vârstă și la orice greutate. Terapiile urmăresc un aspect mai uniform al pielii și o circulație locală mai bună, iar drenajul limfatic estetic ajută la reducerea retenției de apă.',
            list: ['Celulită incipientă', 'Celulită fibroasă', 'Retenție de apă', 'Circulație deficitară', 'Picioare grele'] } },
        // owner 377–394
        { icon: 'sparkles', t: 'Tratamente faciale și rejuvenare', d: 'Masaj facial, crioterapie și electrostimulare facială, pentru un ten odihnit.',
          more: { title: 'Revitalizarea tenului și rejuvenare facială',
            intro: 'Protocolul se alege după tipul de ten și după ce vă doriți. Tratamentele urmăresc hidratarea și tonifierea pielii, un ten mai luminos și susținerea proceselor naturale de regenerare.',
            list: ['Ten obosit', 'Piele lipsită de fermitate', 'Deshidratare', 'Textură neuniformă', 'Întreținere periodică'] } },
        // owner 397–408
        { icon: 'smile', t: 'Lifting fără bisturiu', d: 'Pentru față, gât și decolteu, fără ace și fără bisturiu.',
          more: { title: 'Lifting facial non-chirurgical',
            intro: 'O soluție non-invazivă pentru cei care își doresc o piele mai fermă, fără intervenții chirurgicale și fără perioade lungi de recuperare. Urmărim tonifierea feței și un contur mai bine definit.',
            list: ['Față', 'Gât', 'Decolteu'] } },
        // owner 410–424
        { icon: 'eye', t: 'Cuperoză și cearcăne', d: 'Terapii pentru cuperoză, rozacee și cearcăne.',
          more: { title: 'Îngrijire pentru pielea sensibilă și privire',
            intro: 'Pentru pielea sensibilă, cu roșeață sau vase capilare vizibile, terapiile urmăresc un ten mai uniform și mai mult confort. Pentru cearcăne, procedurile revitalizează zona din jurul ochilor și urmăresc să estompeze aspectul obosit al privirii.',
            list: ['Cuperoză', 'Rozacee', 'Roșeață', 'Cearcăne pigmentare', 'Semne de oboseală'] } },
        // owner 427–430
        { icon: 'gift', t: 'Pachete cadou', d: 'Orice pachet se poate oferi cadou, cu voucher valabil 12 luni.',
          more: { title: 'Pachete personalizate și vouchere cadou',
            intro: 'Toate terapiile se pot cumpăra individual sau în pachete. Un voucher cadou este o idee potrivită pentru aniversări, sărbători sau orice altă ocazie și este valabil 12 luni.',
            links: [{ label: 'Toate voucherele', href: '/vouchere/' }, { label: 'Pachete pentru corp', href: '/vouchere/pachete-corp/' }, { label: 'Îngrijire pentru față', href: '/vouchere/ingrijire-fata/' }, { label: 'Piele, plăgi și cicatrici', href: '/vouchere/piele-plagi-cicatrici/' }] } },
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
    call: { title: 'Vreți să începeți?', lead: 'Sunați-ne și vă recomandăm pachetul potrivit, pentru dumneavoastră sau cadou.' },
  },
];

export const pageById = (id: ServicePageData['id']) => PAGES.find((p) => p.id === id)!;

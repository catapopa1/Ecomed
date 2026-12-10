/**
 * /intrebari-frecvente/: the 40 questions (PLAN_raspunsuri.md, Agent A; SEO.md §4 20b), in 4 categories:
 * 01–14 Medicină de familie · 15–22 Kinetoterapie · 23–30 Terapii beauty · 31–40 Servicii suplimentare.
 *
 * `src: 'owner'`: the owner marked the answer „CORECT” (answers of 5 Dec 2026, lines 139–146 and 450–457) or wrote
 * it himself (Q23, line 447). Everything else is `src: 'mock'`: written by us, either rewritten from the owner's
 * texts (the line numbers are in the comments) or general and cautious; the owner confirms them before launch.
 * Lines marked „MOCK (owner to confirm)” hold a fact we don't have yet (a duration, a policy).
 *
 * Answers: 1–4 short lines, formal „dumneavoastră”. A line may hold inline links as [text](href); the page turns them
 * into links and the FAQPage schema keeps only the text (faqText). Phone, hours and prices come from site.ts and
 * vouchers.ts, never retyped.
 */
import type { IconName } from '../components/ui/Icon.astro';
import { site } from './site';
import { VOUCHERS, lei } from './vouchers';

export type FaqCat = 'medicina-de-familie' | 'kinetoterapie' | 'terapii-beauty' | 'servicii-suplimentare';

export interface FaqItem {
  n: number;
  cat: FaqCat;
  q: string;
  a: string[];
  /** the page that answers it more fully */
  link?: { label: string; href: string };
  src: 'owner' | 'mock';
}

export interface FaqCategory {
  id: FaqCat;
  name: string;
  /** the phone pill bar */
  short: string;
  colour: string;
  icon: IconName;
  /** its service page (the category header links there) */
  href: string;
  hrefLabel: string;
  /** chips per row in the index panel: every category fills exactly two rows (14 · 8 · 8 · 10) */
  cols: number;
}

export const FAQ_CATS: FaqCategory[] = [
  { id: 'medicina-de-familie', name: 'Medicină de familie', short: 'Medicină de familie', colour: '#7FB0EC', icon: 'stethoscope', href: '/medicina-de-familie/', hrefLabel: 'Medicină de familie', cols: 7 },
  { id: 'kinetoterapie', name: 'Kinetoterapie', short: 'Kinetoterapie', colour: '#FFB547', icon: 'movement', href: '/kinetoterapie/', hrefLabel: 'Kinetoterapie și recuperare medicală', cols: 4 },
  { id: 'terapii-beauty', name: 'Terapii beauty', short: 'Terapii beauty', colour: '#FF9C7E', icon: 'sparkles', href: '/terapii-beauty/', hrefLabel: 'Terapii beauty', cols: 4 },
  { id: 'servicii-suplimentare', name: 'Servicii suplimentare', short: 'Suplimentare', colour: '#A9CBEE', icon: 'layers', href: '/servicii/', hrefLabel: 'Toate serviciile', cols: 5 },
];

/* facts rendered from data */
const hours = site.hours.map((h) => `${h.days}: ${h.time}`).join(' · ');
const vip = (days: number) => VOUCHERS.find((v) => v.group === 'domiciliu' && v.services?.[0]?.days === days)!;
const vip10 = vip(10), vip15 = vip(15);
const homeConsult = vip15.note?.match(/(\d[\d.]*) lei/)?.[1];   // "Consult la domiciliu cu medicul specialist …: 349 lei, se achită separat"

const MF = { label: 'Medicină de familie', href: '/medicina-de-familie/' };
const KT = { label: 'Kinetoterapie și recuperare medicală', href: '/kinetoterapie/' };
const TB = { label: 'Terapii beauty', href: '/terapii-beauty/' };

export const FAQ: FaqItem[] = [
  // ── 01–14 · Medicină de familie ────────────────────────────────────────────
  { n: 1, cat: 'medicina-de-familie', src: 'owner', link: MF,
    q: 'Consultațiile sunt decontate de CAS?',
    a: ['Pentru pacienții asigurați înscriși pe lista noastră, serviciile din pachetul de bază sunt decontate de CAS Bihor.', 'Unele investigații se plătesc separat; vă spunem dinainte.'] },
  { n: 2, cat: 'medicina-de-familie', src: 'owner', link: MF,
    q: 'Îi pot aduce și pe copii?',
    a: ['Da. Consultăm adulți și copii, iar copiii au nevoie de evaluări periodice, nu doar atunci când sunt bolnavi.'] },
  { n: 3, cat: 'medicina-de-familie', src: 'owner', link: MF,
    q: 'Cum mă transfer de la alt medic de familie?',
    a: ['Programați consultația de înscriere și veniți cu actele și dosarul medical de la medicul anterior.', 'Restul formalităților le facem noi.'] },
  { n: 4, cat: 'medicina-de-familie', src: 'owner',
    q: 'Pentru o boală cronică trebuie să vin de fiecare dată?',
    a: ['Pentru afecțiunile cronice urmărite la noi, unele consultații se pot face și la distanță.', 'Întrebați-ne la telefon.'] },
  // the documents from the Înscriere tab of the service page; the line about children is MOCK there too
  { n: 5, cat: 'medicina-de-familie', src: 'mock', link: MF,
    q: 'Ce acte sunt necesare pentru înscriere?',
    a: ['Actul de identitate, cardul național de asigurări de sănătate, adeverința de asigurat (salariat, pensionar sau student) și cererea de înscriere.', 'Copiii se înscriu cu certificatul de naștere și actul unui părinte.', 'La transfer aduceți și dosarul medical de la medicul anterior.'] },
  // MOCK (owner to confirm): paid consultation for patients who are not on the list
  { n: 6, cat: 'medicina-de-familie', src: 'mock', link: { label: 'Contact și programări', href: '/contact/' },
    q: 'Pot veni la consultație dacă nu sunt înscris pe listă?',
    a: ['Da, pe bază de programare. Dacă nu sunteți înscris pe lista noastră, consultația nu este decontată de CAS; costul vi-l spunem la telefon.', 'Dacă doriți să rămâneți la noi, vă ajutăm și cu înscrierea.'] },
  // general; the owner's line 490 („Peste 40 de ani? …”)
  { n: 7, cat: 'medicina-de-familie', src: 'mock', link: MF,
    q: 'Ce analize sunt recomandate anual?',
    a: ['Depinde de vârstă, de istoricul familiei și de afecțiunile pe care le aveți.', 'După 40 de ani, este momentul potrivit pentru verificarea tensiunii, a glicemiei și a colesterolului.', 'Medicul vă recomandă analizele potrivite și vă explică rezultatele. Pentru un diagnostic corect, consultați medicul.'] },
  // MOCK (owner to confirm): the duration
  { n: 8, cat: 'medicina-de-familie', src: 'mock',
    q: 'Cât durează o consultație?',
    a: ['O consultație obișnuită durează în jur de 20 de minute. Consultația de înscriere sau una cu investigații poate dura mai mult.', 'Vă programăm astfel încât să rămână timp și pentru întrebările dumneavoastră.'] },
  // the owner's line 64 (rețete compensate și gratuite)
  { n: 9, cat: 'medicina-de-familie', src: 'mock', link: MF,
    q: 'Pot primi rețetă compensată?',
    a: ['Da. Eliberăm rețete compensate și gratuite pentru pacienții înscriși la noi, în condițiile stabilite de CAS.', 'Pentru o boală cronică, medicul vă spune când reveniți pentru rețeta următoare.'] },
  // the owner's lines 81–84 and 488, rewritten
  { n: 10, cat: 'medicina-de-familie', src: 'mock', link: MF,
    q: 'Când sunt necesare controalele preventive?',
    a: ['Nu așteptați să vă doară ca să veniți la control.', 'Un control periodic, chiar fără simptome, ajută la depistarea din timp a factorilor de risc cardiovascular, metabolic și oncologic.', 'Pentru adulți recomandăm un control o dată pe an; copiii au bilanțuri periodice, potrivite vârstei.'] },
  // MOCK (owner to confirm): both on the same day
  { n: 11, cat: 'medicina-de-familie', src: 'mock', link: { label: 'Holter TA', href: '/holter-ta/' },
    q: 'Pot face EKG și Holter TA în aceeași zi?',
    a: ['De regulă, da. EKG-ul se face în câteva minute, apoi vi se montează aparatul Holter, pe care îl purtați 24 de ore.', 'Spuneți-ne la programare că doriți ambele investigații.'] },
  // the owner's list (section 4) and line 65 (bilete de trimitere)
  { n: 12, cat: 'medicina-de-familie', src: 'mock',
    q: 'Ce investigații se fac în clinică?',
    a: ['În clinică facem [ecografie generală](/ecografie/), [EKG](/ekg/), [Holter TA](/holter-ta/), [osteodensitometrie](/osteodensitometrie/) și analize rapide point-of-care, cu rezultatul pe loc.', 'Pentru alte investigații sau analize vă dăm bilet de trimitere.'] },
  // the owner's lines 63–69
  { n: 13, cat: 'medicina-de-familie', src: 'mock', link: MF,
    q: 'Eliberați adeverințe pentru școală, sport sau angajare?',
    a: ['Da. Eliberăm adeverințe medicale, avize pentru școală și sport și documentele necesare angajării.', 'Tot la noi primiți rețete, bilete de trimitere și concedii medicale.'] },
  // phone and hours from site.ts (the owner confirmed both, section 6)
  { n: 14, cat: 'medicina-de-familie', src: 'mock', link: { label: 'Contact și programări', href: '/contact/' },
    q: 'Cum fac o programare?',
    a: [`Sunați-ne la [${site.phone}](${site.phoneHref}), cu cel puțin 24 de ore înainte, sau lăsați-ne datele pe [pagina de contact](/contact/) și vă sunăm noi.`, `Program: ${hours}.`, `${site.hoursNote}.`] },

  // ── 15–22 · Kinetoterapie ──────────────────────────────────────────────────
  // Cata's point (PLAN Q15): pills fast but short term; kinetoterapie on the cause, results in weeks that hold
  { n: 15, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Kinetoterapie sau antiinflamatoare: ce este mai bine pentru durere?',
    a: ['Antiinflamatoarele calmează repede durerea, dar pe termen scurt. Luate mult timp sau în doze mari, pot irita stomacul și pot avea și alte efecte adverse.', 'Kinetoterapia lucrează asupra cauzei durerii: rezultatele apar, de obicei, în câteva săptămâni și se mențin pe termen mediu și lung.', 'Cele două se pot combina, atunci când medicul vă recomandă acest lucru.', 'Nu începeți și nu opriți un tratament fără să vorbiți cu medicul. Pentru un diagnostic corect, consultați medicul.'] },
  { n: 16, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Am nevoie de trimitere?',
    a: ['Pentru pachetele cu voucher, trimiterea nu este obligatorie.', 'Sunați-ne, iar medicul de recuperare vă evaluează la prima vizită.'] },
  { n: 17, cat: 'kinetoterapie', src: 'mock', link: { label: 'Vouchere cadou', href: '/vouchere/' },
    q: 'Câte ședințe sunt necesare?',
    a: ['Depinde de problemă. Numărul de ședințe îl stabilește medicul după evaluare.', 'La pachete, numărul de ședințe este trecut pe voucher.'] },
  { n: 18, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Kinetoterapia și terapiile cu aparatură sunt dureroase?',
    a: ['Exercițiile pot da o senzație de efort sau de întindere, dar nu ar trebui să doară tare: se potrivesc cu cât puteți face în ziua respectivă.', 'Majoritatea terapiilor cu aparatură nu dor. Unele, precum Shock Wave, se simt, iar intensitatea se potrivește pentru dumneavoastră.', 'Spuneți-i terapeutului oricând ceva vă incomodează.'] },
  // the owner's lines 203–211
  { n: 19, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Pot face recuperare după o operație?',
    a: ['Da. Recuperarea este o etapă importantă după o operație ortopedică sau după un traumatism.', 'Lucrăm, de exemplu, după artroscopii, proteze de genunchi sau de șold, reconstrucții ligamentare, intervenții la coloană și fracturi.', 'Programul urmărește reducerea durerii, creșterea mobilității și revenirea la activitățile zilnice. Momentul în care începeți îl stabilește medicul.'] },
  // the owner's lines 213–220
  { n: 20, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Pot face recuperare dacă am hernie de disc?',
    a: ['De cele mai multe ori, da. După evaluare, medicul de recuperare stabilește exercițiile și terapiile potrivite pentru dumneavoastră.', 'Programul urmărește reducerea durerii și prevenirea recidivelor.', 'Dacă durerea se agravează sau apar amorțeli ori slăbiciune într-un picior, anunțați imediat medicul. Pentru un diagnostic corect, consultați medicul.'] },
  // MOCK, general
  { n: 21, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Pot combina kinetoterapia cu fizioterapia?',
    a: ['Da, de multe ori se completează: fizioterapia (laser, ultrasunet, electrostimulare) ajută la calmarea durerii, iar kinetoterapia redă mobilitatea și forța.', 'Combinația potrivită o stabilește medicul de recuperare, după evaluare.'] },
  // MOCK, general, no promises
  { n: 22, cat: 'kinetoterapie', src: 'mock', link: KT,
    q: 'Când apar primele rezultate?',
    a: ['Diferă de la o persoană la alta și de la o problemă la alta.', 'Unii pacienți simt o ameliorare după primele ședințe; pentru alții este nevoie de mai mult timp și de exercițiile făcute și acasă.', 'Medicul reevaluează progresul și ajustează planul pe parcurs.'] },

  // ── 23–30 · Terapii beauty ─────────────────────────────────────────────────
  // the owner's answer (line 447); the second line is his own text (line 342)
  { n: 23, cat: 'terapii-beauty', src: 'owner', link: TB,
    q: 'Cine se ocupă de terapiile beauty?',
    a: ['Dr. Teușdea Alina, medic primar Medicină de familie.', 'Planul îl stabilim după o evaluare inițială, în funcție de obiectivele dumneavoastră.'] },
  { n: 24, cat: 'terapii-beauty', src: 'owner', link: TB,
    q: 'Sunt dureroase procedurile?',
    a: ['Majoritatea sunt confortabile.', 'Vă spunem dinainte ce veți simți și ne oprim oricând ne cereți.'] },
  { n: 25, cat: 'terapii-beauty', src: 'owner', link: { label: 'Vouchere cadou', href: '/vouchere/' },
    q: 'Câte ședințe are un pachet?',
    a: ['Numărul de ședințe este trecut pe fiecare voucher.', 'Vă ajutăm să alegeți pachetul potrivit la consultație.'] },
  { n: 26, cat: 'terapii-beauty', src: 'owner', link: TB,
    q: 'Există contraindicații?',
    a: ['Pentru unele terapii, da (de exemplu în sarcină sau la anumite afecțiuni).', 'Vă întrebăm înainte de prima ședință.'] },
  { n: 27, cat: 'terapii-beauty', src: 'owner', link: { label: 'Vouchere cadou', href: '/vouchere/' },
    q: 'Pot oferi un pachet cadou?',
    a: ['Da. Orice pachet se poate cumpăra ca voucher, valabil 12 luni, la recepție sau la telefon.'] },
  // the owner's lines 343–349
  { n: 28, cat: 'terapii-beauty', src: 'mock', link: { label: 'Pachete pentru corp', href: '/vouchere/pachete-corp/' },
    q: 'Ce zone se pot trata la remodelarea corporală?',
    a: ['Abdomenul, talia, șoldurile, coapsele, brațele și fesele.', 'Protocolul îl stabilim după evaluarea inițială, în funcție de obiectivele dumneavoastră.'] },
  // MOCK, no promises
  { n: 29, cat: 'terapii-beauty', src: 'mock', link: TB,
    q: 'Când se văd rezultatele?',
    a: ['Diferă de la o persoană la alta și depinde de terapie, de zona tratată și de stilul de viață.', 'Procedurile se fac, de obicei, în serii de mai multe ședințe, iar schimbările apar treptat, pe parcursul pachetului.', 'La evaluare vă spunem, realist, la ce vă puteți aștepta.'] },
  // MOCK
  { n: 30, cat: 'terapii-beauty', src: 'mock', link: TB,
    q: 'Pot combina tratamentele pentru corp și pentru față?',
    a: ['Da, de multe ori. Le planificăm astfel încât ședințele să se potrivească între ele și cu programul dumneavoastră.', 'Combinația potrivită o stabilim la evaluare.'] },

  // ── 31–40 · Servicii suplimentare ──────────────────────────────────────────
  // MOCK (owner to confirm): the preparation (à jeun for the abdomen); which ecografii exactly is not confirmed
  { n: 31, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Ecografie', href: '/ecografie/' },
    q: 'Cum mă pregătesc pentru ecografie?',
    a: ['Pentru o ecografie abdominală se vine, de regulă, à jeun: fără să mâncați cu câteva ore înainte.', 'Ce pregătire vă trebuie pentru investigația recomandată vă spunem la programare.'] },
  // the owner's line 42
  { n: 32, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Ecografie', href: '/ecografie/' },
    q: 'Ecografia doare? Are radiații?',
    a: ['Nu. Ecografia este o investigație cu ultrasunete, neinvazivă și nedureroasă, fără expunere la radiații.', 'Simțiți doar gelul și sonda pe piele.'] },
  // the owner's line 50
  { n: 33, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'EKG', href: '/ekg/' },
    q: 'Când este util un EKG?',
    a: ['EKG-ul înregistrează în câteva minute activitatea electrică a inimii.', 'Este util la controlul periodic, pentru depistarea tulburărilor de ritm și pentru urmărirea afecțiunilor cardiovasculare, de exemplu când aveți palpitații sau amețeli.', 'O durere în piept puternică sau apărută brusc este o urgență: sunați la 112.'] },
  // the owner's line 55
  { n: 34, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Holter TA', href: '/holter-ta/' },
    q: 'Cum decurge monitorizarea Holter TA?',
    a: ['Vi se montează un tensiometru mic, cu manșetă pe braț, care vă măsoară singur tensiunea la intervale regulate, timp de 24 de ore.', 'Vă continuați ziua obișnuită, apoi aduceți aparatul înapoi. Medicul interpretează înregistrarea și vă explică rezultatul.'] },
  // MOCK, general
  { n: 35, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Holter TA', href: '/holter-ta/' },
    q: 'Pot face duș cât port Holterul?',
    a: ['Nu. Aparatul nu trebuie udat, așa că faceți duș înainte de montare și după ce îl predați.', 'În timpul unei măsurători, țineți brațul nemișcat, lângă corp.'] },
  // MOCK, general
  { n: 36, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Osteodensitometrie', href: '/osteodensitometrie/' },
    q: 'Când este recomandată osteodensitometria?',
    a: ['Pentru depistarea din timp a osteoporozei, mai ales la femei după menopauză și la persoanele de peste 50 de ani.', 'Este utilă și după o fractură produsă la un efort mic, la un tratament îndelungat cu corticoizi sau când în familie există cazuri de osteoporoză.', 'Medicul vă spune dacă este cazul. Pentru un diagnostic corect, consultați medicul.'] },
  // the current kinetoterapie answer; prices from vouchers.ts
  { n: 37, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Kinetoterapie la domiciliu', href: '/kinetoterapie-la-domiciliu/' },
    q: 'Veniți și acasă pentru kinetoterapie?',
    a: ['Da, pentru pacienții care nu se pot deplasa, cu pachetele de 10 sau 15 zile.', `Pachetul de 10 zile costă ${lei(vip10.price!)}, cel de 15 zile ${lei(vip15.price!)}.`, homeConsult ? `Consultația medicului de recuperare la domiciliu (${homeConsult} lei) se plătește separat.` : 'Consultația medicului de recuperare se plătește separat.'] },
  // the owner's lines 233–239
  { n: 38, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Terapie cu laser', href: '/terapie-laser/' },
    q: 'Pentru ce se folosește terapia cu laser?',
    a: ['Laserul terapeutic ajută la reducerea inflamației și a durerii și sprijină refacerea țesuturilor.', 'Se folosește în afecțiuni articulare, leziuni musculare și afecțiuni inflamatorii, de obicei ca parte dintr-un program de recuperare.', 'Dacă vi se potrivește, stabilește medicul.'] },
  // MOCK (owner to confirm)
  { n: 39, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Soundsory', href: '/soundsory/' },
    q: 'Ce este Soundsory și cui i se potrivește?',
    a: ['Soundsory este un program care îmbină muzica, ascultată la căști speciale, cu exerciții de mișcare.', 'Se folosește pentru echilibru, coordonare, atenție și procesarea informațiilor senzoriale, la copii și la adulți.', 'Programul se face acasă, zilnic, după ce stabilim împreună dacă vi se potrivește.'] },
  // MOCK (owner to confirm)
  { n: 40, cat: 'servicii-suplimentare', src: 'mock', link: { label: 'Forbrain', href: '/forbrain/' },
    q: 'Ce este Forbrain și cum se folosește?',
    a: ['Forbrain este un set de căști cu microfon și conducere osoasă, care vă redă propria voce în timp ce vorbiți, citiți cu voce tare sau cântați.', 'Se folosește pentru exersarea vorbirii, a atenției și a memoriei, la copii și la adulți, câteva minute pe zi, acasă.', 'Vă arătăm cum se folosește și urmărim împreună progresul.'] },
];

export const faqIn = (cat: FaqCat) => FAQ.filter((f) => f.cat === cat);
const pad = (n: number) => String(n).padStart(2, '0');
/** „01–14” */
export const faqRange = (cat: FaqCat) => { const l = faqIn(cat); return `${pad(l[0].n)}–${pad(l[l.length - 1].n)}`; };
export const faqNum = pad;

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
/** plain text, for the FAQPage schema */
export const faqText = (line: string) => line.replace(LINK, '$1');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** HTML for the page: the text escaped, the [text](href) links made real */
export const faqHtml = (line: string) => {
  let out = '', last = 0;
  for (const m of line.matchAll(LINK)) {
    out += esc(line.slice(last, m.index)) + `<a href="${esc(m[2])}">${esc(m[1])}</a>`;
    last = m.index! + m[0].length;
  }
  return out + esc(line.slice(last));
};

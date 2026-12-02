/**
 * The legal pages' copy: privacy, cookies, terms. Pages only render it, through `LegalArticle.astro`.
 * Same shape as dataexpert's `src/legal.ts` and nestos's `src/data/legal.ts`; written 2 Dec 2026.
 *
 * OWNER / LEGAL REVIEW: this is a sound GDPR / ePrivacy / consumer baseline for a presentation site,
 * not legal advice. The owner (and ideally a lawyer or the clinic's DPO) must read it before launch.
 * Points to confirm are listed in the comments marked REVIEW below.
 *
 * Written for what the site actually does (keep it true if any of this changes):
 * - the contact form (/contact/) sends an e-mail over SMTP from the hosting to `site.formTo`; no database;
 *   the server keeps the sender's IP for a 1-hour anti-spam rate limit;
 * - no cookies of our own; the cookie choice sits in localStorage `ecomed-consent` (version, answer, date);
 * - only after "Accept": Google Analytics 4 (when `site.ga4` is set, Consent Mode v2) and the Google Maps embed
 *   on /contact/. "Refuz" loads neither. `[data-consent-open]` anywhere reopens the banner.
 *
 * Formal address (dumneavoastră). Company facts come from `site.company`; a null value renders as a visible
 * "[… – în curs de completare]" placeholder, so the pages fill themselves in once site.ts is completed.
 * Paragraphs, list items and table cells are trusted HTML (set:html), authored only here.
 */
import { site } from './site';
import { webPage, SITE_URL } from './schema';

export interface LegalSection {
  /** anchor for the table of contents */
  id: string;
  heading: string;
  /** Paragraphs, in order. Trusted HTML. */
  body?: string[];
  /** A list after the paragraphs. Trusted HTML. */
  list?: string[];
  /** A table after the list (on phones every row becomes a small card). Trusted HTML. */
  table?: { head: string[]; rows: string[][] };
  /** More paragraphs after the list / table. Trusted HTML. */
  after?: string[];
  /** The page's `action` slot renders at the end of this section (the cookie page's button). */
  action?: boolean;
}

export interface LegalDoc {
  path: string;
  /** H1 and breadcrumb name */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** "Ultima actualizare", as a reader reads it, and as a date */
  updated: string;
  updatedISO: string;
  intro: string;
  sections: LegalSection[];
}

const UPDATED = '2 decembrie 2026';
const UPDATED_ISO = '2026-12-02';

/* ── facts ─────────────────────────────────────────────────────────────── */
const c = site.company;
/** a null company field as a visible placeholder, e.g. "[CUI – în curs de completare]" */
const fill = (v: string | null, label: string) => v ?? `<span class="pending">[${label} – în curs de completare]</span>`;

const link = (href: string, label: string) => `<a href="${href}">${label}</a>`;
const ext = (href: string, label: string) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const mail = (e: string) => `<a href="mailto:${e}">${e}</a>`;

const address = `${site.street}, ${site.postalCode} ${site.city}`;
const phone = `<a href="${site.phoneHref}">${site.phone}</a>`;
const email = mail(site.email);
/** who answers GDPR requests; until the owner names someone, the clinic e-mail */
const privacyContact = c.privacyContact ?? email;
const operator = `<b>${c.name}</b>, CUI ${fill(c.cui, 'CUI')}, nr. de ordine în Registrul Comerțului ${fill(c.regCom, 'Nr. Registrul Comerțului')}, cu sediul social în ${fill(c.seat, 'Sediu social')}`;

const ga4: string = site.ga4;
const gaCookie = `_ga_${ga4 ? ga4.replace(/^G-/, '') : '&lt;ID&gt;'}`;

const PRIVACY = '/politica-de-confidentialitate/';
const COOKIES = '/politica-cookies/';
const TERMS = '/termeni-si-conditii/';
const CONTACT = '/contact/';

const ANSPDCP = `Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28-30, sector 1, cod poștal 010336, București, ${ext('https://www.dataprotection.ro', 'www.dataprotection.ro')}, ${mail('anspdcp@dataprotection.ro')}`;
const GOOGLE = 'Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlanda';

/* ── Politica de confidențialitate (SEO.md §18) ────────────────────────── */
export const privacyPolicy: LegalDoc = {
  path: PRIVACY,
  title: 'Politica de confidențialitate',
  metaTitle: 'Politica de confidențialitate | Clinica Ecomed',
  metaDescription:
    'Cum prelucrează Clinica Ecomed datele dumneavoastră personale, conform Regulamentului (UE) 2016/679 (GDPR): ce date, de ce, cât timp și ce drepturi aveți.',
  updated: UPDATED,
  updatedISO: UPDATED_ISO,
  intro:
    'Vă explicăm, pe înțelesul tuturor, ce date personale primim prin acest site, de ce le folosim, cât timp le păstrăm și ce drepturi aveți asupra lor, conform Regulamentului (UE) 2016/679 (GDPR).',
  sections: [
    {
      id: 'operator',
      heading: 'Cine suntem',
      body: [
        `Operatorul datelor este ${operator}, care administrează ${site.name} (în continuare „Clinica Ecomed” sau „noi”).`,
        `Cabinetul se află în ${address}. Ne puteți scrie la ${email} sau ne puteți suna la ${phone}.`,
        `Pentru orice întrebare sau cerere privind datele dumneavoastră personale ne puteți contacta la: ${privacyContact}.`,
      ],
    },
    {
      id: 'domeniu',
      heading: 'Ce acoperă această politică',
      body: [
        'Politica se referă la datele pe care le primim prin site-ul medicinadefamilieoradea.ro: prin formularul de contact, prin e-mailurile și apelurile pornite de pe site și prin funcționarea tehnică a site-ului.',
        'Clinica are contract cu Casa de Asigurări de Sănătate Bihor. Datele medicale (inclusiv cele privind starea de sănătate) le prelucrăm în cadrul relației medic–pacient, la cabinet, conform legislației privind drepturile pacientului și asistența medicală. Acea prelucrare este separată de site și vă este explicată la cabinet, la înscriere sau la prima consultație.',
        'Vă rugăm să nu ne trimiteți prin site sau prin e-mail detalii despre starea dumneavoastră de sănătate. Le discutăm direct, la consultație.',
      ],
    },
    {
      id: 'date',
      heading: 'Ce date prelucrăm prin site',
      list: [
        `<b>Formularul de contact</b> (${link(CONTACT, 'pagina Contact')}): ce vă interesează (Medicină de familie, Kinetoterapie, Terapii beauty, Informații sau Vouchere), numele, adresa de e-mail, numărul de telefon și bifa prin care vă dați acordul.`,
        '<b>Mesajele directe</b>: dacă ne scrieți sau ne sunați, adresa de e-mail sau numărul de telefon și ce ne spuneți.',
        '<b>Date tehnice</b>: adresa IP de la care se trimite formularul, păstrată pe server o oră, doar ca să oprim trimiterile automate (spam). Furnizorul de găzduire poate păstra, ca orice server, jurnale tehnice pentru securitatea site-ului.',
        `<b>Cookie-uri și stocare locală</b>: site-ul nu setează cookie-uri proprii. Ce se salvează în browser și ce servicii se încarcă doar cu acordul dumneavoastră aflați din ${link(COOKIES, 'Politica de cookie-uri')}.`,
      ],
      after: ['Site-ul nu are conturi de utilizator, nu primește plăți și nu păstrează datele într-o bază de date.'],
    },
    {
      id: 'scopuri',
      heading: 'De ce le folosim și pe ce temei',
      list: [
        '<b>Ca să vă răspundem și să vă programăm</b>: datele din formular și din mesaje. Temeiul: consimțământul dumneavoastră (art. 6 alin. (1) lit. a) GDPR) și demersurile făcute la cererea dumneavoastră înainte de o eventuală consultație (art. 6 alin. (1) lit. b) GDPR).',
        '<b>Ca să protejăm site-ul de spam și abuz</b>: adresa IP, o oră. Temeiul: interesul nostru legitim de a ține site-ul sigur și funcțional (art. 6 alin. (1) lit. f) GDPR).',
        '<b>Statistici de vizitare și harta Google</b>: doar dacă ați apăsat „Accept” în fereastra de cookie-uri. Temeiul: consimțământul dumneavoastră (art. 6 alin. (1) lit. a) GDPR).',
        '<b>Obligații legale</b>: când legea ne cere să păstrăm sau să transmitem anumite date (art. 6 alin. (1) lit. c) GDPR).',
      ],
      after: ['Nu folosim datele pentru publicitate, nu le vindem și nu luăm decizii automate (inclusiv crearea de profiluri) care să producă efecte juridice asupra dumneavoastră.'],
    },
    {
      id: 'durata',
      heading: 'Cât timp le păstrăm',
      list: [
        '<b>Mesajele din formular și e-mailurile</b>: în căsuța de e-mail a clinicii, cât este nevoie ca să vă răspundem și să stabilim programarea, dar cel mult 1 an. Dacă deveniți pacient al clinicii, datele trec în evidențele medicale și se păstrează pe durata stabilită de lege pentru acestea.',
        '<b>Adresa IP folosită împotriva spamului</b>: o oră.',
        `<b>Alegerea privind cookie-urile</b> și <b>cookie-urile Google</b>: duratele sunt descrise în ${link(COOKIES, 'Politica de cookie-uri')}. Datele statistice din Google Analytics se păstrează cel mult 14 luni.`,
      ],
      after: ['Dacă vă retrageți consimțământul sau cereți ștergerea, ștergem datele mai devreme, cu excepția celor pe care legea ne obligă să le păstrăm.'],
    },
    {
      id: 'destinatari',
      heading: 'Cui transmitem datele',
      body: ['Datele sunt văzute doar de personalul clinicii care se ocupă de programări. Le transmitem numai:'],
      list: [
        '<b>Furnizorului de găzduire</b> al site-ului, din România, prin serverul căruia trece mesajul din formular. Acționează ca persoană împuternicită, doar pe baza instrucțiunilor noastre.',
        '<b>Furnizorului serviciului de e-mail</b> al clinicii, unde ajung mesajele.',
        `<b>${GOOGLE}</b>, pentru Google Analytics și Google Maps, doar după ce ați apăsat „Accept”.`,
        '<b>Autorităților publice</b>, numai atunci când legea ne obligă.',
      ],
    },
    {
      id: 'transferuri',
      heading: 'Transferuri în afara Spațiului Economic European',
      body: [
        'Datele trimise prin formular rămân în Spațiul Economic European. Google poate prelucra date și în afara SEE, inclusiv în Statele Unite. Transferurile se fac pe baza deciziei de adecvare a Comisiei Europene pentru Cadrul UE–SUA privind protecția datelor (EU–US Data Privacy Framework), la care Google este certificat, și a clauzelor contractuale standard aprobate de Comisie.',
      ],
    },
    {
      id: 'drepturi',
      heading: 'Drepturile dumneavoastră',
      body: ['Conform art. 15–22 GDPR, aveți dreptul:'],
      list: [
        '<b>de acces</b>: să aflați dacă prelucrăm date despre dumneavoastră și să primiți o copie (art. 15);',
        '<b>la rectificare</b>: să corectăm datele greșite sau incomplete (art. 16);',
        '<b>la ștergere</b> („dreptul de a fi uitat”), în condițiile legii (art. 17);',
        '<b>la restricționarea prelucrării</b> (art. 18);',
        '<b>de a fi informat</b> despre rectificarea, ștergerea sau restricționarea datelor (art. 19);',
        '<b>la portabilitate</b>: să primiți datele într-un format structurat sau să le transmitem altui operator (art. 20);',
        '<b>la opoziție</b> față de prelucrarea bazată pe interesul legitim (art. 21);',
        '<b>de a nu face obiectul unei decizii bazate exclusiv pe prelucrare automată</b> (art. 22);',
        `<b>de a vă retrage consimțământul</b> oricând, fără să fie afectată prelucrarea făcută până atunci (art. 7 alin. (3)). Pentru cookie-uri, folosiți linkul „Setări cookie-uri” din subsolul paginii.`,
      ],
      after: [
        `Pentru a vă exercita drepturile, scrieți-ne la ${privacyContact} sau trimiteți o cerere la adresa cabinetului. Vă răspundem fără întârzieri nejustificate, în cel mult o lună de la primirea cererii; în cazuri complexe termenul se poate prelungi cu încă două luni, cu informarea dumneavoastră. Exercitarea drepturilor este gratuită. Putem cere date suplimentare doar dacă trebuie să vă confirmăm identitatea.`,
      ],
    },
    {
      id: 'plangere',
      heading: 'Plângere la autoritatea de supraveghere',
      body: [
        `Dacă considerați că vă prelucrăm datele cu încălcarea legii, vă rugăm să ne scrieți mai întâi, ca să lămurim situația. Aveți oricând dreptul să depuneți o plângere la ${ANSPDCP}.`,
      ],
    },
    {
      id: 'securitate',
      heading: 'Cum protejăm datele',
      body: [
        'Site-ul folosește o conexiune criptată (HTTPS). Mesajele din formular nu sunt salvate pe site, ci trimise direct în căsuța de e-mail a clinicii, la care au acces doar persoanele care se ocupă de programări. Păstrăm doar datele de care avem nevoie, cât timp avem nevoie de ele.',
      ],
    },
    {
      id: 'minori',
      heading: 'Copii',
      body: [
        'Dacă solicitarea privește un copil, vă rugăm să ne contacteze părintele sau reprezentantul legal al acestuia.',
      ],
    },
    {
      id: 'modificari',
      heading: 'Modificări ale acestei politici',
      body: [
        `Actualizăm politica atunci când se schimbă modul în care funcționează site-ul sau legislația. Data ultimei actualizări este afișată la începutul paginii. Pentru cookie-uri citiți și ${link(COOKIES, 'Politica de cookie-uri')}, iar pentru folosirea site-ului ${link(TERMS, 'Termenii și condițiile')}. Pentru întrebări, ne găsiți pe ${link(CONTACT, 'pagina Contact')}.`,
      ],
    },
  ],
};

/* ── Politica de cookie-uri (SEO.md §19) ───────────────────────────────── */
export const cookiePolicy: LegalDoc = {
  path: COOKIES,
  title: 'Politica de cookie-uri',
  metaTitle: 'Politica de cookie-uri | Clinica Ecomed',
  metaDescription:
    'Ce cookie-uri folosește site-ul Clinicii Ecomed, de ce le folosim și cum vă puteți schimba oricând alegerea.',
  updated: UPDATED,
  updatedISO: UPDATED_ISO,
  intro:
    'Site-ul nostru nu setează cookie-uri proprii. Serviciile Google (statistici și harta) se încarcă doar dacă le acceptați, iar alegerea o puteți schimba oricând.',
  sections: [
    {
      id: 'ce-sunt',
      heading: 'Ce sunt cookie-urile',
      body: [
        'Cookie-urile sunt fișiere mici pe care un site le salvează în browserul dumneavoastră, ca să-și amintească ceva între vizite. Stocarea locală (localStorage) este o zonă asemănătoare din browser, folosită doar de site-ul care a creat-o.',
      ],
    },
    {
      id: 'pe-scurt',
      heading: 'Ce folosim, pe scurt',
      list: [
        '<b>Cookie-uri proprii</b>: niciunul.',
        '<b>Alegerea dumneavoastră</b> („Accept” sau „Refuz”) se salvează în stocarea locală a browserului, ca să nu vă întrebăm la fiecare pagină. Este strict necesară și nu ne trimite nicio informație.',
        '<b>Doar după „Accept”</b>: Google Analytics 4 (statistici de vizitare, atunci când este activat pe site) și harta Google Maps de pe pagina Contact, care pun propriile cookie-uri Google.',
        '<b>După „Refuz”</b>: nu se încarcă nici statisticile, nici harta. Restul site-ului funcționează normal.',
      ],
    },
    {
      id: 'lista',
      heading: 'Lista completă',
      table: {
        head: ['Nume', 'Furnizor', 'Scop', 'Durată'],
        rows: [
          ['<code>ecomed-consent</code><br>(stocare locală)', 'Clinica Ecomed', 'Strict necesar. Reține alegerea dumneavoastră: versiunea politicii, răspunsul și data.', 'Până când îl ștergeți din browser sau vă schimbați alegerea'],
          ['<code>_ga</code><br>(cookie)', 'Google Analytics 4', 'Statistică. Deosebește vizitatorii, fără să vă identifice. Doar după „Accept”.', '2 ani'],
          [`<code>${gaCookie}</code><br>(cookie)`, 'Google Analytics 4', 'Statistică. Păstrează starea vizitei. Doar după „Accept”.', '2 ani'],
          ['Cookie-uri Google Maps<br>(de exemplu <code>NID</code>)', 'Google', 'Afișarea hărții interactive pe pagina Contact. Doar după „Accept”.', 'Stabilită de Google (de exemplu, <code>NID</code>: 6 luni)'],
        ],
      },
      after: [
        'Google Analytics funcționează cu Google Consent Mode v2: înainte de „Accept” scriptul nu se încarcă deloc, iar după „Accept” Google primește doar acordul pentru statistici, nu și pentru publicitate. Nu folosim cookie-uri de publicitate sau de urmărire între site-uri.',
      ],
    },
    {
      id: 'temei',
      heading: 'Temeiul legal',
      body: [
        'Stocarea alegerii dumneavoastră este strict necesară pentru funcționarea site-ului, deci nu are nevoie de acord (art. 4 alin. (5) din Legea nr. 506/2004). Cookie-urile Google le folosim doar pe baza consimțământului dumneavoastră (Legea nr. 506/2004 și art. 6 alin. (1) lit. a) GDPR), pe care îl puteți retrage oricând.',
      ],
    },
    {
      id: 'alegerea',
      heading: 'Cum vă schimbați alegerea',
      body: [
        'Puteți reveni oricând asupra alegerii din linkul „Setări cookie-uri” din subsolul fiecărei pagini sau din butonul de mai jos. Dacă retrageți acordul, statisticile și harta nu se mai încarcă de la pagina următoare.',
        'Puteți șterge sau bloca oricând cookie-urile și stocarea locală și din setările browserului. Dacă ștergeți datele site-ului, vă vom întreba din nou la următoarea vizită.',
      ],
      action: true,
    },
    {
      id: 'terti',
      heading: 'Google',
      body: [
        `Statisticile și harta sunt furnizate de ${GOOGLE}. Cum folosește Google datele aflați din ${ext('https://policies.google.com/privacy?hl=ro', 'Politica de confidențialitate Google')} și din pagina ${ext('https://policies.google.com/technologies/partner-sites?hl=ro', 'Cum folosește Google informațiile de pe site-urile partenere')}. Puteți opri Google Analytics pe toate site-urile cu ${ext('https://tools.google.com/dlpage/gaoptout?hl=ro', 'extensia de dezactivare Google Analytics')}.`,
      ],
    },
    {
      id: 'mai-mult',
      heading: 'Date personale și contact',
      body: [
        `Cum prelucrăm datele personale, cât timp le păstrăm și ce drepturi aveți aflați din ${link(PRIVACY, 'Politica de confidențialitate')}. Întrebările ni le puteți trimite la ${email}.`,
      ],
    },
  ],
};

/* ── Termeni și condiții ───────────────────────────────────────────────── */
export const terms: LegalDoc = {
  path: TERMS,
  title: 'Termeni și condiții',
  metaTitle: 'Termeni și condiții | Clinica Ecomed',
  metaDescription:
    'Condițiile de folosire a site-ului Clinicii Ecomed: informațiile medicale, voucherele (valabilitate, cumpărare, prețuri), drepturile de autor și protecția consumatorilor.',
  updated: UPDATED,
  updatedISO: UPDATED_ISO,
  intro:
    'Condițiile în care puteți folosi acest site și în care vă oferim voucherele. Folosind site-ul, sunteți de acord cu ele.',
  sections: [
    {
      id: 'despre',
      heading: 'Cine suntem',
      body: [
        `Site-ul medicinadefamilieoradea.ro aparține ${operator} (în continuare „Clinica Ecomed” sau „noi”).`,
        `Cabinetul: ${address}. Telefon ${phone}, e-mail ${email}.`,
      ],
    },
    {
      id: 'folosire',
      heading: 'Folosirea site-ului',
      body: ['Site-ul prezintă clinica, serviciile și voucherele noastre. Îl puteți folosi gratuit, fără cont. Vă rugăm:'],
      list: [
        'să îl folosiți doar în scopuri legale și să nu încercați să-i afectați funcționarea sau securitatea;',
        'să nu trimiteți prin formular date false, date ale altei persoane fără acordul ei sau mesaje automate;',
        'să nu copiați conținutul în mod automat.',
      ],
      after: ['Putem actualiza oricând conținutul site-ului, inclusiv serviciile și prețurile prezentate.'],
    },
    {
      id: 'informatii-medicale',
      heading: 'Informațiile medicale de pe site',
      body: [
        'Informațiile despre afecțiuni, investigații și terapii au caracter general. Ele <b>nu sunt o consultație medicală</b>, nu pun un diagnostic și nu înlocuiesc sfatul medicului care vă examinează. Ce tratament vi se potrivește stabilește medicul, după consult.',
        '<b>În caz de urgență medicală, sunați la 112.</b>',
      ],
    },
    {
      id: 'programari',
      heading: 'Programări și formularul de contact',
      body: [
        `Prin formularul de pe ${link(CONTACT, 'pagina Contact')} ne trimiteți o cerere. Programarea este confirmată numai după ce vă contactăm noi, telefonic sau prin e-mail. Consultațiile se fac pe bază de programare.`,
      ],
    },
    {
      id: 'vouchere',
      heading: 'Vouchere',
      list: [
        `<b>Cum le cumpărați</b>: la recepția cabinetului sau telefonic, la ${phone}. Pe site nu se fac comenzi și nu se primesc plăți.`,
        '<b>Valabilitate</b>: 12 luni de la data emiterii, înscrisă pe voucher.',
        '<b>Ce include</b>: serviciile și numărul de ședințe tipărite pe voucher. Unele vouchere au prețul stabilit după consult, pentru că numărul de ședințe depinde de recomandarea medicului.',
        '<b>Folosire</b>: pe bază de programare. Voucherul poate fi folosit de dumneavoastră sau oferit cadou.',
        '<b>Prețuri</b>: în lei. Prețurile de pe site au caracter informativ și se pot schimba; pentru un voucher cumpărat rămâne valabil prețul plătit la cumpărare. Ofertele promoționale sunt valabile în perioada anunțată.',
      ],
      after: ['Drepturile pe care vi le acordă legislația privind protecția consumatorilor rămân neatinse.'],
    },
    {
      id: 'proprietate',
      heading: 'Proprietate intelectuală',
      body: [
        'Textele, ilustrațiile, designul voucherelor, fotografiile și elementele grafice de pe site aparțin Clinicii Ecomed sau sunt folosite cu acordul autorilor lor și sunt protejate de Legea nr. 8/1996 privind dreptul de autor. Nu le puteți copia, modifica sau folosi în scop comercial fără acordul nostru scris. Puteți distribui linkuri către paginile site-ului și puteți cita scurte fragmente, cu menționarea sursei.',
      ],
    },
    {
      id: 'linkuri',
      heading: 'Linkuri către alte site-uri',
      body: [
        'Site-ul conține linkuri către Google Maps și către paginile noastre de Facebook, Instagram și TikTok. Acele site-uri au propriile condiții și politici de confidențialitate, pentru care nu răspundem.',
      ],
    },
    {
      id: 'raspundere',
      heading: 'Limitarea răspunderii',
      body: [
        'Ne străduim ca informațiile de pe site să fie corecte și actuale, dar nu putem garanta că site-ul este mereu disponibil sau lipsit de erori. Nu răspundem pentru deciziile luate doar pe baza informațiilor generale de pe site, fără consult medical, și nici pentru întreruperile cauzate de furnizorii de internet sau de găzduire. Nimic din acești termeni nu limitează răspunderea noastră în cazurile în care legea nu permite limitarea ei.',
      ],
    },
    {
      id: 'date-personale',
      heading: 'Date personale și cookie-uri',
      body: [
        `Cum prelucrăm datele dumneavoastră aflați din ${link(PRIVACY, 'Politica de confidențialitate')}, iar ce cookie-uri se folosesc, din ${link(COOKIES, 'Politica de cookie-uri')}.`,
      ],
    },
    {
      id: 'legea',
      heading: 'Legea aplicabilă și litigii',
      body: [
        'Acești termeni sunt guvernați de legea română. Orice neînțelegere încercăm să o rezolvăm mai întâi pe cale amiabilă: scrieți-ne sau sunați-ne. Dacă nu reușim, litigiul este soluționat de instanțele competente din România.',
      ],
    },
    {
      id: 'consumatori',
      heading: 'Protecția consumatorilor',
      body: ['Ca și consumator, vă puteți adresa și:'],
      list: [
        `<b>Autorității Naționale pentru Protecția Consumatorilor (ANPC)</b>: ${ext('https://anpc.ro', 'anpc.ro')};`,
        `<b>Soluționarea alternativă a litigiilor (SAL)</b>, prin ANPC: ${ext('https://anpc.ro/ce-este-sal/', 'anpc.ro/ce-este-sal')};`,
        `<b>Soluționarea online a litigiilor (SOL)</b>, platforma Uniunii Europene: ${ext('https://ec.europa.eu/consumers/odr', 'ec.europa.eu/consumers/odr')}. Platforma și-a încheiat activitatea în iulie 2025; pentru o neînțelegere cu un comerciant din alt stat al UE vă puteți adresa ${ext('https://eccromania.ro', 'Centrului European al Consumatorilor România')}.`,
      ],
    },
    {
      id: 'modificari',
      heading: 'Modificarea termenilor',
      body: [
        `Putem actualiza acești termeni; versiunea în vigoare este cea publicată pe această pagină, cu data afișată la început. Pentru întrebări, ne găsiți pe ${link(CONTACT, 'pagina Contact')}.`,
      ],
    },
  ],
};

/** WebPage + BreadcrumbList (SEO.md §18–19); the breadcrumb is only in the markup, never shown */
export const legalSchema = (doc: LegalDoc) => {
  const url = new URL(doc.path, SITE_URL).href;
  return [
    { ...webPage(doc.path, doc.metaTitle, doc.metaDescription), dateModified: doc.updatedISO, breadcrumb: { '@id': `${url}#breadcrumb` } },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: doc.title, item: url },
      ],
    },
  ];
};

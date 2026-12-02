/**
 * Copy for the voucher group pages (E15, Cata 30 Nov 2026). Facts (titles, prices, services, sessions) come from
 * vouchers.ts; only the lines here are written for the web. Lines marked MOCK are invented placeholders until
 * Cata or the owner gives the real text.
 */
import type { GroupId } from './vouchers';

export interface GroupCopy {
  /** H1 in two parts, the second in the accent colour */
  h1: [string, string];
  /** one sentence under the hook */
  lead: string;
  /** the gallery's title */
  galleryTitle: string;
  /** the contact scene's title and lead */
  callTitle: string;
  callLead: string;
  seoTitle: string;
  seoDescription: string;
  mock?: string[];
}

export const GROUP_COPY: Partial<Record<GroupId, GroupCopy>> = {
  corp: {
    h1: ['Pachete', 'pentru corp'],
    lead: 'Cinci pachete anticelulitice și de remodelare, cu drenaj limfatic, Deep Oscillation și Shock Wave. Pentru dumneavoastră sau cadou.',
    galleryTitle: 'Alegeți pachetul potrivit',
    callTitle: 'Cumpărați voucherul simplu',
    callLead: 'Sunați-ne sau treceți pe la recepție. Vă ajutăm să alegeți pachetul potrivit, pentru dumneavoastră sau pentru cineva drag.',
    seoTitle: 'Pachete anticelulitice și remodelare corporală Oradea | Vouchere Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea pentru corp: pachete anticelulitice pentru abdomen, fese și coapse, cu sau fără masaj, și remodelare abdominală. Prețuri și ședințe incluse.',
    mock: ['lead', 'callTitle', 'callLead'],   // MOCK: written by us, to confirm with Cata
  },
  fata: {
    h1: ['Îngrijire', 'pentru față'],
    lead: 'Patru vouchere pentru ten: regenerare, cuperoză și rozacee, lifting pentru față și decolteu, cearcăne. Cu Deep Oscillation, ultrasunet, electrostimulare și masaj facial.',
    galleryTitle: 'Alegeți tratamentul potrivit',
    callTitle: 'Cumpărați voucherul simplu',
    callLead: 'Sunați-ne sau treceți pe la recepție. Vă spunem ce tratament se potrivește tenului dumneavoastră sau al celui căruia îi faceți cadou.',
    seoTitle: 'Tratamente faciale Oradea: cuperoză, lifting, cearcăne | Vouchere Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea pentru față: regenerare și revitalizare, cuperoză și rozacee, lifting pentru față și decolteu, terapie pentru cearcăne. Prețuri și ședințe incluse.',
    mock: ['lead', 'callTitle', 'callLead'],
  },
  piele: {
    h1: ['Piele, plăgi', 'și cicatrici'],
    lead: 'Două vouchere: terapie laser pentru probleme dermatologice și îngrijire pentru plăgi și cicatrici post-operatorii sau post-traumatice. Prețul se stabilește după consult.',
    galleryTitle: 'Alegeți terapia potrivită',
    callTitle: 'Programați un consult',
    callLead: 'Sunați-ne sau treceți pe la recepție. După consult vă spunem câte ședințe sunt necesare și cât costă voucherul.',
    seoTitle: 'Terapie laser, plăgi și cicatrici Oradea | Vouchere Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea pentru piele: terapie laser pentru acnee, cuperoză, herpes, cheloide și răni, plus îngrijirea plăgilor și cicatricilor post-operatorii și post-traumatice.',
    mock: ['lead', 'callTitle', 'callLead'],
  },
  picioare: {
    h1: ['Picioare grele', 'sau umflate'],
    lead: 'Trei vouchere pentru circulație venoasă slabă, picioare grele și picioare sau mâini umflate. Cu Deep Oscillation, drenaj limfatic și curent galvanic.',
    galleryTitle: 'Alegeți terapia potrivită',
    callTitle: 'Cumpărați voucherul simplu',
    callLead: 'Sunați-ne sau treceți pe la recepție. Vă ajutăm să alegeți terapia potrivită, pentru dumneavoastră sau pentru cineva drag.',
    seoTitle: 'Picioare grele, umflate, circulație venoasă Oradea | Vouchere Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea pentru picioare grele sau umflate: circulație venoasă, tratamente combinate, picioare sau mâini umflate. Deep Oscillation și drenaj limfatic. Prețuri pe ședință.',
    mock: ['lead', 'callTitle', 'callLead'],
  },
  durere: {
    h1: ['Durere de călcâi,', 'articulații sau coloană'],
    lead: 'Trei vouchere: dureri articulare și de coloană, durere de călcâi (pinteni și fasciită plantară), luxații și traumatisme. Cu Shock Wave, laser, ultrasunet și fiziokinetoterapie.',
    galleryTitle: 'Alegeți terapia potrivită',
    callTitle: 'Cumpărați voucherul simplu',
    callLead: 'Sunați-ne sau treceți pe la recepție. Vă spunem ce terapie se potrivește durerii dumneavoastră.',
    seoTitle: 'Durere de călcâi, articulații și coloană Oradea | Vouchere Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea pentru durere: pinteni calcaneeni și fasciită plantară, dureri articulare și de coloană, luxații și traumatisme. Shock Wave, laser, fiziokinetoterapie.',
    mock: ['lead', 'callTitle', 'callLead'],
  },
  recuperare: {
    h1: ['Recuperare după', 'leziune sau operație'],
    lead: 'Trei vouchere: recuperare după operație, rupturi de tendon și mușchi, nevralgie și pareză facială. Tratamente combinate, pas cu pas.',
    galleryTitle: 'Alegeți recuperarea potrivită',
    callTitle: 'Cumpărați voucherul simplu',
    callLead: 'Sunați-ne sau treceți pe la recepție. Vă ajutăm să alegeți recuperarea potrivită, pentru dumneavoastră sau pentru cineva drag.',
    seoTitle: 'Recuperare după operație, rupturi, pareză facială Oradea | Vouchere Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea pentru recuperare: după operație, rupturi de tendon și fibră musculară, nevralgie și pareză facială. Prețuri pe ședință sau pe pachet.',
    mock: ['lead', 'callTitle', 'callLead'],
  },
  domiciliu: {
    h1: ['Fiziokinetoterapie', 'la domiciliu'],
    lead: 'Două pachete VIP, de 10 sau 15 zile: kinetoterapeutul vine la dumneavoastră acasă. Pentru cei care nu se pot deplasa la clinică.',
    galleryTitle: 'Alegeți pachetul potrivit',
    callTitle: 'Programați vizitele acasă',
    callLead: 'Sunați-ne sau treceți pe la recepție. Stabilim împreună zilele și orele vizitelor.',
    seoTitle: 'Fiziokinetoterapie la domiciliu Oradea | Vouchere VIP Ecomed',
    seoDescription: 'Vouchere Ecomed Oradea: fiziokinetoterapie la domiciliu, pachete VIP de 10 sau 15 zile. Recuperare în confortul casei dumneavoastră. Prețuri incluse.',
    mock: ['lead', 'callTitle', 'callLead'],
  },
};

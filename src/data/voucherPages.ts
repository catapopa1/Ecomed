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
};

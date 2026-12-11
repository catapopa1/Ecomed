/** Clinic facts used across the site. Source: SEO.md §8 (NAP, exact strings) + FACTS_Ecomed.md */
export const site = {
  name: 'Clinica Ecomed - Dr. Alina Teușdea',
  brand: 'Dr. Alina Teușdea',             // text logo until the real logo arrives (T6); Cata: name on top
  brandSub: 'by Ecomed',
  phone: '0785 234 432',                  // programări
  phoneHref: 'tel:+40785234432',
  /** WhatsApp (Cata 8 Dec): the same number; the chat opens with this text typed, the visitor finishes it */
  whatsappHref: `https://wa.me/40785234432?text=${encodeURIComponent('Bună ziua, aș avea nevoie de detalii despre ')}`,
  email: 'cmgenmed@yahoo.com',            // forms send here
  street: 'Str. Nicolae Jiga nr. 9, ap. 3',
  city: 'Oradea, jud. Bihor',
  postalCode: '410028',                   // Str. Nicolae Jiga odd 1–33 (bancibancomate.ro)
  // the clinic's Google Business Profile (Clinica Ecomed - Dr. Alina Teușdea, 11 Dec): the link opens it, the maps embed it (name, address, reviews card)
  mapsHref: 'https://maps.google.com/?cid=300188184331656066',
  mapsEmbed: 'https://maps.google.com/maps?cid=300188184331656066&z=16&output=embed',
  hours: [
    { days: 'Luni, Miercuri, Vineri', time: '08:30–13:30' },
    { days: 'Marți, Joi', time: '14:00–19:00' },
  ],
  hoursNote: 'Consultații pe bază de programare',
  legal: 'SC General Medicine Practice SRL, contract cu CAS Bihor',
  /** Operator data for the legal pages and the footer (owner's screenshot, 6 Dec 2026). Seat = the clinic address, privacy contact = the clinic email (Cata, 6 Dec) */
  company: {
    name: 'GENERAL MEDICINE PRACTICE SRL',
    cui: '37795119' as string | null,
    regCom: 'J05/1668/2017' as string | null,
    seat: 'Str. Nicolae Jiga nr. 9, ap. 3, 410028 Oradea, jud. Bihor' as string | null,
    privacyContact: 'cmgenmed@yahoo.com' as string | null,   // who answers GDPR requests
  },
  /** GA4 measurement id (T8). Empty: no analytics at all; once set, GA loads only after cookie consent */
  ga4: 'G-NLTC79Q7R8',
  /** Where the contact form's messages go (questionnaire §6 confirms it) */
  formTo: 'cmgenmed@yahoo.com',
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/medicinadefamilieoradea.ro/', handle: 'medicinadefamilieoradea.ro', icon: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/dr.alina.teusdea/', handle: '@dr.alina.teusdea', icon: 'instagram' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@dr.alina.teusdea', handle: '@dr.alina.teusdea', icon: 'tiktok' },
  ],
} as const;

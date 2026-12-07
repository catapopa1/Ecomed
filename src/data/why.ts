/**
 * „De ce ne aleg pacienții” (6 Dec 2026). The 7 points are the owner's list (questionnaire answers, Despre noi,
 * lines 577–584 of _client/raspunsuri-proprietar-2026-12-05.txt), shortened; each one-line explanation is ours.
 * Shown by src/components/ui/WhyUs.astro on Home, Despre noi and Medicină de familie.
 */
import type { IconName } from '../components/ui/Icon.astro';

export interface WhyPoint { icon: IconName; t: string; d: string }

export const whyTitle = 'De ce ne aleg pacienții';

export const why: WhyPoint[] = [
  { icon: 'users', t: 'Medicină de familie pentru adulți și copii', d: 'Același medic pentru toată familia, de la cei mici la bunici.' },
  { icon: 'shield', t: 'Contract cu CAS Bihor', d: 'Consultațiile de medicină de familie sunt decontate prin Casa de Asigurări.' },
  { icon: 'scan', t: 'Investigații în clinică', d: 'Ecografie, EKG, Holter TA și osteodensitometrie, fără drumuri în altă parte.' },
  { icon: 'movement', t: 'Recuperare medicală și kinetoterapie', d: 'Medic de recuperare și kinetoterapeut, la clinică sau la domiciliu.' },
  { icon: 'target', t: 'Abordare personalizată', d: 'Planul se face după nevoile, vârsta și ritmul dumneavoastră.' },
  { icon: 'activity', t: 'Monitorizare pe termen lung', d: 'Vă urmărim de la o consultație la alta, nu doar o singură dată.' },
  { icon: 'heart-pulse', t: 'Accent pe prevenție', d: 'Controale periodice și sfaturi, ca problemele să fie descoperite din timp.' },
];

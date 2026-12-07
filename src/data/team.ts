/**
 * The team, for /despre-noi/ (E17, 3 Dec 2026).
 * Names, titles and the "what they do" chips: FACTS §3 + Staff_Clinica_Ecomed.md (TV video texts), nothing added.
 * `bio`: from the owner's team texts (questionnaire answers of 5 Dec 2026, _client/raspunsuri-proprietar-2026-12-05.txt
 * lines 118–129), shortened to what the person does in the clinic and how they work; nothing added (6 Dec 2026).
 * Photos: M/staff, unretouched (consent confirmed by Cata, 27 Nov 2026). Colours as on home and the service pages.
 */
import type { ImageMetadata } from 'astro';
import pTeusdea from '../assets/staff/dr-teusdea-alina.jpg';
import pBaiduca from '../assets/staff/dr-baiduca-alexandru-echipa.jpg';
import pBodogai from '../assets/staff/bodogai-anca.jpg';
import pGelnic from '../assets/staff/gelnic-corina-maria.jpg';
import pTeam from '../assets/staff/echipa.jpg';

export interface Member {
  id: string;
  name: string;
  role: string;
  /** shown as chips (TV video, second card) */
  does: string[];
  bio: string;
  bioMock: boolean;
  img: ImageMetadata;
  /** person colour and photo framing */
  c: string;
  pos: string;
}

export const teamPhoto = { img: pTeam, alt: 'Echipa Clinicii Ecomed: Gelnic Corina Maria, Dr. Baiduca Alexandru, Dr. Teușdea Alina și Bodogai Anca' };

/** TV slide "Echipa noastră" (owner-approved) */
export const teamLead = 'Medici și terapeuți specializați, pregătiți să vă îngrijească cu atenție.';

export const team: Member[] = [
  {
    id: 'dr-teusdea-alina', name: 'Dr. Teușdea Alina', role: 'Medic primar Medicină de familie',
    does: ['Consultații de medicină de familie', 'Ecografie generală'],
    bio: 'Îngrijește pacienți de toate vârstele: consultații pentru adulți și copii, controale periodice și recomandări pentru investigații, cu accent pe prevenție și pe urmărirea bolilor cronice. Vă ascultă cu atenție, vă explică limpede diagnosticul și opțiunile de tratament și construiește cu dumneavoastră o relație de încredere pe termen lung.',
    bioMock: false, img: pTeusdea, c: '#5E93D6', pos: '50% 28%',
  },
  {
    id: 'dr-baiduca-alexandru', name: 'Dr. Baiduca Alexandru', role: 'Medic specialist Medicină fizică și de reabilitare',
    does: ['Recuperare medicală', 'Infiltrații', 'Consultații la domiciliu'],
    bio: 'Se ocupă de recuperarea funcțională a pacienților cu probleme musculo-scheletice sau neurologice. Vă evaluează atent, stabilește un plan de tratament adaptat dumneavoastră și coordonează programul de recuperare, de la terapiile cu aparatură la kinetoterapie. Urmărește rezultate concrete, care să vă ușureze viața de zi cu zi.',
    bioMock: false, img: pBaiduca, c: '#F5A02A', pos: '50% 10%',
  },
  {
    id: 'bodogai-anca', name: 'Bodogai Anca', role: 'Fiziokinetoterapeut',
    does: ['Kinetoterapie la clinică', 'Kinetoterapie la domiciliu', 'Planul de tratament pentru pachetele la domiciliu'],
    bio: 'Vă evaluează mișcarea, alcătuiește programul de exerciții și vă urmărește progresul de la o ședință la alta, la clinică sau acasă. Lucrează strâns cu medicul de recuperare, ca planul să se adapteze nevoilor dumneavoastră. Are o abordare practică și empatică: exerciții adaptate fiecărui pacient, care vă sprijină să reveniți la activitățile zilnice.',
    bioMock: false, img: pBodogai, c: '#FF8F70', pos: '50% 26%',
  },
  {
    id: 'gelnic-corina-maria', name: 'Gelnic Corina Maria', role: 'Asistent medical generalist',
    does: ['Balneofiziokinetoterapeut'],
    bio: 'Vă sprijină pe parcursul tratamentelor de recuperare și coordonează activitatea de zi cu zi a clinicii. Îmbină pregătirea de asistent medical cu cea de balneofiziokinetoterapeut: se asigură că procedurile se desfășoară corect și urmărește cum vă simțiți în timpul lor. Este atentă și disponibilă, cu grijă pentru confortul și siguranța dumneavoastră la fiecare vizită.',
    bioMock: false, img: pGelnic, c: '#E58FB8', pos: '50% 24%',
  },
];

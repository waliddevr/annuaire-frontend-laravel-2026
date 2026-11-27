// src/app/quartier-des-hopitaux/page.tsx
// Redirection vers l'annuaire général du Quartier des Hôpitaux

import { permanentRedirect } from 'next/navigation';

export const revalidate = 3600;

export default function QuartierDesHopitauxRootPage() {
  permanentRedirect('/annuaire');
}

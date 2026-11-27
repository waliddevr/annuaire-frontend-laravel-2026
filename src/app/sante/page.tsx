// src/app/sante/page.tsx
// Redirection permanente 308 vers la page canonique Santé & Médical
// Anti-cannibalisation stricte : 1 intention = 1 page unique

import { permanentRedirect } from 'next/navigation';

export const revalidate = 3600;

export default function SantePage() {
  permanentRedirect('/quartier-des-hopitaux/sante-medical');
}

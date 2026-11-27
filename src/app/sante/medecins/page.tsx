// src/app/sante/medecins/page.tsx
import { permanentRedirect } from 'next/navigation';

export const revalidate = 3600;

export default function MedecinsRedirect() {
  permanentRedirect('/quartier-des-hopitaux/medecins');
}

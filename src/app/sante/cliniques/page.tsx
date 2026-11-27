// src/app/sante/cliniques/page.tsx
import { permanentRedirect } from 'next/navigation';

export const revalidate = 3600;

export default function CliniquesRedirect() {
  permanentRedirect('/quartier-des-hopitaux/cliniques');
}

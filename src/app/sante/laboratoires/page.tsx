// src/app/sante/laboratoires/page.tsx
import { permanentRedirect } from 'next/navigation';

export const revalidate = 3600;

export default function LaboratoiresRedirect() {
  permanentRedirect('/quartier-des-hopitaux/laboratoires');
}

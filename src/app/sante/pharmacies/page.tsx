// src/app/sante/pharmacies/page.tsx
import { permanentRedirect } from 'next/navigation';

export const revalidate = 3600;

export default function PharmaciesRedirect() {
  permanentRedirect('/quartier-des-hopitaux/pharmacies');
}

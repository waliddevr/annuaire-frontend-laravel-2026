// src/app/sante/pharmacies-de-garde/page.tsx
// Redirige vers la page principale des pharmacies de garde
import { redirect } from 'next/navigation';

export default function SantePharmaciesDeGardeRedirect() {
  redirect('/pharmacies-de-garde');
}

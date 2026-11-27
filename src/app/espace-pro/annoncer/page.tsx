import { redirect } from 'next/navigation';

export const revalidate = 86400;

export default function EspaceProAnnoncerPage() {
  redirect("https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20annoncer%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux.");
}

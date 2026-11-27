import { redirect } from 'next/navigation';

export const revalidate = 86400;

// DÉSACTIVÉ — pas d'espace pro avec connexion publique
export default function EspaceProPage() {
  redirect("https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20acc%C3%A9der%20%C3%A0%20mon%20espace%20pro%20sur%20l'annuaire.");
}

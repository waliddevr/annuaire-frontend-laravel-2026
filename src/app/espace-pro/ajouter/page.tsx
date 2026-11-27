import { redirect } from 'next/navigation';

export const revalidate = 86400;

// Redirection vers la page d'information : Ajout gratuit sur demande
export default function EspaceProAjouterPage() {
  redirect('/ajouter-entreprise');
}

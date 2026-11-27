import { redirect } from 'next/navigation';

export const revalidate = 86400;

// DÉSACTIVÉ — pas de demande de devis pour l'instant
export default function DemandesDeDevisPage() {
  redirect('/');
}

/*
// CODE INITIAL DU RÉPERTOIRE DES DEMANDES DE DEVIS (DÉSACTIVÉ)
// Pour réactiver ultérieurement :
// import { prisma } from '@/lib/db';
// ...
*/

import { redirect } from 'next/navigation';

export const revalidate = 86400;

// DÉSACTIVÉ — pas de demande de devis pour l'instant
export default function DemandeDeDevisPage() {
  redirect("https://wa.me/212661934524?text=Bonjour,%20j'ai%20une%20question%20concernant%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux.");
}

/*
// CODE INITIAL DU FORMULAIRE DE DEMANDE DE DEVIS (DÉSACTIVÉ)
// Pour réactiver ultérieurement :
// import { useState } from 'react';
// ...
*/

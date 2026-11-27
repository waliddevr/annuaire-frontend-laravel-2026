'use server';

import { postSubmission } from '@/lib/api';

export async function submitListingAction(formData: FormData) {
  const honeypot = formData.get('website_url') || formData.get('website_url_check');
  if (honeypot) {
    return { success: true, message: 'Votre demande a bien été enregistrée !' };
  }

  const nom = (formData.get('nom') as string)?.trim();
  const email = (formData.get('email') as string)?.trim();
  const telephone = (formData.get('telephone') as string)?.trim() || undefined;
  const adresse = (formData.get('adresse') as string)?.trim();
  const description = (formData.get('description') as string)?.trim() || '';

  if (!nom || !adresse) {
    return { success: false, error: 'Veuillez remplir le nom et l’adresse.' };
  }

  try {
    const res = await postSubmission('/claims', {
      name: nom,
      email: email || 'contact@quartierdeshopitaux.ma',
      phone: telephone,
      message: `${nom} — ${adresse}\n${description}`,
    });
    if (!res.ok) {
      return { success: false, error: 'Erreur lors de la soumission.' };
    }
    return { success: true, message: 'Votre demande a bien été enregistrée !' };
  } catch {
    return { success: false, error: 'Impossible de contacter le serveur.' };
  }
}

export async function submitReviewAction(_formData: FormData): Promise<{ success: boolean; error?: string; message?: string }> {
  return { success: false, error: 'La soumission d’avis sera bientôt disponible.' };
}

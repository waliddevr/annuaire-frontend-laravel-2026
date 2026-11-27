'use server';

import { postSubmission } from '@/lib/api';

export async function submitContactAction(formData: FormData) {
  const honeypot = formData.get('website_url') || formData.get('confirm_email_address');
  if (honeypot) {
    return { success: true, message: 'Votre message a bien été envoyé !' };
  }

  const nom = (formData.get('nom') as string)?.trim();
  const email = (formData.get('email') as string)?.trim();
  const telephone = (formData.get('telephone') as string)?.trim() || undefined;
  const sujet = (formData.get('sujet') as string)?.trim();
  const contenu = (formData.get('contenu') as string)?.trim();

  if (!nom || !email || !sujet || !contenu) {
    return { success: false, error: 'Veuillez remplir tous les champs obligatoires.' };
  }

  try {
    const res = await postSubmission('/contact', {
      nom,
      email,
      telephone,
      sujet,
      message: contenu,
    });
    if (!res.ok) {
      return { success: false, error: 'Erreur lors de l’envoi du message.' };
    }
    return { success: true, message: 'Votre message a bien été envoyé !' };
  } catch {
    return { success: false, error: 'Impossible de contacter le serveur.' };
  }
}

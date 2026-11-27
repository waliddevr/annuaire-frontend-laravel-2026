// src/lib/monetization.ts
// Gestion de la monétisation et masquage des coordonnées pour les fiches non payantes
// Périmètre strict : Quartier des Hôpitaux, Casablanca

export type ListingPlan = 'free' | 'basic' | 'premium' | 'sponsor';

export const PLAN_WEIGHTS: Record<ListingPlan, number> = {
  sponsor: 4,
  premium: 3,
  basic: 2,
  free: 1,
};

/**
 * Normalise le plan d'une fiche. 'free' par défaut.
 */
export function getListingPlan(plan?: string | null): ListingPlan {
  if (!plan) return 'free';
  const clean = plan.toLowerCase().trim();
  if (clean === 'sponsor') return 'sponsor';
  if (clean === 'premium') return 'premium';
  if (clean === 'basic') return 'basic';
  return 'free';
}

/**
 * Téléphone visible si basic, premium ou sponsor.
 */
export function canViewPhone(plan?: string | null): boolean {
  const p = getListingPlan(plan);
  return p === 'basic' || p === 'premium' || p === 'sponsor';
}

/**
 * Coordonnées complètes (email, site web, WhatsApp, réseaux sociaux, ICE) visibles si premium ou sponsor.
 */
export function canViewAllContact(plan?: string | null): boolean {
  const p = getListingPlan(plan);
  return p === 'premium' || p === 'sponsor';
}

/**
 * Masque un numéro de téléphone pour l'affichage visuel
 * Téléphone fixe : +212 5 22 86 •• ••
 * Mobile / WhatsApp : +212 6XX XX •• ••
 */
export function maskPhone(phone?: string | null): string {
  if (!phone || !phone.trim()) return '';
  const digits = phone.replace(/\D/g, '');

  // Format marocain internationalisé
  if (digits.startsWith('2125') || digits.startsWith('05') || digits.startsWith('5')) {
    // Fixe Casablanca
    return '+212 5 22 86 •• ••';
  }
  if (digits.startsWith('2126') || digits.startsWith('06') || digits.startsWith('6') ||
      digits.startsWith('2127') || digits.startsWith('07') || digits.startsWith('7')) {
    // Mobile / WhatsApp
    return '+212 6XX XX •• ••';
  }

  // Fallback si autre format
  return '+212 5XX XX •• ••';
}

/**
 * Masque une adresse email pour l'affichage visuel : c•••••@domain.ma
 */
export function maskEmail(email?: string | null): string {
  if (!email || !email.includes('@')) return 'c•••••@domain.ma';
  const [local, domain] = email.trim().split('@');
  const firstChar = local.charAt(0) || 'c';
  return `${firstChar}•••••@${domain || 'domain.ma'}`;
}

/**
 * Masque un site web pour l'affichage visuel : www.••••••.ma
 */
export function maskWebsite(site?: string | null): string {
  if (!site || !site.trim()) return 'www.••••••.ma';
  const clean = site.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '');
  const tldMatch = clean.match(/\.[a-z]{2,}$/i);
  const tld = tldMatch ? tldMatch[0] : '.ma';
  return `www.••••••${tld}`;
}

/**
 * Supprime le numéro exact de rue pour les fiches en plan free :
 * « 11 Rue Lahcen El Arjoune, Quartier des Hôpitaux » -> « Rue Lahcen El Arjoune, Quartier des Hôpitaux »
 */
export function maskAddressNumber(adresse?: string | null): string {
  if (!adresse || !adresse.trim()) return 'Quartier des Hôpitaux, Casablanca';
  let clean = adresse.trim();

  // Enlever les préfixes de numéro courants au Maroc : "11, ", "11-13 ", "N° 14 ", "Imm 4, ", etc.
  clean = clean.replace(/^(?:n[°o]\s*)?\d+(?:[\s\/-]+\d+)?(?:bis|ter)?[\s,]+/i, '');
  clean = clean.replace(/^(?:immeuble|imm\.?|bâtiment|résidence)\s+[a-z0-9\-]+[\s,]+/i, '');
  clean = clean.replace(/^[,.\s·-]+/, '');

  return clean.trim() || 'Quartier des Hôpitaux, Casablanca';
}

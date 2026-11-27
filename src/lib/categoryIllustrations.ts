// src/lib/categoryIllustrations.ts
// Fournit une illustration thématique locale (WebP haute fidélité) par catégorie
// Fallback garanti avant les initiales : photo entreprise > Google Places > illustration catégorie > initiales

const CATEGORY_MAP: Record<string, string> = {
  // Soudure & Métallurgie
  soudeurs: '/images/categories/soudeurs.webp',

  // Enseignement & Facultés
  'facultes-universites': '/images/categories/facultes-universites.webp',
  'ecoles-superieures': '/images/categories/facultes-universites.webp',
  'formation-professionnelle': '/images/categories/facultes-universites.webp',
  'ecoles-privees': '/images/categories/facultes-universites.webp',
  'cours-de-soutien': '/images/categories/facultes-universites.webp',
  'centres-de-langues': '/images/categories/facultes-universites.webp',
  coaching: '/images/categories/facultes-universites.webp',

  // Plomberie urgence & Dépannage
  'plomberie-urgence': '/images/categories/plomberie-urgence.webp',
  plombiers: '/images/categories/plomberie-urgence.webp',
  plombier: '/images/categories/plomberie-urgence.webp',

  // Santé & Médical
  medecins: '/images/categories/medecins.webp',
  sante: '/images/categories/medecins.webp',
  radiologie: '/images/categories/medecins.webp',
  laboratoires: '/images/categories/medecins.webp',
  kinesitherapie: '/images/categories/medecins.webp',
  kinesitherapeutes: '/images/categories/medecins.webp',
  infirmiers: '/images/categories/medecins.webp',
  psychologues: '/images/categories/medecins.webp',
  veterinaires: '/images/categories/medecins.webp',
  ambulances: '/images/categories/medecins.webp',
  orthopedistes: '/images/categories/medecins.webp',
  dieteticiens: '/images/categories/medecins.webp',
  'materiel-medical': '/images/categories/medecins.webp',
  'orthopedie-mobilite': '/images/categories/medecins.webp',
  optique: '/images/categories/medecins.webp',
  opticiens: '/images/categories/medecins.webp',

  // Dentistes
  dentistes: '/images/categories/dentistes.webp',
  'chirurgiens-dentistes': '/images/categories/dentistes.webp',

  // Pharmacies
  pharmacies: '/images/categories/pharmacies.webp',

  // Cliniques
  cliniques: '/images/categories/cliniques.webp',

  // Juridique & Finance
  avocats: '/images/categories/avocats.webp',
  notaires: '/images/categories/avocats.webp',
  huissiers: '/images/categories/avocats.webp',
  'experts-immobiliers': '/images/categories/avocats.webp',
  courtiers: '/images/categories/avocats.webp',
  'conseillers-fiscaux': '/images/categories/avocats.webp',
  fiduciaires: '/images/categories/avocats.webp',
  comptables: '/images/categories/avocats.webp',
  assurances: '/images/categories/avocats.webp',
  banques: '/images/categories/avocats.webp',
  'bureaux-de-change': '/images/categories/avocats.webp',

  // Artisans & BTP
  electriciens: '/images/categories/artisans.webp',
  electricien: '/images/categories/artisans.webp',
  peintres: '/images/categories/artisans.webp',
  peintre: '/images/categories/artisans.webp',
  menuisiers: '/images/categories/artisans.webp',
  menuisier: '/images/categories/artisans.webp',
  serruriers: '/images/categories/artisans.webp',
  macons: '/images/categories/artisans.webp',
  macon: '/images/categories/artisans.webp',
  carreleurs: '/images/categories/artisans.webp',
  carreleur: '/images/categories/artisans.webp',
  climaticiens: '/images/categories/artisans.webp',
  climatisation: '/images/categories/artisans.webp',
  'climatisation-installations': '/images/categories/artisans.webp',
  vitriers: '/images/categories/artisans.webp',
  platriers: '/images/categories/artisans.webp',
  etancheistes: '/images/categories/artisans.webp',
  bricolage: '/images/categories/artisans.webp',

  // Restauration
  restaurants: '/images/categories/restaurants.webp',
  cafes: '/images/categories/restaurants.webp',
  boulangeries: '/images/categories/restaurants.webp',
  patisseries: '/images/categories/restaurants.webp',
  traiteurs: '/images/categories/restaurants.webp',
  pizzerias: '/images/categories/restaurants.webp',
  'fast-food': '/images/categories/restaurants.webp',
  glaciers: '/images/categories/restaurants.webp',
  'salons-de-the': '/images/categories/restaurants.webp',
  snacks: '/images/categories/restaurants.webp',

  // Auto & Transport
  garagistes: '/images/categories/auto.webp',
  carrossiers: '/images/categories/auto.webp',
  'auto-ecoles': '/images/categories/auto.webp',
  'location-voitures': '/images/categories/auto.webp',
  'location-de-voitures': '/images/categories/auto.webp',
  'pieces-auto': '/images/categories/auto.webp',
  'lavage-auto': '/images/categories/auto.webp',
  depannage: '/images/categories/auto.webp',
  taxi: '/images/categories/auto.webp',
  parking: '/images/categories/auto.webp',
  'controle-technique': '/images/categories/auto.webp',
  pneus: '/images/categories/auto.webp',
  'vitrage-auto': '/images/categories/auto.webp',

  // Transitaires
  transitaires: '/images/categories/transitaires.webp',

  // Services
  services: '/images/categories/services.webp',
  'femmes-de-menage': '/images/categories/services.webp',
  demenageurs: '/images/categories/services.webp',
  jardiniers: '/images/categories/services.webp',
  gardiennage: '/images/categories/services.webp',
  desinsectisation: '/images/categories/services.webp',
  deratisation: '/images/categories/services.webp',
  'deratisation-desinfection-desinsectisation': '/images/categories/services.webp',
  pressing: '/images/categories/services.webp',
  cordonniers: '/images/categories/services.webp',
  'reparation-electromenager': '/images/categories/services.webp',
  'agences-immobilieres': '/images/categories/services.webp',
  imprimeries: '/images/categories/services.webp',
  'agences-communication': '/images/categories/services.webp',
  'developpeurs-web': '/images/categories/services.webp',
  photographes: '/images/categories/services.webp',
  coworking: '/images/categories/services.webp',
  'bureaux-d-etudes': '/images/categories/services.webp',
};

/**
 * Retourne le chemin de l'illustration thématique pour un slug de catégorie
 */
export function getCategoryIllustration(categorySlug?: string | null): string {
  if (!categorySlug) {
    return '/images/categories/default.webp';
  }
  const cleanSlug = categorySlug.trim().toLowerCase();
  return CATEGORY_MAP[cleanSlug] || '/images/categories/default.webp';
}

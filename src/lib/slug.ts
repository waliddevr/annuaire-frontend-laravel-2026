// src/lib/slug.ts
// Fonctions utilitaires de normalisation, décodage sécurisé et libellés propres

/**
 * Normalise une chaîne en slug ASCII strict :
 * - Minuscules
 * - Décomposition NFD et suppression des accents / diacritiques
 * - Remplacement de 'œ' par 'oe', 'æ' par 'ae', '&' par 'et'
 * - Remplacement de tout caractère non [a-z0-9] par un tiret '-'
 * - Réduction des tirets consécutifs à un seul
 * - Suppression des tirets en début et fin
 */
export function slugify(str: string | null | undefined): string {
  if (!str) return '';

  return str
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/&/g, 'et')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Supprime les diacritiques
    .replace(/[^a-z0-9]+/g, '-') // Tout caractère non alphanumérique devient un tiret
    .replace(/-+/g, '-') // Tirets multiples réduits
    .replace(/^-+|-+$/g, ''); // Trim des tirets
}

/**
 * Normalise une chaîne pour la recherche (insensible à la casse, aux accents,
 * à la ponctuation et aux espaces multiples).
 */
export function normalizeSearchText(str: string | null | undefined): string {
  if (!str) return '';

  return str
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/&/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Décode une chaîne encodée URI en toute sécurité.
 * Gère les encodages partiels ou mal formés sans crash.
 * Ne décode qu'une seule fois.
 */
export function safeDecode(str: string | null | undefined): string {
  if (!str) return '';
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

/**
 * Sanitise un paramètre d'URL avant affichage ou traitement :
 * décodage sûr, trim, troncature et suppression des caractères dangereux (< > " ' &).
 */
export function sanitizeSearchParam(str: string | null | undefined, maxLength = 200): string {
  if (!str) return '';
  return safeDecode(str)
    .trim()
    .slice(0, maxLength)
    .replace(/[<>"'&]/g, '');
}

/**
 * Dictionnaire de libellés officiels et soignés avec accents corrects pour les slugs courants
 */
export const KNOWN_SLUG_LABELS: Record<string, string> = {
  'gynecologie-obstetrique-fertilite': 'Gynécologie, obstétrique, fertilité',
  'gynecologie-obstetrique': 'Gynécologie-obstétrique',
  'gynecologie': 'Gynécologie',
  'gynecologue': 'Gynécologue',
  'obstetrique': 'Obstétrique',
  'fertilite': 'Fertilité',
  'medecins': 'Médecins',
  'medecin': 'Médecin',
  'cliniques': 'Cliniques',
  'clinique': 'Clinique',
  'pharmacies': 'Pharmacies',
  'pharmacie': 'Pharmacie',
  'dentistes': 'Dentistes',
  'dentiste': 'Dentiste',
  'laboratoires': 'Laboratoires',
  'laboratoire': 'Laboratoire',
  'radiologie': 'Radiologie',
  'opticiens': 'Opticiens',
  'kinesitherapeutes': 'Kinésithérapeutes',
  'kinesitherapie': 'Kinésithérapie',
  'infirmiers': 'Infirmiers',
  'psychologues': 'Psychologues',
  'veterinaires': 'Vétérinaires',
  'orthopedistes': 'Orthopédistes',
  'dieteticiens': 'Diététiciens',
  'electriciens': 'Électriciens',
  'electricite': 'Électricité générale',
  'electricien': 'Électricien',
  'plombiers': 'Plombiers',
  'plombier': 'Plomberie & Sanitaire',
  'peintres': 'Peintres',
  'peintre': 'Peinture en bâtiment',
  'menuisiers': 'Menuisiers',
  'menuisier': 'Menuiserie & Agencement',
  'carreleurs': 'Carreleurs',
  'carreleur': 'Carrelage & Revêtements',
  'macons': 'Maçons',
  'macon': 'Maçonnerie & Gros œuvre',
  'climaticiens': 'Climaticiens',
  'climatisation': 'Climatisation',
  'platriers': 'Plâtriers',
  'etancheistes': 'Étanchéistes',
  'demenageurs': 'Déménageurs',
  'desinsectisation': 'Désinsectisation',
  'reparation-electromenager': 'Réparation électroménager',
  'agences-immobilieres': 'Agences immobilières',
  'experts-immobiliers': 'Experts immobiliers',
  'conseillers-fiscaux': 'Conseillers fiscaux',
  'auto-ecoles': 'Auto-écoles',
  'pieces-auto': 'Pièces auto',
  'depannage': 'Dépannage',
  'controle-technique': 'Contrôle technique',
  'cafes': 'Cafés',
  'patisseries': 'Pâtisseries',
  'hotels': 'Hôtels',
  'residences': 'Résidences',
  'maisons-d-hotes': 'Maisons d\'hôtes',
  'supermarches': 'Supermarchés',
  'electronique': 'Électronique',
  'salons-beaute': 'Salons beauté',
  'instituts-esthetique': 'Instituts esthétique',
  'ecoles-privees': 'Écoles privées',
  'creches': 'Crèches',
  'evenements-loisirs': 'Événements & Loisirs',
  'salles-des-fetes': 'Salles des fêtes',
  'decoration-evenementielle': 'Décoration événementielle',
  'securite': 'Sécurité',
  'agences-evenementielles': 'Agences événementielles',
  'developpeurs-web': 'Développeurs web',
};

/**
 * Convertit un slug ou une chaîne en libellé d'affichage propre.
 * - Utilise en priorité le nom officiel de la catégorie en base de données si fourni.
 * - Vérifie ensuite le dictionnaire de libellés soignés.
 * - Fallback : remplace les tirets par des espaces, met la majuscule initiale uniquement.
 * - Jamais de toUpperCase() global, jamais de chaîne encodée brute.
 */
export function unslugToLabel(
  slug: string | null | undefined,
  categoryFromDb?: { nom: string } | null
): string {
  if (categoryFromDb?.nom) {
    return categoryFromDb.nom;
  }

  if (!slug) return '';

  const decoded = safeDecode(slug);
  const normSlug = slugify(decoded);

  if (KNOWN_SLUG_LABELS[normSlug]) {
    return KNOWN_SLUG_LABELS[normSlug];
  }

  const words = decoded.replace(/-/g, ' ').trim();
  if (!words) return '';

  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}

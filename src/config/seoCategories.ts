// src/config/seoCategories.ts
// Configuration SEO stricte pour les 12 hubs de catégories du Quartier des Hôpitaux, Casablanca
// Principe d'anti-cannibalisation : 1 intention de recherche = 1 page canonique unique

import { CATEGORY_DESCRIPTIONS } from './categoryDescriptions';

export interface SeoCategoryConfig {
  slug: string;
  nomAffiche: string;
  rubrique: string;
  aliases: string[];
  subCategories: string[];
  title: string;
  h1: string;
  metaDescription: string;
  motClePrincipal: string;
  motsClesSecondaires: string[];
  introTemplate: (count: number) => string;
}

export const CANONICAL_DOMAIN = 'https://quartierdeshopitaux.ma';

export const SEO_CATEGORIES: Record<string, SeoCategoryConfig> = {
  'sante-medical': {
    slug: 'sante-medical',
    nomAffiche: 'Santé & Médical',
    rubrique: 'Santé',
    aliases: ['sante', 'medical', 'sante-et-medical', 'medecins', 'cliniques', 'pharmacies'],
    subCategories: [
      'Médecins spécialistes',
      'Cliniques & polycliniques',
      'Pharmacies & gardes 24h',
      'Laboratoires d’analyses',
      'Chirurgiens-dentistes',
      'Radiologie & imagerie médicale',
      'Kinésithérapie & rééducation',
      'Matériel médical & opticiens',
    ],
    title: 'Médecins et Cliniques au Quartier des Hôpitaux Casablanca | Annuaire Santé',
    h1: 'Santé & Médical — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Liste complète des médecins, cliniques, laboratoires et pharmacies au Quartier des Hôpitaux à Casablanca. Trouvez un spécialiste près du CHU Ibn Rochd.',
    motClePrincipal: 'annuaire médical quartier des hôpitaux casablanca',
    motsClesSecondaires: ['annuaire medical maroc', 'page jaune maroc medecin'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['sante-medical'],
  },

  'avocats-juridique': {
    slug: 'avocats-juridique',
    nomAffiche: 'Avocats & Juridique',
    rubrique: 'Juridique',
    aliases: ['avocats', 'juridique', 'avocat', 'notaires'],
    subCategories: [
      'Avocats au barreau de Casablanca',
      'Notaires & actes authentiques',
      'Cabinets d’experts-comptables',
      'Fiduciaires & conseil fiscal',
      'Huissiers de justice',
      'Courtiers en assurances',
    ],
    title: 'Avocats au Quartier des Hôpitaux Casablanca | Cabinets & Conseils Juridiques',
    h1: 'Avocats & Juridique — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Cabinets d\'avocats et conseils juridiques au Quartier des Hôpitaux à Casablanca. Droit des affaires, droit médical, contentieux. Coordonnées et localisation.',
    motClePrincipal: 'avocat quartier des hôpitaux casablanca',
    motsClesSecondaires: ['telecontact avocat casablanca'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['avocats-juridique'],
  },

  'artisans-batiment': {
    slug: 'artisans-batiment',
    nomAffiche: 'Artisans & BTP',
    rubrique: 'Artisans & Bâtiment',
    aliases: ['artisans', 'batiment', 'btp'],
    subCategories: [
      'Plomberie & sanitaire',
      'Électricité générale & mise aux normes',
      'Peinture & finitions',
      'Menuiserie bois, aluminium & PVC',
      'Serrurerie & dépannage urgent',
      'Climatisation & génie climatique',
      'Maçonnerie, carrelage & étanchéité',
    ],
    title: 'Artisans & BTP au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Artisans & BTP — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Annuaire des artisans et professionnels du bâtiment au Quartier des Hôpitaux à Casablanca. Électriciens, plombiers, peintres et travaux de rénovation.',
    motClePrincipal: 'artisans quartier des hôpitaux casablanca',
    motsClesSecondaires: ['plombier quartier des hopitaux', 'electricien casablanca quartier des hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['artisans-batiment'],
  },

  'maison-services': {
    slug: 'maison-services',
    nomAffiche: 'Services à Domicile',
    rubrique: 'Maison & Services',
    aliases: ['services-domicile', 'maison', 'services-a-domicile'],
    subCategories: [
      'Entretien & aide ménagère',
      'Sociétés de déménagement',
      'Jardinage & aménagement végétal',
      'Sécurité, surveillance & gardiennage',
      'Désinsectisation & hygiène 3D',
      'Pressing & teinturerie',
      'Dépannage électroménager',
    ],
    title: 'Services à Domicile au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Services à Domicile — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Services à domicile et entretien au Quartier des Hôpitaux, Casablanca. Nettoyage, déménagement, pressing, gardiennage et dépannage rapide.',
    motClePrincipal: 'services a domicile quartier des hôpitaux casablanca',
    motsClesSecondaires: ['femme de menage quartier des hopitaux', 'demenageur casablanca hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['maison-services'],
  },

  'auto-transport': {
    slug: 'auto-transport',
    nomAffiche: 'Auto & Transport',
    rubrique: 'Auto & Transport',
    aliases: ['automobile', 'transport', 'auto'],
    subCategories: [
      'Garages mécaniques & entretien périodique',
      'Carrosserie & peinture automobile',
      'Stations de contrôle technique',
      'Centres pneumatiques & géométrie',
      'Lavage automobile & detailing',
      'Agences de location de véhicules',
      'Parkings surveillés & bornes de taxi',
    ],
    title: 'Auto & Transport au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Auto & Transport — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Garages, contrôle technique, taxis et services auto au Quartier des Hôpitaux à Casablanca. Dépannage, pièces de rechange et parkings disponibles.',
    motClePrincipal: 'auto transport quartier des hôpitaux casablanca',
    motsClesSecondaires: ['garage quartier des hopitaux casablanca', 'parking quartier des hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['auto-transport'],
  },

  'restauration': {
    slug: 'restauration',
    nomAffiche: 'Restauration & Cafés',
    rubrique: 'Restauration',
    aliases: ['restaurants', 'cafes-restaurants', 'alimentation'],
    subCategories: [
      'Restaurants traditionnels & gastronomiques',
      'Bistrots & cuisine internationale',
      'Cafés modernes avec terrasses & Wi-Fi',
      'Boulangeries artisanales & pâtisseries fines',
      'Pizzerias & restauration rapide de qualité',
      'Traiteurs pour événements & pauses déjeuners',
    ],
    title: 'Restaurants au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Restauration — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Guide des restaurants, cafés, snacks et boulangeries au Quartier des Hôpitaux à Casablanca. Bonnes adresses gourmandes et terrasses à proximité.',
    motClePrincipal: 'restaurant quartier des hôpitaux casablanca',
    motsClesSecondaires: ['cafe quartier des hopitaux casablanca', 'dejeuner quartier des hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['restauration'],
  },

  'hebergement': {
    slug: 'hebergement',
    nomAffiche: 'Hébergement & Hôtels',
    rubrique: 'Hébergement',
    aliases: ['hotels', 'hotel', 'logement'],
    subCategories: [
      'Hôtels 3*, 4* et établissements confort',
      'Résidences hôtelières & appart\'hôtels',
      'Appartements meublés courte et moyenne durée',
      'Maisons d’hôtes de charme',
      'Hébergements dédiés aux accompagnants médicaux',
    ],
    title: 'Hébergement au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Hébergement — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Hôtels, résidences et appartements meublés au Quartier des Hôpitaux à Casablanca. Séjour idéal à deux pas des cliniques, facultés et du tramway.',
    motClePrincipal: 'hotel quartier des hôpitaux casablanca',
    motsClesSecondaires: ['appartement meuble quartier des hopitaux casablanca', 'hebergement chu ibn rochd'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['hebergement'],
  },

  'commerces-shopping': {
    slug: 'commerces-shopping',
    nomAffiche: 'Commerces & Shopping',
    rubrique: 'Commerces & Shopping',
    aliases: ['commerces', 'shopping', 'magasins'],
    subCategories: [
      'Supermarchés & supérettes de proximité',
      'Librairies, papeteries & fournitures de bureau',
      'Boutiques de mode & prêt-à-porter',
      'Fleuristes & compositions florales',
      'Magasins d’électronique & téléphonie',
      'Bijouteries & accessoires',
    ],
    title: 'Commerces & Shopping au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Commerces & Shopping — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Boutiques, supermarchés, librairies et commerces au Quartier des Hôpitaux, Casablanca. Vos courses et achats quotidiens dans le quartier.',
    motClePrincipal: 'commerces quartier des hôpitaux casablanca',
    motsClesSecondaires: ['magasin quartier des hopitaux casablanca', 'librairie quartier des hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['commerces-shopping'],
  },

  'beaute-bien-etre': {
    slug: 'beaute-bien-etre',
    nomAffiche: 'Beauté & Bien-être',
    rubrique: 'Beauté & Bien-être',
    aliases: ['beaute', 'bien-etre'],
    subCategories: [
      'Salons de coiffure dames & hommes',
      'Barbiers traditionnels & soins barbe',
      'Instituts de beauté & soins du visage',
      'Spas urbains & hammams traditionnels',
      'Centres d’amincissement & modelages',
      'Ongleries & manucure-pédicure',
    ],
    title: 'Beauté & Bien-être au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Beauté & Bien-être — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Salons de coiffure, instituts de beauté et spas au Quartier des Hôpitaux à Casablanca. Prenez soin de vous auprès d\'experts du bien-être et de l\'esthétique.',
    motClePrincipal: 'beaute bien etre quartier des hôpitaux casablanca',
    motsClesSecondaires: ['coiffeur quartier des hopitaux casablanca', 'spa hammam quartier des hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['beaute-bien-etre'],
  },

  'education-formation': {
    slug: 'education-formation',
    nomAffiche: 'Éducation & Formation',
    rubrique: 'Éducation & Formation',
    aliases: ['education', 'formation', 'ecoles'],
    subCategories: [
      'Facultés de médecine & instituts universitaires',
      'Écoles supérieures de santé & paramédical',
      'Centres de formation continue & langues',
      'Établissements scolaires privés',
      'Crèches & garderies périscolaires',
      'Instituts de coaching & soutien académique',
    ],
    title: 'Éducation & Formation au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Éducation & Formation — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Facultés, écoles supérieures, crèches et centres de formation au Quartier des Hôpitaux, Casablanca. Enseignement médical et supérieur de référence.',
    motClePrincipal: 'education formation quartier des hôpitaux casablanca',
    motsClesSecondaires: ['faculte medecine casablanca quartier des hopitaux', 'ecole superieure casablanca hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['education-formation'],
  },

  'entreprises-b2b': {
    slug: 'entreprises-b2b',
    nomAffiche: 'Entreprises & B2B',
    rubrique: 'Entreprises & B2B',
    aliases: ['entreprises', 'b2b', 'services-entreprises'],
    subCategories: [
      'Espaces de coworking & bureaux partagés',
      'Imprimeries professionnelles & reprographie',
      'Agences digitales & développement web',
      'Bureaux d’études d’ingénierie & conseil',
      'Cabinets de traduction assermentée',
      'Nettoyage professionnel & sécurité privée',
      'Fournitures de bureau & matériel professionnel',
    ],
    title: 'Entreprises & B2B au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Entreprises & B2B — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Services aux entreprises, agences, espaces de coworking et B2B au Quartier des Hôpitaux à Casablanca. Partenaires professionnels pour votre société.',
    motClePrincipal: 'entreprises b2b quartier des hôpitaux casablanca',
    motsClesSecondaires: ['coworking quartier des hopitaux casablanca', 'services entreprises casablanca hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['entreprises-b2b'],
  },

  'evenements-loisirs': {
    slug: 'evenements-loisirs',
    nomAffiche: 'Événements & Loisirs',
    rubrique: 'Événements & Loisirs',
    aliases: ['evenements', 'loisirs', 'sport-loisirs'],
    subCategories: [
      'Salles de sport & fitness haut de gamme',
      'Clubs d’arts martiaux & disciplines sportives',
      'Agences d’organisation d’événements & séminaires',
      'Photographes & vidéastes professionnels',
      'Salles de réception & réceptions privées',
      'Agences de voyages & billetterie',
    ],
    title: 'Événements & Loisirs au Quartier des Hôpitaux Casablanca | Annuaire',
    h1: 'Événements & Loisirs — Quartier des Hôpitaux, Casablanca',
    metaDescription:
      'Salles de sport, agences d\'événements, voyages et activités de loisirs au Quartier des Hôpitaux, Casablanca. Organisez vos sorties et réceptions.',
    motClePrincipal: 'evenements loisirs quartier des hôpitaux casablanca',
    motsClesSecondaires: ['salle de sport quartier des hopitaux casablanca', 'agence voyage quartier des hopitaux'],
    introTemplate: () => CATEGORY_DESCRIPTIONS['evenements-loisirs'],
  },
};

/**
 * Trouve la configuration SEO d'une catégorie à partir de son slug ou d'un de ses alias
 */
export function getSeoCategory(slug: string): SeoCategoryConfig | null {
  const normalized = slug.toLowerCase().trim();
  if (SEO_CATEGORIES[normalized]) {
    return SEO_CATEGORIES[normalized];
  }
  for (const config of Object.values(SEO_CATEGORIES)) {
    if (config.aliases.includes(normalized)) {
      return config;
    }
  }
  return null;
}

/**
 * Détermine si un slug donné est un alias devant être redirigé vers le slug canonique
 */
export function getCanonicalCategorySlug(slug: string): string | null {
  const conf = getSeoCategory(slug);
  if (!conf) return null;
  return conf.slug;
}

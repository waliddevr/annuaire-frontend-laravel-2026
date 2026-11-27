// src/config/site.ts
// Configuration centrale du périmètre local exclusif : Quartier des Hôpitaux, Casablanca

export const SITE = {
  name: 'Quartier des Hôpitaux',
  shortName: 'Quartier des Hôpitaux',
  city: 'Casablanca',
  citySlug: 'casablanca',
  slug: 'quartier-des-hopitaux',
  lat: 33.579284,
  lng: -7.619412,
  radiusKm: 1.5,
  mapCenter: {
    lat: 33.579284,
    lng: -7.619412,
  },
  mapZoom: 15,
  description:
    'Annuaire et guide de proximité exclusif du Quartier des Hôpitaux à Casablanca : médecins, cliniques, pharmacies de garde, laboratoires, imagerie et commerces du quartier.',
} as const;

/**
 * Calcule la distance en kilomètres entre deux coordonnées géographiques (Haversine)
 */
export function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Rayon de la Terre en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Vérifie si les coordonnées données se situent dans le périmètre du Quartier des Hôpitaux (distance <= 1.5 km)
 */
export function isInZone(lat?: number | null, lng?: number | null): boolean {
  if (lat == null || lng == null || isNaN(lat) || isNaN(lng)) {
    return false;
  }
  const dist = calculateDistanceKm(SITE.lat, SITE.lng, lat, lng);
  return dist <= SITE.radiusKm;
}

// Règle d'affichage des données de démonstration (SHOW_DEMO=false strict)
export const SHOW_DEMO =
  process.env.SHOW_DEMO !== undefined
    ? process.env.SHOW_DEMO === 'true'
    : false;

export const SHOW_DEMO_DATA =
  process.env.SHOW_DEMO_DATA !== undefined
    ? process.env.SHOW_DEMO_DATA === 'true'
    : SHOW_DEMO;

// Modération automatique des images (défaut false : validation requise dans /administration)
export const AUTO_APPROVE_IMAGES =
  process.env.AUTO_APPROVE_IMAGES !== undefined
    ? process.env.AUTO_APPROVE_IMAGES === 'true'
    : false;

// Déclaration CNDP & Protection des données personnelles (Loi 09-08)
export const CNDP = {
  declarationNumber: '[à compléter]',
  loi: 'Loi 09-08 relative à la protection des personnes physiques à l\'égard du traitement des données à caractère personnel',
} as const;

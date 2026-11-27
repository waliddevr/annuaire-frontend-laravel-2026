// src/lib/maps.ts
// Fonctions utilitaires centralisées pour les fiches Google Maps directes et la géolocalisation
// Casablanca : Latitude ≈ 33.57, Longitude ≈ -7.62

import { getGoogleMapsUrl as getGoogleMapsUrlUtil, type GoogleMapsListingInput } from '@/utils/maps';

export interface MapsListingInput extends GoogleMapsListingInput {}

export { getGoogleMapsUrl } from '@/utils/maps';

/**
 * Valide qu'une URL provient bien d'un service officiel Google Maps
 * N'accepte que HTTPS et les domaines/chemins autorisés :
 * - google.com (/maps/* ou /search*) et ses sous-domaines (maps.google.com, www.google.com...)
 * - maps.app.goo.gl
 * - goo.gl (/maps*)
 * - share.google
 * - g.page
 * Rejette tout le reste (javascript:, http:, autres domaines)
 */
export function isValidGoogleUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);

    // 1. Protocole HTTPS strict
    if (parsed.protocol !== 'https:') {
      return false;
    }

    const hostname = parsed.hostname.toLowerCase();
    const pathname = parsed.pathname;

    // 2. share.google (liens courts officiels partagés depuis Google Maps)
    if (hostname === 'share.google') {
      return true;
    }

    // 3. g.page (liens courts Google My Business)
    if (hostname === 'g.page' || hostname.endsWith('.g.page')) {
      return true;
    }

    // 4. maps.app.goo.gl (liens de partage mobile Google Maps)
    if (hostname === 'maps.app.goo.gl') {
      return true;
    }

    // 5. goo.gl avec chemin /maps
    if (hostname === 'goo.gl') {
      return pathname.startsWith('/maps');
    }

    // 6. maps.google.com
    if (hostname === 'maps.google.com' || hostname.endsWith('.maps.google.com')) {
      return true;
    }

    // 7. google.com ou sous-domaines (ex: www.google.com) avec /maps ou /search
    if (hostname === 'google.com' || hostname.endsWith('.google.com')) {
      return pathname.startsWith('/maps') || pathname.startsWith('/search');
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Génère le lien Google Maps selon l'ordre de priorité strict :
 * 1. googlePlaceId (ou googleMapsUrl validé)
 * 2. Recherche lieu par nom + adresse (ouvre la fiche établissement trouvée par Google)
 * 3. Coordonnées lat,lng (Casablanca : lat ~33.57, lng ~-7.62)
 * 4. Fallback Quartier des Hôpitaux, Casablanca
 */
export function getMapsLink(listing: MapsListingInput): string {
  return getGoogleMapsUrlUtil(listing);
}

/**
 * Coordonnées de référence du CHU Ibn Rochd (Quartier des Hôpitaux)
 */
export const CHU_IBN_ROCHD = {
  lat: 33.579284,
  lng: -7.619412,
  nom: 'CHU Ibn Rochd',
};

/**
 * Calcule la distance en km entre 2 coordonnées (Haversine)
 */
export function calculateDistanceKm(lat1: number, lng1: number, lat2 = CHU_IBN_ROCHD.lat, lng2 = CHU_IBN_ROCHD.lng): number {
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
 * Formate la distance au CHU Ibn Rochd (ex : "0,46 km du CHU")
 */
export function formatDistanceChu(lat?: number | null, lng?: number | null): string | null {
  if (lat == null || lng == null || isNaN(lat) || isNaN(lng)) return null;
  const km = calculateDistanceKm(lat, lng);
  if (km > 10) return null; // Sécurité hors agglomération
  return `${km.toFixed(2).replace('.', ',')} km du CHU`;
}

/**
 * Alias pour compatibilité ascendante : pointe vers getMapsLink
 */
export function getDirectionsUrl(listing: MapsListingInput): string {
  return getMapsLink(listing);
}

/**
 * Alias pour compatibilité ascendante : pointe vers getMapsLink
 */
export function getPlaceUrl(listing: MapsListingInput): string {
  return getMapsLink(listing);
}

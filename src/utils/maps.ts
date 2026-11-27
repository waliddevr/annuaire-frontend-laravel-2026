// src/utils/maps.ts
// Utilitaire centralisé pour générer les liens Google Maps officiels
// Priorité 1 : Google Place ID (fiche directe)
// Priorité 2 : Recherche par Nom + Adresse (+ Spécialité + Ville)
// Priorité 3 : Coordonnées GPS (fallback)

export interface GoogleMapsListingInput {
  googlePlaceId?: string | null;
  googleMapsUrl?: string | null;
  name?: string | null;
  nom?: string | null;
  specialite?: string | null;
  address?: string | null;
  adresse?: string | null;
  city?: string | null;
  ville?: string | null;
  quartier?: string | null;
  lat?: number | null;
  lng?: number | null;
}

/**
 * Génère l'URL Google Maps selon l'ordre de priorité :
 * 1. Google Place ID : https://www.google.com/maps/place/?q=place_id:ChIJ...
 * 2. Recherche Nom + Adresse : https://www.google.com/maps/search/?api=1&query=NOM+ETABLISSEMENT+ADRESSE+Casablanca
 * 3. Coordonnées GPS : https://www.google.com/maps/search/?api=1&query=lat,lng
 */
export function getGoogleMapsUrl(listing: GoogleMapsListingInput): string {
  // Priorité 1 : Place ID
  if (listing.googlePlaceId && listing.googlePlaceId.trim()) {
    return `https://www.google.com/maps/place/?q=place_id:${listing.googlePlaceId.trim()}`;
  }

  // Support direct si un lien de fiche Google Maps certifié a déjà été renseigné (ex: maps.app.goo.gl, share.google, place_id)
  // Ne pas réutiliser les anciennes URLs de coordonnées GPS brutes maps.google.com/?q=lat,lng
  if (listing.googleMapsUrl && listing.googleMapsUrl.trim().startsWith('https://')) {
    const trimmedUrl = listing.googleMapsUrl.trim();
    const isRawCoordinates =
      /maps\.google\.com\/?\?q=-?\d+\.?\d*,-?\d+\.?\d*/i.test(trimmedUrl) ||
      /google\.com\/maps\/?\?q=-?\d+\.?\d*,-?\d+\.?\d*/i.test(trimmedUrl) ||
      /google\.com\/maps\/search\/\?api=1&query=-?\d+\.?\d*,-?\d+\.?\d*/i.test(trimmedUrl);

    if (!isRawCoordinates) {
      return trimmedUrl;
    }
  }

  // Priorité 2 : Recherche par Nom + Adresse
  const name = (listing.name || listing.nom || '').trim();
  const address = (listing.address || listing.adresse || '').trim();
  const city = (listing.city || listing.ville || 'Casablanca').trim();
  const specialite = (listing.specialite || '').trim();

  if (name || address) {
    const parts: string[] = [];
    if (name) parts.push(name);
    if (specialite && !name.toLowerCase().includes(specialite.toLowerCase())) {
      parts.push(specialite);
    }
    if (address) {
      parts.push(address);
    }
    const combined = parts.join(' ').toLowerCase();
    if (!combined.includes('quartier des hôpitaux') && !combined.includes('quartier des hopitaux')) {
      parts.push('Quartier des Hôpitaux');
    }
    if (!combined.includes('casablanca')) {
      parts.push(city || 'Casablanca');
    }

    const searchQuery = encodeURIComponent(parts.join(' '));
    return `https://www.google.com/maps/search/?api=1&query=${searchQuery}`;
  }

  // Priorité 3 : Coordonnées GPS (fallback uniquement)
  const lat = listing.lat;
  const lng = listing.lng;
  if (lat != null && lng != null && !isNaN(lat) && !isNaN(lng)) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  // Fallback général
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Quartier des Hôpitaux Casablanca')}`;
}

// Alias pour compatibilité ascendante avec l'ancien getMapsLink
export const getMapsLink = getGoogleMapsUrl;

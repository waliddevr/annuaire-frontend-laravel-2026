// src/lib/listingMedia.ts
// Gestionnaire centralisé des médias (profileImage et galleryImages) pour l'annuaire
// Utilisé par ListingCard, MiniMap, carte interactive, JSON-LD, et fiche détail /fiche/[slug]
//
// Règles strictes :
// a) profileImage = logo si présent, sinon photo principale (ou cover), sinon avatar vectoriel initiales. Toujours UNE seule.
// b) galleryImages = photos réelles sans doublon et SANS la photo de profil.
// c) Ne jamais répéter la photo de profil dans la galerie, ni insérer d'images génériques de remplissage.

import { AUTO_APPROVE_IMAGES } from '@/config/site';
import { getCategoryIllustration } from '@/lib/categoryIllustrations';

export interface PhotoInput {
  id?: string;
  url: string;
  urlThumb?: string | null;
  alt?: string | null;
  ordre?: number;
  estCover?: boolean;
}

export interface ListingImageInput {
  id?: string;
  url: string;
  thumbUrl?: string | null;
  alt?: string | null;
  position?: number;
  statut?: 'EN_ATTENTE_MODERATION' | 'APPROUVE' | 'REJETE' | string;
}

export interface ListingMediaInput {
  nom: string;
  logo?: string | null;
  logoUrl?: string | null;
  profileImageUrl?: string | null;
  image?: string | null;
  coverPhoto?: string | null;
  categorySlug?: string | null;
  categorieSlug?: string | null;
  photoAttribution?: string | null;
  photos?: PhotoInput[] | null;
  images?: ListingImageInput[] | null;
}

export interface ListingMediaResult {
  profileImage: string | null;
  profileType: 'logo' | 'photo' | 'illustration' | 'initials';
  profileAlt: string;
  initials: string;
  photoAttribution?: string | null;
  galleryImages: PhotoInput[];
  hasGallery: boolean;
}

export function getBackendOrigin(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.quartierdeshopitaux.ma/api/v1';
  try {
    return new URL(apiUrl).origin;
  } catch {
    return '';
  }
}

/**
 * Résout une URL ou un chemin média brut (Spatie URL, chemin relatif /storage/...,
 * chemin Filament FileUpload articles/..., ou asset Next.js /img/... /images/... /uploads/...).
 */
export function resolveMediaUrl(url?: string | null): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed || isPlaceholderImage(trimmed)) return null;

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }

  if (trimmed.startsWith('/img/') || trimmed.startsWith('/images/') || trimmed.startsWith('/uploads/')) {
    return trimmed;
  }

  const origin = getBackendOrigin();
  if (trimmed.startsWith('/storage/')) {
    return origin ? `${origin}${trimmed}` : trimmed;
  }

  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  // Chemin relatif Filament (ex: "articles/xyz.jpg", "events/abc.png")
  return origin ? `${origin}/storage/${trimmed}` : `/storage/${trimmed}`;
}

/**
 * Normalise une URL d'image pour comparaison rigoureuse :
 * - Retire les paramètres de requête (?...) et ancres (#...)
 * - Minuscules
 * - Retire les slashes redondants
 * - Extrait le chemin propre
 */
export function normalizeImageUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '';
  let clean = url.trim().toLowerCase();
  clean = clean.split('?')[0].split('#')[0];
  clean = clean.replace(/\/+/g, '/');
  return clean;
}

/**
 * Vérifie si une image est un placeholder générique non désiré
 */
export function isPlaceholderImage(url?: string | null): boolean {
  if (!url) return true;
  const lower = url.toLowerCase();
  return (
    lower.includes('placeholder') ||
    lower.includes('dummy') ||
    lower.includes('default-avatar') ||
    lower.includes('generic')
  );
}

/**
 * Extrait les initiales d'un praticien ou établissement (sans les préfixes courants)
 */
export function getListingInitials(name?: string | null): string {
  if (!name) return 'QH';
  const clean = name
    .replace(/^(Dr\.?|Pr\.?|Me\.?|Cabinet|Clinique|Pharmacie|Centre|Ste|Société)\s+/i, '')
    .trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase() || 'QH';
}

/**
 * Calcule les médias propres d'une fiche :
 * - Une seule image de profil
 * - Une galerie contenant uniquement les photos distinctes différentes du profil
 * - maxGallery: limite du nombre d'images (défaut 6, ou 3 sur cartes compactes)
 * - includeUnapproved: si true (ex: espace admin), inclut les images en attente de modération
 */
export function getListingMedia(
  listing: ListingMediaInput,
  options?: { maxGallery?: number; includeUnapproved?: boolean }
): ListingMediaResult {
  const nom = listing.nom || '';
  const initials = getListingInitials(nom);
  const maxGallery = options?.maxGallery ?? 6;
  const includeUnapproved = options?.includeUnapproved ?? false;

  // 1. Rassembler et adapter les sources d'images (photos existantes + nouvelles images ListingImage)
  const legacyPhotos: PhotoInput[] = (listing.photos || [])
    .map((p) => (p ? { ...p, url: resolveMediaUrl(p.url) || '' } : null))
    .filter((p): p is PhotoInput => Boolean(p && p.url && !isPlaceholderImage(p.url)));

  const newImages: PhotoInput[] = (listing.images || [])
    .filter((img) => {
      if (!img || !img.url || isPlaceholderImage(img.url)) return false;
      if (includeUnapproved || AUTO_APPROVE_IMAGES) return true;
      // Par défaut, n'afficher publiquement que les images approuvées
      return !img.statut || img.statut === 'APPROUVE';
    })
    .map((img) => ({
      id: img.id,
      url: resolveMediaUrl(img.url) || img.url,
      urlThumb: resolveMediaUrl(img.thumbUrl),
      alt: img.alt,
      ordre: img.position ?? 0,
      estCover: (img.position ?? 0) === 0,
    }));

  const allPhotos: PhotoInput[] = [...legacyPhotos, ...newImages];

  let profileImage: string | null = null;
  let profileType: 'logo' | 'photo' | 'illustration' | 'initials' = 'initials';

  // 2. Détermination de profileImage (logoUrl en priorité, puis logo, puis profileImageUrl, puis image, puis cover, puis 1ère photo, puis illustration thématique de catégorie)
  const candidateLogo = resolveMediaUrl(listing.logoUrl) || resolveMediaUrl(listing.logo);
  const candidateProfile = resolveMediaUrl(listing.profileImageUrl);
  const candidateImage = resolveMediaUrl(listing.image);
  const candidateCover = resolveMediaUrl(listing.coverPhoto);

  if (candidateLogo) {
    profileImage = candidateLogo;
    profileType = 'logo';
  } else if (candidateProfile) {
    profileImage = candidateProfile;
    profileType = 'photo';
  } else if (candidateImage) {
    profileImage = candidateImage;
    profileType = 'photo';
  } else {
    // Chercher la photo marquée cover
    const coverPhoto = allPhotos.find((p) => p.estCover);
    if (coverPhoto) {
      profileImage = coverPhoto.url;
      profileType = 'photo';
    } else if (candidateCover) {
      profileImage = candidateCover;
      profileType = 'photo';
    } else if (allPhotos.length > 0) {
      profileImage = allPhotos[0].url;
      profileType = 'photo';
    } else {
      // Illustration thématique par catégorie
      const catSlug = listing.categorySlug || listing.categorieSlug;
      const illustration = getCategoryIllustration(catSlug);
      if (illustration) {
        profileImage = illustration;
        profileType = 'illustration';
      }
    }
  }

  const normalizedProfileUrl = profileImage ? normalizeImageUrl(profileImage) : '';

  // 3. Détermination de galleryImages (SANS doublon et SANS profileImage)
  const galleryImages: PhotoInput[] = [];
  const seenUrls = new Set<string>();

  if (normalizedProfileUrl) {
    seenUrls.add(normalizedProfileUrl);
  }

  for (const photo of allPhotos) {
    const norm = normalizeImageUrl(photo.url);
    if (!norm) continue;

    // Règle d'or : exclure la photo de profil et tout doublon
    if (seenUrls.has(norm)) {
      continue;
    }

    seenUrls.add(norm);
    galleryImages.push({
      ...photo,
      url: photo.url,
      alt: photo.alt || `${nom} – Photo additionnelle`,
    });

    if (galleryImages.length >= maxGallery) {
      break;
    }
  }

  let profileAlt = `${nom} – Photo`;
  if (profileType === 'logo') {
    profileAlt = `${nom} – Logo officiel`;
  } else if (profileType === 'illustration') {
    profileAlt = `${nom} – Illustration professionnelle`;
  } else if (profileType === 'photo') {
    profileAlt = `${nom} – Photo de l'établissement`;
  }

  return {
    profileImage,
    profileType: profileImage ? profileType : 'initials',
    profileAlt,
    initials,
    photoAttribution: listing.photoAttribution || null,
    galleryImages,
    hasGallery: galleryImages.length > 0,
  };
}

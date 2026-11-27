'use client';
// src/components/listings/ListingCard.tsx
// Fiche établissement au format UX Telecontact.ma pour Quartier des Hôpitaux, Casablanca
// Structure stricte :
// - Colonne 1 (96px, 72px mobile) : Image profil unique (96x96, rayon 12px), fallback Places API ou illustration thématique de catégorie
// - Colonne 2 (minmax(0, 1fr)) : Titre (max 2 lignes, 18px), Sous-titre (1 ligne desktop, 2 lignes mobile, 14px gris), Statut horaire, Adresse sans doublons (1 ligne), Description, Galerie distincte, Actions
// - Colonne 3 (240px fixe) : Note + Badge sur 1 ligne, Bouton RDV (100% large), Badges jaunes courts (catégorie + 2 services + "+N")
// Règle absolue : AUCUNE donnée inventée. Si un champ est vide en base, le bloc est masqué.

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { ListingCard as ListingCardType } from '@/types';
import { formatDistanceChu } from '@/lib/maps';
import { getGoogleMapsUrl } from '@/utils/maps';
import { getOpenStatus } from '@/lib/isOpenNow';
import { getListingMedia } from '@/lib/listingMedia';
import { getCategoryIllustration } from '@/lib/categoryIllustrations';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Globe,
  CheckCircle2,
  Calendar,
  Star,
  Sparkles,
} from 'lucide-react';
import {
  getListingPlan,
  canViewPhone,
  canViewAllContact,
  maskAddressNumber,
} from '@/lib/monetization';

interface Props {
  listing: ListingCardType & {
    lat?: number | null;
    lng?: number | null;
    quartier?: string | null;
    ville?: string | null;
    logo?: string | null;
    logoUrl?: string | null;
    profileImageUrl?: string | null;
    image?: string | null;
    photoAttribution?: string | null;
    images?: any[] | null;
    coverPhoto?: string | null;
    siteWeb?: string | null;
    produitsServices?: string | null;
    marques?: string | null;
    reviews?: { note: number; isDemo?: boolean; statut?: string }[];
  };
  variant?: 'featured' | 'standard' | 'compact';
  priority?: boolean;
  index?: number;
}

/**
 * Normalise et dédoublonne l'adresse pour garantir la forme :
 * « 11 Rue Lahcen El Arjoune, Quartier des Hôpitaux, Casablanca »
 * sans jamais répéter le quartier ou la ville si déjà présents dans le champ adresse.
 */
function formatCleanAddress(
  adresse?: string | null,
  quartier?: string | null,
  ville?: string | null
): string {
  const safeQuartier = quartier?.trim() || 'Quartier des Hôpitaux';
  const safeVille = ville?.trim() || 'Casablanca';
  if (!adresse || !adresse.trim()) {
    return `${safeQuartier}, ${safeVille}`;
  }
  const clean = adresse.trim().replace(/[\s,]+$/, '');
  const lower = clean.toLowerCase();
  const hasQuartier =
    lower.includes('quartier des hôpitaux') ||
    lower.includes('quartier des hopitaux') ||
    lower.includes('hopitaux') ||
    lower.includes('hôpitaux');
  const hasVille = lower.includes('casablanca');

  if (hasQuartier && hasVille) {
    return clean;
  }
  if (hasQuartier && !hasVille) {
    return `${clean}, ${safeVille}`;
  }
  if (!hasQuartier && hasVille) {
    const idx = lower.lastIndexOf('casablanca');
    const before = clean.slice(0, idx).replace(/[\s,]+$/, '');
    const after = clean.slice(idx);
    if (before) {
      return `${before}, ${safeQuartier}, ${after}`;
    }
    return `${clean}, ${safeQuartier}`;
  }
  return `${clean}, ${safeQuartier}, ${safeVille}`;
}

export function ListingCard({ listing, variant, priority = false, index }: Props) {
  // 0. Détermination du plan monétisation (free par défaut)
  const plan = getListingPlan(listing.plan);
  const isFree = plan === 'free';
  const phoneVisible = canViewPhone(plan);
  const allContactVisible = canViewAllContact(plan);

  // 1. Détermination du niveau de carte selon les données RÉELLES de la base et le plan
  const level: 'featured' | 'standard' | 'compact' =
    variant ||
    (plan === 'sponsor' || listing.mise_en_avant || listing.recommandee
      ? 'featured'
      : plan === 'premium' || (plan === 'basic' && listing.verified)
      ? 'standard'
      : 'compact');

  const isLevelA = level === 'featured';

  // Déterminer la priorité de chargement des images (3 premières cartes en eager)
  const isPriority = priority || (typeof index === 'number' && index < 3);

  // 2. Horaires d'ouverture (calcul Africa/Casablanca)
  const openStatus = getOpenStatus(listing.horaires);

  // 3. Calcul de distance réelle au CHU Ibn Rochd (33.579284, -7.619412)
  const distanceChu = formatDistanceChu(listing.lat, listing.lng);

  // 4. Médias rigoureusement dédoublonnés avec fallback Places API / illustrations thématiques
  const media = getListingMedia(
    {
      nom: listing.nom,
      logo: listing.logoUrl || listing.logo,
      logoUrl: listing.logoUrl,
      profileImageUrl: listing.profileImageUrl || listing.image,
      image: listing.image,
      coverPhoto: listing.coverPhoto,
      categorySlug: listing.categorie?.slug,
      photoAttribution: listing.photoAttribution,
      photos: listing.photos,
      images: listing.images,
    },
    { maxGallery: 3 }
  );
  const [profileImgFailed, setProfileImgFailed] = useState(false);
  const [fallbackImgFailed, setFallbackImgFailed] = useState(false);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<number, boolean>>({});
  const fallbackIllustration = getCategoryIllustration(listing.categorie?.slug);
  const activeProfileImg = !profileImgFailed && media.profileImage
    ? media.profileImage
    : !fallbackImgFailed && media.profileType !== 'illustration'
    ? fallbackIllustration
    : null;
  const activeIsLogo = !profileImgFailed && media.profileType === 'logo';

  // 5. Titre et sous-titre élégants
  let mainTitle = listing.nom;
  let subtitle: string | null = null;

  if (listing.nom.includes(' – ')) {
    const parts = listing.nom.split(' – ');
    mainTitle = parts[0].trim();
    subtitle = parts.slice(1).join(' – ').trim();
  } else if (listing.nom.includes(' - ') && !listing.nom.includes('Chez-') && !listing.nom.includes('Saint-')) {
    const parts = listing.nom.split(' - ');
    if (parts.length === 2 && parts[1].length > 2) {
      mainTitle = parts[0].trim();
      subtitle = parts[1].trim();
    }
  }

  if (!subtitle && listing.specialite && !mainTitle.toLowerCase().includes(listing.specialite.toLowerCase())) {
    subtitle = listing.specialite;
  }

  // Texte alternatif pour image de profil : « {nom} – {activité} à Casablanca »
  const imageAlt = `${listing.nom} – ${subtitle || listing.categorie?.nom || 'Établissement'} à Casablanca`;

  // Adresse propre et dédoublonnée (sans numéro de rue sur les fiches gratuites)
  const rawAddress = isFree ? maskAddressNumber(listing.adresse) : listing.adresse;
  const cleanAddress = formatCleanAddress(rawAddress, listing.quartier, listing.ville);

  // 6. Avis réels (exclusion stricte des avis démo et rejetés)
  const realReviews = (listing.reviews || []).filter((r) => !r.isDemo && r.statut !== 'REJETE');
  const reviewCount = realReviews.length || listing.nbAvis || 0;
  const avgNote =
    listing.notesMoyenne ||
    (realReviews.length > 0
      ? realReviews.reduce((acc, r) => acc + r.note, 0) / realReviews.length
      : null);

  const hasValidRating = reviewCount > 0 && avgNote !== null;

  // 7. Lien Google Maps officiel (Place ID > Nom + Adresse > GPS)
  const mapsUrl = getGoogleMapsUrl(listing);

  // 8. Prise de rendez-vous réelle (WhatsApp prérempli ou Téléphone direct)
  const cleanWhatsapp = (listing.whatsapp || '').replace(/[^0-9]/g, '');
  const rdvUrl = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        `Bonjour, je souhaite prendre rendez-vous avec ${mainTitle} au Quartier des Hôpitaux, Casablanca.`
      )}`
    : listing.telephone
    ? `tel:${listing.telephone.replace(/\s+/g, '')}`
    : null;

  // 9. Badges jaunes courts (colonne droite) : Catégorie + max 2 services, puis "+N"
  // RÈGLE : Ne jamais répéter le sous-titre / l'activité
  const badges: { label: string; href: string }[] = [];
  const subtitleLower = (subtitle || '').toLowerCase().trim();
  const mainTitleLower = mainTitle.toLowerCase().trim();

  // a) Catégorie parente
  if (listing.categorie?.nom) {
    badges.push({
      label: listing.categorie.nom,
      href: `/quartier-des-hopitaux/${listing.categorie.slug || 'annuaire'}`,
    });
  }

  // b) Prestations & services courts issus de produitsServices
  let rawServices: string[] = [];
  if (listing.produitsServices) {
    try {
      const parsed =
        typeof listing.produitsServices === 'string'
          ? JSON.parse(listing.produitsServices)
          : listing.produitsServices;
      if (Array.isArray(parsed)) {
        rawServices = parsed.filter(
          (s): s is string => typeof s === 'string' && Boolean(s.trim())
        );
      }
    } catch {
      // ignore JSON parse error
    }
  }

  const catNomLower = (listing.categorie?.nom || '').toLowerCase().trim();
  const validServices = rawServices.filter((s) => {
    const sLower = s.toLowerCase().trim();
    if (!sLower) return false;
    if (sLower === catNomLower) return false;
    if (subtitleLower && (sLower === subtitleLower || (subtitleLower.includes(sLower) && sLower.length > 25))) {
      return false;
    }
    if (mainTitleLower && sLower === mainTitleLower) return false;
    return true;
  });

  // Ajouter au maximum 2 services courts
  const selectedServices = validServices.slice(0, 2);
  for (const s of selectedServices) {
    badges.push({
      label: s,
      href: `/quartier-des-hopitaux/${listing.categorie?.slug || 'services'}`,
    });
  }

  const extraServicesCount = Math.max(0, validServices.length - 2);

  // Vérifier si la colonne droite a des éléments à afficher
  const hasBadgeOrRating = Boolean(hasValidRating || listing.recommandee || listing.mise_en_avant || listing.verified);
  const hasRightCol = Boolean(hasBadgeOrRating || rdvUrl || badges.length > 0 || extraServicesCount > 0);

  // ════════════════════════════════════════════════════════════
  // NIVEAU C — COMPACT (Fiches basiques non vérifiées)
  // ════════════════════════════════════════════════════════════
  if (level === 'compact') {
    return (
      <article
        className="tlc-card tlc-card-compact listing-card"
        id={`fiche-${listing.slug}`}
        aria-labelledby={`title-${listing.slug}`}
      >
        <div className="tlc-compact-body">
          <div className="tlc-compact-info">
            <h2 id={`title-${listing.slug}`} className="tlc-compact-title" title={listing.nom}>
              <Link href={`/fiche/${listing.slug}`} className="tlc-title-link" title={listing.nom}>
                {mainTitle}
              </Link>
            </h2>
            {subtitle && (
              <span className="tlc-compact-subtitle" title={subtitle}>{subtitle}</span>
            )}
            <div className="tlc-address-block mt-1" title={cleanAddress}>
              <span className="tlc-address-text">
                <MapPin size={13} className="tlc-pin-icon flex-shrink-0" aria-hidden="true" />
                <span className="tlc-address-content">{cleanAddress}</span>
              </span>
              {distanceChu && (
                <span className="tlc-dist-pill" title="Distance relative au CHU Ibn Rochd">
                  {distanceChu}
                </span>
              )}
            </div>
          </div>

          <div className="tlc-compact-right">
            {badges.length > 0 && (
              <Link href={badges[0].href} className="tlc-pill tlc-pill-sm" title={badges[0].label}>
                {badges[0].label}
              </Link>
            )}
            {phoneVisible && listing.telephone ? (
              <a
                href={`tel:${listing.telephone.replace(/\s+/g, '')}`}
                className="tlc-compact-call"
                aria-label={`Appeler ${mainTitle}`}
              >
                <Phone size={14} aria-hidden="true" />
                <span className="d-none d-sm-inline">{listing.telephone}</span>
              </a>
            ) : (
              <Link
                href={`/fiche/${listing.slug}`}
                className="tlc-compact-more"
                aria-label={`En savoir plus sur ${mainTitle}`}
              >
                <span>En savoir +</span>
              </Link>
            )}
          </div>
        </div>
      </article>
    );
  }

  // ════════════════════════════════════════════════════════════
  // NIVEAUX A & B — FEATURED (Premium) & STANDARD (Vérifiée)
  // ════════════════════════════════════════════════════════════
  return (
    <article
      className={`tlc-card tlc-card-${level} ${isLevelA ? 'tlc-card-level-a tlc-card-featured' : 'tlc-card-level-b'} listing-card`}
      id={`fiche-${listing.slug}`}
      aria-labelledby={`title-${listing.slug}`}
    >
      <div className={`tlc-card-grid ${hasRightCol ? 'has-right-col' : 'no-right-col'}`}>
        
        {/* ── COLONNE 1 : PROFIL UNIQUE (96x96, RAYON 12px, AUCUN DOUBLON) ── */}
        <div className="tlc-card-col-profile">
          <Link
            href={`/fiche/${listing.slug}`}
            className="tlc-profile-container"
            title={`Consulter la fiche complète de ${mainTitle}`}
            tabIndex={-1}
            aria-hidden="true"
          >
            {activeProfileImg ? (
              <Image
                src={activeProfileImg}
                alt={imageAlt}
                className="tlc-profile-img"
                width={96}
                height={96}
                priority={isPriority}
                loading={isPriority ? undefined : 'lazy'}
                style={{
                  objectFit: activeIsLogo ? 'contain' : 'cover',
                  objectPosition: activeIsLogo ? 'center' : 'center top',
                  padding: activeIsLogo ? '4px' : undefined,
                  backgroundColor: activeIsLogo ? '#ffffff' : undefined,
                }}
                unoptimized={activeProfileImg.startsWith('http')}
                onError={() => {
                  if (!profileImgFailed && media.profileImage) {
                    setProfileImgFailed(true);
                  } else {
                    setFallbackImgFailed(true);
                  }
                }}
              />
            ) : (
              <div className="tlc-profile-avatar" aria-label={mainTitle}>
                <span>{media.initials}</span>
              </div>
            )}
          </Link>
          {media.photoAttribution && (
            <span className="tlc-photo-attr" title={media.photoAttribution}>
              {media.photoAttribution}
            </span>
          )}
        </div>

        {/* ── COLONNE 2 : CONTENU PRINCIPAL ALIGNÉ ── */}
        <div className="tlc-card-col-content">
          
          {/* 1. Titre (max 2 lignes, font 18px, line-height 1.3) et sous-titre (1 ligne desktop, 2 mobile, 14px gris) */}
          <div className="tlc-title-wrapper">
            <h2 id={`title-${listing.slug}`} className="tlc-card-title" title={listing.nom}>
              <Link href={`/fiche/${listing.slug}`} className="tlc-title-link" title={listing.nom}>
                {mainTitle}
              </Link>
            </h2>
            {subtitle && (
              <div className="tlc-card-subtitle" title={subtitle}>
                {subtitle}
              </div>
            )}
          </div>

          {/* 2. Ligne statut horaire en direct (fuseau Africa/Casablanca) */}
          {openStatus && (
            <div className="tlc-status-line">
              <span className={`tlc-dot tlc-dot-${openStatus.badgeClass}`} aria-hidden="true">
                ●
              </span>
              <span className={`tlc-status-txt tlc-status-${openStatus.badgeClass}`}>
                {openStatus.statusText}
              </span>
            </div>
          )}

          {/* 3. Adresse dédoublonnée sur 1 ligne + pastille distance CHU */}
          <div className="tlc-address-block" title={cleanAddress}>
            <div className="tlc-address-text">
              <MapPin size={13} className="tlc-pin-icon flex-shrink-0" aria-hidden="true" />
              <span className="tlc-address-content">{cleanAddress}</span>
            </div>
            {distanceChu && (
              <span className="tlc-dist-pill" title="Distance relative au CHU Ibn Rochd">
                {distanceChu}
              </span>
            )}
          </div>

          {/* 4. Description (3 lignes max, text-align: left STRICT, pas de justify) */}
          {listing.description && (
            <p className={`tlc-description tlc-desc-${level}`}>
              {listing.description}
            </p>
          )}

          {/* 5. Galerie miniatures : UNIQUEMENT les photos distinctes différentes du profil */}
          {media.hasGallery && (
            <div className="tlc-gallery-row" aria-label="Galerie photos de l’établissement">
              {media.galleryImages.map((photo, pIdx) => (
                !brokenThumbs[pIdx] && (
                  <Link
                    key={photo.id || pIdx}
                    href={`/fiche/${listing.slug}`}
                    className="tlc-thumb-link"
                    title={`Voir photo ${pIdx + 1} de ${mainTitle}`}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt || `${mainTitle} photo ${pIdx + 1}`}
                      className="tlc-thumb-img"
                      loading="lazy"
                      width={88}
                      height={72}
                      sizes="88px"
                      placeholder="blur"
                      blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iNzIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2YwZjBmMCIvPjwvc3ZnPg=="
                      onError={() => setBrokenThumbs((prev) => ({ ...prev, [pIdx]: true }))}
                    />
                  </Link>
                )
              ))}
            </div>
          )}

          {/* 6. Rangée d'actions discrètes : boutons contour 36px (Appeler / WhatsApp / Itinéraire / Site web) */}
          <div className="tlc-actions-row tlc-card-actions">
            {phoneVisible && listing.telephone && (
              <a
                href={`tel:${listing.telephone.replace(/\s+/g, '')}`}
                className="tlc-action-btn"
                aria-label={`Appeler ${mainTitle}`}
              >
                <Phone size={14} aria-hidden="true" />
                <span>Appeler</span>
              </a>
            )}

            {allContactVisible && cleanWhatsapp && (
              <a
                href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                  `Bonjour, je vous contacte depuis l'Annuaire du Quartier des Hôpitaux au sujet de vos services.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tlc-action-btn tlc-action-wa"
                aria-label={`Contacter ${mainTitle} sur WhatsApp`}
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tlc-action-btn"
              aria-label={`Itinéraire Google Maps vers ${mainTitle}`}
            >
              <Navigation size={14} aria-hidden="true" />
              <span>Itinéraire</span>
            </a>

            {allContactVisible && listing.siteWeb && (
              <a
                href={listing.siteWeb.startsWith('http') ? listing.siteWeb : `https://${listing.siteWeb}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tlc-action-btn"
                aria-label={`Consulter le site web de ${mainTitle}`}
              >
                <Globe size={14} aria-hidden="true" />
                <span>Site web</span>
              </a>
            )}

            {/* Pour les fiches gratuites : Bouton En savoir + vers la fiche (uniquement si la colonne droite ne l'affiche pas déjà) */}
            {isFree && !hasRightCol && (
              <Link
                href={`/fiche/${listing.slug}`}
                className="tlc-action-btn fw-semibold text-primary"
                aria-label={`En savoir plus sur ${mainTitle}`}
              >
                <span>En savoir + →</span>
              </Link>
            )}
          </div>

        </div>

        {/* ── COLONNE 3 (Desktop 240px fixe) : NOTE + BADGE HAUT, BOUTON RDV, PASTILLES JAUNES ── */}
        {hasRightCol && (
          <div className="tlc-card-col-right">
            
            {/* 1. Note + Badge alignés à droite sur UNE SEULE ligne */}
            <div className="tlc-right-badges-row">
              {hasValidRating && (
                <div className="tlc-rating-badge" title={`${avgNote.toFixed(1)} sur 5 (${reviewCount} avis)`}>
                  <Star size={13} className="text-warning fill-warning" aria-hidden="true" />
                  <span className="tlc-rating-val">{avgNote.toFixed(1).replace('.', ',')}</span>
                  <span className="tlc-rating-count">· {reviewCount === 1 ? '1 avis' : `${reviewCount} avis`}</span>
                </div>
              )}

              {plan === 'sponsor' ? (
                <span className="tlc-badge-status tlc-badge-sponsor" title="Établissement Sponsorisé" style={{ background: '#ffce00', color: '#000', fontWeight: 700 }}>
                  <Sparkles size={12} aria-hidden="true" /> Sponsorisé
                </span>
              ) : plan === 'premium' ? (
                <span className="tlc-badge-status tlc-badge-verif tlc-badge-verified" title="Établissement Vérifié">
                  <CheckCircle2 size={12} aria-hidden="true" /> Vérifié
                </span>
              ) : null}
            </div>

            {/* 2. Bouton "Prendre rendez-vous" (si payant) ou "En savoir +" (si gratuit) */}
            {allContactVisible && rdvUrl ? (
              <a
                href={rdvUrl}
                target={cleanWhatsapp ? '_blank' : undefined}
                rel={cleanWhatsapp ? 'noopener noreferrer' : undefined}
                className="tlc-btn-rdv"
                aria-label={`Prendre rendez-vous avec ${mainTitle}`}
              >
                <Calendar size={15} aria-hidden="true" />
                <span className="tlc-btn-rdv-full">Prendre rendez-vous</span>
                <span className="tlc-btn-rdv-short">Rendez-vous</span>
              </a>
            ) : (
              <Link
                href={`/fiche/${listing.slug}`}
                className="tlc-btn-rdv"
                style={{ backgroundColor: 'var(--qh-blue, #0c4891)' }}
                aria-label={`En savoir plus sur ${mainTitle}`}
              >
                <span className="tlc-btn-rdv-full">En savoir +</span>
                <span className="tlc-btn-rdv-short">Voir</span>
              </Link>
            )}

            {/* 3. Badges jaunes courts (catégorie + max 2 services, puis +N) */}
            {(badges.length > 0 || extraServicesCount > 0) && (
              <div className="tlc-pills-stack" aria-label="Catégories et prestations">
                {badges.map((badge, idx) => (
                  <Link
                    key={idx}
                    href={badge.href}
                    className="tlc-pill"
                    title={badge.label}
                  >
                    {badge.label}
                  </Link>
                ))}
                {extraServicesCount > 0 && (
                  <Link
                    href={`/fiche/${listing.slug}`}
                    className="tlc-pill tlc-pill-more"
                    title={`Voir les ${extraServicesCount} autres prestations et spécialités`}
                  >
                    +{extraServicesCount}
                  </Link>
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </article>
  );
}

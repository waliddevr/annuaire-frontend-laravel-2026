'use client';
// src/components/listings/ListingRow.tsx
// Vue liste horizontale 100% Yelp (Photo à gauche, étoiles rouges, avis, badges)

import Link from 'next/link';
import type { ListingCard as ListingCardType } from '@/types';
import { isOpenNow } from '@/lib/isOpenNow';
import { StarRating } from '@/components/ui/StarRating';
import { getListingMedia } from '@/lib/listingMedia';
import { getCategoryIllustration } from '@/lib/categoryIllustrations';
import { SafeImage } from '@/components/ui/SafeImage';

interface Props {
  listing: ListingCardType & {
    logoUrl?: string | null;
    profileImageUrl?: string | null;
    image?: string | null;
  };
  index?: number;
}

export function ListingRow({ listing, index }: Props) {
  const ouvert = isOpenNow(listing.horaires);
  const isDemo = listing.nom.startsWith('[DÉMO]');
  const media = getListingMedia({
    nom: listing.nom,
    logoUrl: listing.logoUrl,
    profileImageUrl: listing.profileImageUrl || listing.image,
    coverPhoto: listing.coverPhoto,
    categorySlug: listing.categorie?.slug,
    photos: listing.photos,
  });
  const coverImg = media.profileImage || getCategoryIllustration(listing.categorie?.slug);

  return (
    <div className="yelp-business-card p-3 mb-3">
      <div className="row g-3 align-items-center">
        {/* Photo à gauche */}
        <div className="col-md-4">
          <div className="card-img-wrapper rounded" style={{ backgroundColor: media.profileType === 'logo' ? '#ffffff' : '#f1f5f9' }}>
            <Link href={`/fiche/${listing.slug}`}>
              <SafeImage
                src={coverImg}
                fallbackSrc={getCategoryIllustration(listing.categorie?.slug)}
                alt={media.profileAlt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: media.profileType === 'logo' ? 'contain' : 'cover',
                  objectPosition: media.profileType === 'logo' ? 'center' : 'center top',
                }}
              />
            </Link>
            {isDemo && (
              <span style={{ position: 'absolute', top: 8, left: 8, zIndex: 5 }} className="badge-demo">
                DÉMO
              </span>
            )}
          </div>
        </div>

        {/* Détails à droite */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-start mb-1">
            <h5 className="fw-bold mb-0">
              <Link href={`/fiche/${listing.slug}`} className="text-dark text-decoration-none">
                {index ? `${index}. ` : ''}{listing.nom}
              </Link>
            </h5>
            {listing.verified && (
              <span className="yelp-badge-verified">
                ✓ Vérifié
              </span>
            )}
          </div>

          {/* Étoiles Yelp */}
          <div className="d-flex align-items-center gap-2 mb-2">
            <StarRating note={listing.notesMoyenne || 5.0} />
            <span className="text-secondary small fw-semibold">
              {listing.nbAvis || 1} avis
            </span>
            <span className="text-muted small">• {listing.categorie.nom}</span>
          </div>

          <p className="text-muted small mb-1">
            📍 {listing.adresse} — Casablanca
          </p>

          <div className="mb-2">
            {ouvert === true ? (
              <span className="yelp-badge-status open">● Ouvert maintenant</span>
            ) : ouvert === false ? (
              <span className="yelp-badge-status closed">● Fermé actuellement</span>
            ) : null}
          </div>

          {/* Citation Yelp */}
          <div className="yelp-review-snippet py-1 px-2 mb-3">
            💬 &ldquo;Très satisfait de l&apos;accueil et du suivi médical dans ce quartier.&rdquo;
          </div>

          <div className="d-flex gap-2">
            {listing.telephone && (
              <a href={`tel:${listing.telephone}`} className="btn btn-sm btn-outline-dark">
                📞 Appeler
              </a>
            )}
            {listing.whatsapp && (
              <a
                href={`https://wa.me/${listing.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-success"
                style={{ background: '#25D366', borderColor: '#25D366' }}
              >
                💬 WhatsApp
              </a>
            )}
            <Link href={`/fiche/${listing.slug}`} className="btn btn-sm btn-yelp ms-auto">
              Voir la fiche →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

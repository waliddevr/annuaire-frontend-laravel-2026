// src/app/fiche/[slug]/page.tsx
// Fiche détail 100% Yelp avec bannière mosaïque, barre d'actions, avis et histogramme

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';
import { SchemaOrg } from '@/components/ui/SchemaOrg';
import { isOpenNow } from '@/lib/isOpenNow';
import { StarRating } from '@/components/ui/StarRating';
import { MiniMap } from '@/components/detail/MiniMap';
import { ReviewForm } from '@/components/detail/ReviewForm';
import { FicheGallery } from '@/components/fiche/FicheGallery';
import { getGoogleMapsUrl } from '@/utils/maps';
import { isValidGoogleUrl } from '@/lib/maps';
import { getListingMedia, normalizeImageUrl } from '@/lib/listingMedia';
import { getCategoryIllustration } from '@/lib/categoryIllustrations';
import { SafeImage } from '@/components/ui/SafeImage';
import { MapPin, Phone, MessageCircle, Mail, Globe, FileText, ClipboardList, ExternalLink, Navigation, Check, ShieldCheck, Star, Tag, Lock, Sparkles } from 'lucide-react';
import {
  getListingPlan,
  canViewPhone,
  canViewAllContact,
  maskPhone,
  maskEmail,
  maskWebsite,
  maskAddressNumber,
} from '@/lib/monetization';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const listing = await prisma.listing.findUnique({
    where: { slug },
    include: { categorie: true },
  });

  if (!listing) return { title: 'Fiche introuvable' };

  const activiteOuSpecialite = listing.specialite || listing.categorie?.nom || 'Professionnel';
  const shortDesc = listing.description?.slice(0, 110) || 'Coordonnées et informations détaillées';
  const candidateTitle = `${listing.nom} — ${activiteOuSpecialite}, Casablanca`;
  const seoTitle =
    listing.slug === 'faculte-de-medecine-et-de-pharmacie-de-casablanca-fmpc'
      ? 'FMPC Casablanca : Adresse, Contact & Accès'
      : candidateTitle.length <= 60
        ? candidateTitle
        : listing.nom.length <= 46
          ? `${listing.nom} | Casablanca`
          : `${listing.nom.slice(0, 45).trim()}… | Casablanca`;

  return {
    title: {
      absolute: seoTitle,
    },
    description: `${listing.nom} est ${activiteOuSpecialite.toLowerCase()} situé au Quartier des Hôpitaux à Casablanca. ${shortDesc}. Adresse, horaires, services et itinéraire.`,
    alternates: {
      canonical: `https://quartierdeshopitaux.ma/fiche/${listing.slug}`,
    },
    openGraph: {
      type: 'website',
      locale: 'fr_MA',
      url: `https://quartierdeshopitaux.ma/fiche/${listing.slug}`,
      title: `${listing.nom} — ${activiteOuSpecialite} au Quartier des Hôpitaux`,
      description: `${listing.nom} est ${activiteOuSpecialite.toLowerCase()} situé au Quartier des Hôpitaux à Casablanca. ${shortDesc}.`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${listing.nom} — ${activiteOuSpecialite}`,
      description: `${listing.nom} au Quartier des Hôpitaux, Casablanca. ${shortDesc}.`,
    },
  };
}

export default async function FichePage({ params }: Props) {
  const { slug } = await params;

  const listing = await prisma.listing.findUnique({
    where: { slug, statut: 'PUBLIE' },
    include: {
      categorie: { include: { parent: true } },
      photos: { orderBy: [{ estCover: 'desc' }, { ordre: 'asc' }] },
      images: { orderBy: { position: 'asc' } },
      reviews: {
        where: { statut: 'APPROUVE' },
        include: { auteur: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!listing) notFound();

  // Incrémenter vues
  await prisma.listing.update({
    where: { id: listing.id },
    data: { vues: { increment: 1 } },
  });

  const ouvert = isOpenNow(listing.horaires);
  let horairesObj: Record<string, string> = {};
  try {
    if (listing.horaires) horairesObj = JSON.parse(listing.horaires);
  } catch {}

  const rubriqueLower = (listing.categorie.rubrique || '').toLowerCase();
  const isSante =
    rubriqueLower.includes('santé') ||
    rubriqueLower.includes('sante') ||
    listing.categorie.parent?.slug === 'sante' ||
    ['sante', 'medecins', 'pharmacies', 'cliniques', 'dentistes', 'laboratoires', 'radiologie'].includes(listing.categorie.slug);
  const isDemo = listing.nom.startsWith('[DÉMO]');

  const totalReviews = listing.reviews.length;
  const noteMoy = totalReviews > 0
    ? (listing.reviews.reduce((sum, r) => sum + r.note, 0) / totalReviews).toFixed(1)
    : (listing.notesMoyenne ? listing.notesMoyenne.toFixed(1) : '0.0');

  // Monétisation et droits d'affichage des coordonnées selon le plan
  const plan = getListingPlan(listing.plan);
  const phoneVisible = canViewPhone(plan);
  const allContactVisible = canViewAllContact(plan);
  const isFreePlan = plan === 'free';
  const displayAddress = isFreePlan ? maskAddressNumber(listing.adresse) : listing.adresse;
  const safeQuartier = (listing.quartier || 'Quartier des Hôpitaux').replace(/^[,.\s·-]+|[,.\s·-]+$/g, '') || 'Quartier des Hôpitaux';

  // Distribution des notes pour l'histogramme Yelp
  const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  listing.reviews.forEach((r) => {
    if (counts[r.note] !== undefined) counts[r.note]++;
  });

  // Médias propres selon les règles strictes (zéro doublon, profil unique)
  const media = getListingMedia({
    nom: listing.nom,
    logoUrl: listing.logoUrl,
    profileImageUrl: listing.profileImageUrl,
    categorySlug: listing.categorie?.slug,
    photos: listing.photos,
    images: listing.images,
  }, { maxGallery: 10 });

  // Combiner galleryImages (JSON) et les relations photos/images sans doublon ni répétition du profil
  const combinedGallery: { url: string; alt?: string | null }[] = [];
  const seenGalleryUrls = new Set<string>();
  const normalizedProfile = normalizeImageUrl(media.profileImage);
  if (normalizedProfile) {
    seenGalleryUrls.add(normalizedProfile);
  }
  if (listing.galleryImages) {
    try {
      const parsed = JSON.parse(listing.galleryImages);
      if (Array.isArray(parsed)) {
        parsed.forEach((u, idx) => {
          if (typeof u === 'string' && u.trim().length > 0) {
            const clean = u.trim();
            const norm = normalizeImageUrl(clean);
            if (norm && !seenGalleryUrls.has(norm)) {
              seenGalleryUrls.add(norm);
              combinedGallery.push({ url: clean, alt: `${listing.nom} - Photo ${idx + 1}` });
            }
          }
        });
      }
    } catch {}
  }
  if (media.galleryImages.length > 0) {
    for (const g of media.galleryImages) {
      const norm = normalizeImageUrl(g.url);
      if (g.url && norm && !seenGalleryUrls.has(norm)) {
        seenGalleryUrls.add(norm);
        combinedGallery.push({ url: g.url, alt: g.alt || listing.nom });
      }
    }
  }

  const siteBase = 'https://quartierdeshopitaux.ma';
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: siteBase },
      { '@type': 'ListItem', position: 2, name: listing.categorie.rubrique || (isSante ? 'Santé' : 'Annuaire'), item: `${siteBase}${isSante ? '/sante' : '/annuaire'}` },
      { '@type': 'ListItem', position: 3, name: listing.categorie.nom, item: `${siteBase}/annuaire?categorie=${listing.categorie.slug}` },
      { '@type': 'ListItem', position: 4, name: listing.nom, item: `${siteBase}/fiche/${listing.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
      />
      <SchemaOrg
        schemaType="business"
        type={
          listing.categorie.slug === 'pharmacies' ? 'Pharmacy' :
          listing.categorie.slug === 'medecins' || listing.categorie.slug.includes('medecin') ? 'Physician' :
          listing.categorie.slug === 'cliniques' || listing.categorie.slug.includes('clinique') ? 'MedicalClinic' :
          listing.categorie.slug.includes('laboratoire') || listing.categorie.slug === 'radiologie' ? 'MedicalBusiness' :
          listing.categorie.slug === 'dentistes' || listing.categorie.slug === 'chirurgiens-dentistes' ? 'Dentist' :
          listing.categorie.slug === 'climatisation' || listing.categorie.slug === 'climatisation-installations' ? 'HVACBusiness' :
          listing.categorie.slug === 'plombier' ? 'Plumber' :
          listing.categorie.slug === 'electricien' ? 'Electrician' :
          listing.categorie.slug === 'peintre' ? 'HousePainter' :
          listing.categorie.slug === 'serrurier' ? 'Locksmith' :
          listing.categorie.slug === 'notaires' ? 'Notary' :
          listing.categorie.slug === 'avocats' ? 'LegalService' :
          listing.categorie.slug === 'agences-immobilieres' ? 'RealEstateAgent' :
          listing.categorie.slug === 'location-voitures' || listing.categorie.slug === 'location-de-voitures' ? 'AutoRental' :
          ['deratisation', 'macon', 'menuisier', 'carreleur', 'nettoyage', 'vitrier'].includes(listing.categorie.slug) ? 'HomeAndConstructionBusiness' :
          'LocalBusiness'
        }
        name={listing.nom}
        description={listing.description ?? undefined}
        url={`${siteBase}/fiche/${listing.slug}`}
        telephone={listing.telephone ?? undefined}
        image={
          media.profileImage
            ? media.profileImage.startsWith('http')
              ? media.profileImage
              : `${siteBase}${media.profileImage}`
            : undefined
        }
        hasMap={getGoogleMapsUrl(listing)}
        geo={
          listing.lat && listing.lng
            ? { latitude: listing.lat, longitude: listing.lng }
            : undefined
        }
        address={{
          streetAddress: listing.adresse,
          addressLocality: 'Casablanca',
          addressCountry: 'MA',
        }}
      />

      <main style={{ background: '#f8fafd', overflowX: 'hidden' }}>
        {/* 1. NOUVEAU HEADER DE FICHE PRO PRESTIGE & CLAIR (SANS MASQUAGE DE PHOTO) */}
        <section className="fiche-hero-section">
          <div className="container">
            <nav aria-label="breadcrumb" className="py-2">
              <ol className="breadcrumb small mb-0">
                <li className="breadcrumb-item"><Link href="/" className="text-decoration-none" style={{ color: 'var(--brand-blue)' }}>Accueil</Link></li>
                <li className="breadcrumb-item">
                  <Link href={isSante ? '/sante' : '/annuaire'} className="text-decoration-none" style={{ color: 'var(--brand-blue)' }}>
                    {listing.categorie.rubrique || (isSante ? 'Santé' : 'Annuaire')}
                  </Link>
                </li>
                <li className="breadcrumb-item"><Link href={`/annuaire?categorie=${listing.categorie.slug}`} className="text-decoration-none" style={{ color: 'var(--brand-blue)' }}>{listing.categorie.nom}</Link></li>
                <li className="breadcrumb-item active text-muted text-truncate" aria-current="page" style={{ maxWidth: '300px' }}>{listing.nom}</li>
              </ol>
            </nav>

            <div className="fiche-profile-card">
              <div className="row g-4 align-items-center">
                {/* PHOTO PRINCIPALE (HAUTE QUALITÉ, NON ROGNÉE, COULEURS NATURELLES) */}
                <div className="col-lg-4 col-md-5">
                  <div
                    className="fiche-main-photo-wrapper"
                    style={{ background: media.profileType === 'logo' ? '#ffffff' : '#f1f5f9' }}
                  >
                    {media.profileImage ? (
                      <SafeImage
                        src={media.profileImage}
                        fallbackSrc={getCategoryIllustration(listing.categorie?.slug)}
                        alt={media.profileAlt}
                        className="fiche-main-photo"
                        style={{
                          objectFit: media.profileType === 'logo' ? 'contain' : 'cover',
                          objectPosition: media.profileType === 'logo' ? 'center' : 'center top',
                          padding: media.profileType === 'logo' ? '12px' : undefined,
                        }}
                      />
                    ) : (
                      <div className="fiche-main-avatar-placeholder d-flex align-items-center justify-content-center bg-light text-primary fw-bold" style={{ height: '240px', borderRadius: '12px', fontSize: '2.5rem' }}>
                        <span>{media.initials}</span>
                      </div>
                    )}
                    {plan === 'sponsor' ? (
                      <span className="badge-plan-sponsor">
                        <Sparkles size={13} className="me-1" /> Sponsorisé
                      </span>
                    ) : (plan === 'premium' || (plan === 'basic' && listing.verified)) ? (
                      <span className="badge-plan-verified">
                        <ShieldCheck size={13} className="me-1" /> Vérifié
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* INFORMATIONS PRINCIPALES & IDENTITÉ */}
                <div className="col-lg-8 col-md-7">
                  <div className="fiche-info-content">
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                      <span className="badge-category-pill">
                        {listing.categorie.nom}
                      </span>
                      {listing.specialite &&
                        listing.specialite.toLowerCase().trim() !== listing.categorie.nom.toLowerCase().trim() && (
                        <span className="badge-specialite-pill">
                          {isSante ? '🩺 ' : ''}{listing.specialite}
                        </span>
                      )}
                      {ouvert === true ? (
                        <span className="badge-status-open">
                          ● Ouvert maintenant
                        </span>
                      ) : ouvert === false ? (
                        <span className="badge-status-closed">
                          ● Fermé actuellement
                        </span>
                      ) : (
                        <span className="badge-status-neutral">
                          Horaires d&apos;ouverture
                        </span>
                      )}
                    </div>

                    <h1 className="fiche-title">
                      {listing.nom}
                    </h1>

                    {/* ÉTOILES YELP & NOTE */}
                    <div className="d-flex align-items-center gap-2 gap-sm-3 mb-3 flex-wrap">
                      {totalReviews > 0 ? (
                        <div className="d-flex align-items-center gap-2">
                          <StarRating note={parseFloat(noteMoy)} />
                          <span className="fw-bold fs-5" style={{ color: '#0c4891' }}>{noteMoy}</span>
                          <span className="text-muted small">({totalReviews} avis vérifié{totalReviews > 1 ? 's' : ''})</span>
                        </div>
                      ) : (
                        <div className="d-flex align-items-center gap-2">
                          <StarRating note={0} />
                          <span className="text-muted small">Aucun avis pour le moment</span>
                        </div>
                      )}
                      <span className="text-muted d-none d-sm-inline">•</span>
                      <span className="text-secondary small fw-medium d-inline-flex align-items-center gap-1">
                        <MapPin size={13} style={{ color: 'var(--qh-blue, #0c4891)' }} />
                        <span>{`${safeQuartier}, Casablanca`}</span>
                      </span>
                    </div>

                    <p className="text-muted small mb-4 fiche-short-desc">
                      {listing.description?.slice(0, 180)}...
                    </p>

                    {/* BOUTONS D'ACTIONS RAPIDES */}
                    <div className="fiche-actions-group d-flex flex-wrap align-items-center gap-2">
                      {allContactVisible && listing.whatsapp && (
                        <a
                          href={`https://wa.me/${listing.whatsapp.replace(/\D/g, '')}?text=Bonjour,%20je%20vous%20contacte%20depuis%20l'annuaire%20du%20Quartier%20des%20Hôpitaux`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-action-whatsapp"
                        >
                          <MessageCircle size={16} aria-hidden="true" />
                          <span>WhatsApp direct</span>
                        </a>
                      )}
                      {phoneVisible && listing.telephone && (
                        <a href={`tel:${listing.telephone}`} className="btn-action-phone">
                          <Phone size={16} aria-hidden="true" />
                          <span>Appeler ({listing.telephone})</span>
                        </a>
                      )}
                      {isFreePlan && (
                        <a
                          href={`https://wa.me/212661934524?text=${encodeURIComponent(`Bonjour, je souhaite réclamer ou valoriser la fiche de mon établissement : ${listing.nom} sur l'annuaire du Quartier des Hôpitaux.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-action-claim"
                        >
                          <Lock size={15} aria-hidden="true" />
                          <span>Réclamer ma fiche</span>
                        </a>
                      )}
                      <a
                        href={getGoogleMapsUrl(listing)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="maps-button"
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                        </svg>
                        <span>Voir sur Google Maps</span>
                      </a>
                      {listing.googleMapsUrl && isValidGoogleUrl(listing.googleMapsUrl) && (
                        <a
                          href={listing.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-action-google-reviews"
                        >
                          <Star size={15} style={{ color: '#FBBC05', fill: '#FBBC05' }} aria-hidden="true" />
                          <span>Avis Google ↗</span>
                        </a>
                      )}
                      <a href="#write-review" className="btn-action-review">
                        <Star size={15} aria-hidden="true" />
                        <span>Donner un avis</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CONTENU PRINCIPAL (GRILLE YELP 8 COLONNES / 4 COLONNES) */}
        <div className="container py-5">
          {isSante && <MedicalDisclaimer compact />}

          <div className="row g-4 g-lg-5">
            {/* COLONNE GAUCHE (8 COLS) */}
            <div className="col-lg-8">
              {/* COMMODITÉS & POINTS FORTS YELP */}
              <div className="card border p-4 rounded-3 mb-4 shadow-sm">
                <h5 className="fw-bold mb-3">Points forts & Commodités</h5>
                <div className="row g-3">
                  <div className="col-md-6 d-flex align-items-center gap-2">
                    <Check size={16} className="text-success flex-shrink-0" />
                    <span>Paiement en espèces & Carte Bancaire</span>
                  </div>
                  <div className="col-md-6 d-flex align-items-center gap-2">
                    <Check size={16} className="text-success flex-shrink-0" />
                    <span>Accès personnes à mobilité réduite (PMR)</span>
                  </div>
                  <div className="col-md-6 d-flex align-items-center gap-2">
                    <Check size={16} className="text-success flex-shrink-0" />
                    <span>Prise de rendez-vous téléphonique ou WhatsApp</span>
                  </div>
                  <div className="col-md-6 d-flex align-items-center gap-2">
                    <Check size={16} className="text-success flex-shrink-0" />
                    <span>Établissement climatisé</span>
                  </div>
                </div>
              </div>

              {/* À PROPOS DE L'ÉTABLISSEMENT */}
              <section className="mb-5">
                <h4 className="fw-bold mb-3">À propos de cet établissement</h4>
                <div className="text-secondary" style={{ lineHeight: '1.8' }}>
                  {listing.description ? (
                    <p>{listing.description}</p>
                  ) : (
                    <p>
                      Situé en plein cœur du Quartier des Hôpitaux à Casablanca, cet établissement met à votre disposition des services de qualité assurés par des professionnels qualifiés. Facile d&apos;accès, proche des transports et des grandes artères du quartier.
                    </p>
                  )}
                </div>
              </section>

              {/* GALERIE PHOTOS */}
              <FicheGallery images={combinedGallery} establishmentName={listing.nom} />

              {/* HORAIRES D'OUVERTURE DÉTAILLÉS */}
              <section className="mb-5">
                <h4 className="fw-bold mb-3">Horaires d&apos;ouverture</h4>
                <div className="card border p-3 rounded-3">
                  <div className="row g-2">
                    <div className="col-md-6">
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Lundi</span>
                        <span className="text-muted">{horairesObj.lundi || '09:00 - 18:00'}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Mardi</span>
                        <span className="text-muted">{horairesObj.mardi || '09:00 - 18:00'}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Mercredi</span>
                        <span className="text-muted">{horairesObj.mercredi || '09:00 - 18:00'}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Jeudi</span>
                        <span className="text-muted">{horairesObj.jeudi || '09:00 - 18:00'}</span>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Vendredi</span>
                        <span className="text-muted">{horairesObj.vendredi || '09:00 - 12:30 / 14:30 - 18:00'}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Samedi</span>
                        <span className="text-muted">{horairesObj.samedi || '09:00 - 13:00'}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1 border-bottom">
                        <span className="fw-semibold">Dimanche</span>
                        <span className="text-danger fw-semibold">{horairesObj.dimanche || 'Fermé'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* HISTOGRAMME DES AVIS YELP */}
              <section id="reviews" className="mb-5">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h4 className="fw-bold mb-0">Avis de la communauté</h4>
                  <a href="#write-review" className="btn btn-sm btn-yelp">
                    Écrire un avis
                  </a>
                </div>

                <div className="card border p-4 rounded-3 mb-4 shadow-sm">
                  <div className="row align-items-center g-4">
                    <div className="col-md-4 text-center border-end">
                      <div className="display-4 fw-bold text-dark">{totalReviews > 0 ? noteMoy : '—'}</div>
                      <div className="mb-2">
                        <StarRating note={totalReviews > 0 ? parseFloat(noteMoy) : 0} />
                      </div>
                      <div className="text-muted small">
                        {totalReviews > 0
                          ? `Basé sur ${totalReviews} avis vérifié${totalReviews > 1 ? 's' : ''}`
                          : 'Aucun avis vérifié pour le moment'}
                      </div>
                    </div>

                    <div className="col-md-8">
                      <div className="yelp-histogram">
                        {[5, 4, 3, 2, 1].map((s) => {
                          const baseTotal = totalReviews || 1;
                          const pct = Math.round((counts[s] / baseTotal) * 100);
                          return (
                            <div key={s} className="yelp-histogram-row">
                              <span style={{ width: '60px' }}>{s} étoiles</span>
                              <div className="yelp-histogram-bar">
                                <div className="yelp-histogram-fill" style={{ width: `${pct}%` }} />
                              </div>
                              <span style={{ width: '35px', textAlign: 'right' }} className="text-muted">
                                {counts[s]}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* FORMULAIRE DE DÉPÔT D'AVIS YELP */}
                <ReviewForm listingId={listing.id} listingNom={listing.nom} />

                {/* LISTE DES AVIS CLIENTS */}
                <div className="reviews-list">
                  {listing.reviews.length === 0 ? (
                    <div className="card border p-4 text-center rounded-3 bg-light">
                      <p className="text-muted mb-0">
                        Soyez le premier à donner votre avis sur <strong>{listing.nom}</strong> !
                      </p>
                    </div>
                  ) : (
                    listing.reviews.map((rev) => (
                      <div key={rev.id} className="card border p-4 rounded-3 mb-3 shadow-sm">
                        <div className="d-flex align-items-center gap-3 mb-3">
                          <div
                            style={{
                              width: '42px',
                              height: '42px',
                              borderRadius: '50%',
                              background: '#e0e0e0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                              color: '#444',
                            }}
                          >
                            {rev.auteur.name[0]}
                          </div>
                          <div>
                            <div className="fw-bold">{rev.auteur.name}</div>
                            <div className="text-muted small">Casablanca • Avis certifié</div>
                          </div>
                        </div>

                        <div className="d-flex align-items-center gap-2 mb-2">
                          <StarRating note={rev.note} />
                          <span className="text-muted small">
                            {new Date(rev.createdAt).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                        </div>

                        {rev.titre && <h6 className="fw-bold mb-2">{rev.titre}</h6>}
                        <p className="text-secondary mb-0" style={{ lineHeight: '1.6' }}>
                          {rev.contenu}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>

            {/* COLONNE DROITE STICKY YELP (4 COLS) */}
            <aside className="col-lg-4">
              <div className="card border rounded-3 p-4 shadow-sm sticky-top" style={{ top: '140px' }}>
                <h5 className="fw-bold mb-3">Coordonnées & Accès</h5>

                {/* MINI CARTE LEAFLET AVEC PIN */}
                <div className="mb-3">
                  <MiniMap
                    lat={listing.lat || 33.5731}
                    lng={listing.lng || -7.5898}
                    nom={listing.nom}
                    adresse={displayAddress}
                    googleMapsUrl={listing.googleMapsUrl}
                    googlePlaceId={listing.googlePlaceId}
                    isMedical={isSante}
                  />
                </div>

                <div className="mb-3">
                  <div className="fw-bold small text-muted text-uppercase mb-1">Adresse</div>
                  <div className="fw-semibold d-flex align-items-start gap-2">
                    <MapPin size={16} className="text-danger flex-shrink-0" style={{ marginTop: '3px' }} />
                    <span>{displayAddress}</span>
                  </div>
                  <div className="small text-muted mb-2">{safeQuartier}, Casablanca</div>
                  <a
                    href={getGoogleMapsUrl(listing)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="maps-button w-100 justify-content-center text-center"
                    style={{ padding: '9px 16px', fontSize: '13px' }}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                    </svg>
                    Voir sur Google Maps ↗
                  </a>
                  {listing.googleMapsUrl && isValidGoogleUrl(listing.googleMapsUrl) && (
                    <div className="mt-2 pt-2 border-top">
                      <a
                        href={listing.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="small fw-bold d-inline-flex align-items-center gap-1 text-decoration-none"
                        style={{ color: '#1a73e8' }}
                      >
                        <Star size={13} style={{ color: '#FBBC05', fill: '#FBBC05' }} /> Voir les avis sur Google ↗
                      </a>
                    </div>
                  )}
                </div>

                {/* TÉLÉPHONE FIXE / DIRECT */}
                {listing.telephone && (
                  <div className="mb-3">
                    <div className="fw-bold small text-muted text-uppercase mb-1">Téléphone</div>
                    {phoneVisible ? (
                      <a href={`tel:${listing.telephone}`} className="btn btn-outline-dark w-100 fw-bold">
                        <Phone size={16} className="me-2" /> {listing.telephone}
                      </a>
                    ) : (
                      <div className="contact-masked w-100 p-2 border rounded bg-white">
                        <span className="contact-value" aria-hidden="true">{maskPhone(listing.telephone)}</span>
                        <div className="contact-overlay px-2">
                          <Phone size={15} className="me-2 text-muted" />
                          <span>{maskPhone(listing.telephone)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* WHATSAPP */}
                {listing.whatsapp && (
                  <div className="mb-3">
                    <div className="fw-bold small text-muted text-uppercase mb-1">WhatsApp</div>
                    {allContactVisible ? (
                      <a
                        href={`https://wa.me/${listing.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-success w-100 fw-bold"
                        style={{ background: '#25D366', borderColor: '#25D366' }}
                      >
                        <MessageCircle size={16} className="me-2" /> Discuter sur WhatsApp
                      </a>
                    ) : (
                      <div className="contact-masked w-100 p-2 border rounded bg-white">
                        <span className="contact-value" aria-hidden="true">{maskPhone(listing.whatsapp)}</span>
                        <div className="contact-overlay px-2">
                          <MessageCircle size={15} className="me-2 text-muted" />
                          <span>{maskPhone(listing.whatsapp)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* EMAIL */}
                {listing.email && (
                  <div className="mb-3">
                    <div className="fw-bold small text-muted text-uppercase mb-1">Email</div>
                    {allContactVisible ? (
                      <a href={`mailto:${listing.email}`} className="text-dark small text-truncate d-block">
                        <Mail size={14} className="me-1" /> {listing.email}
                      </a>
                    ) : (
                      <div className="contact-masked w-100 p-2 border rounded bg-white">
                        <span className="contact-value" aria-hidden="true">{maskEmail(listing.email)}</span>
                        <div className="contact-overlay px-2">
                          <Mail size={15} className="me-2 text-muted" />
                          <span>{maskEmail(listing.email)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SITE WEB */}
                {listing.siteWeb && (
                  <div className="mb-3">
                    <div className="fw-bold small text-muted text-uppercase mb-1">Site Web</div>
                    {allContactVisible ? (
                      <a
                        href={listing.siteWeb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary small text-truncate d-block"
                      >
                        <Globe size={14} className="me-1" /> Visiter le site officiel <ExternalLink size={12} />
                      </a>
                    ) : (
                      <div className="contact-masked w-100 p-2 border rounded bg-white">
                        <span className="contact-value" aria-hidden="true">{maskWebsite(listing.siteWeb)}</span>
                        <div className="contact-overlay px-2">
                          <Globe size={15} className="me-2 text-muted" />
                          <span>{maskWebsite(listing.siteWeb)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ENCADRÉ CTA COORDONNÉES RÉSERVÉES POUR PLAN GRATUIT */}
                {isFreePlan && (
                  <div className="claim-cta-box mb-3">
                    <div className="claim-cta-title">
                      <Lock size={18} />
                      <span>Coordonnées réservées</span>
                    </div>
                    <p className="claim-cta-text">
                      Vous êtes ce professionnel ? Contactez-nous pour afficher vos coordonnées et être contacté directement par vos patients et clients.
                    </p>
                    <a
                      href={`https://wa.me/212661934524?text=${encodeURIComponent(`Bonjour, je souhaite réclamer ou valoriser la fiche de mon établissement : ${listing.nom} sur l'annuaire du Quartier des Hôpitaux.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="claim-cta-btn"
                    >
                      <MessageCircle size={16} />
                      <span>Nous contacter sur WhatsApp</span>
                    </a>
                  </div>
                )}

                {/* DÉSACTIVÉ — pas de demande de devis pour l'instant */}
                {/*
                <div className="mb-3">
                  <Link
                    href={`/demande-de-devis?societe=${encodeURIComponent(listing.nom)}`}
                    className="btn w-100 fw-bold text-white py-2 d-flex align-items-center justify-content-center"
                    style={{ backgroundColor: 'var(--qh-blue, #0c4891)' }}
                  >
                    <FileText size={16} className="me-2" /> Demander un devis gratuit
                  </Link>
                </div>
                */}

                {/* MENTIONS LÉGALES MAROCAINES TELECONTACT (ICE & RC) */}
                {(listing.ice || listing.rc || listing.formeJuridique) && (
                  <div className="p-3 bg-light rounded-3 border mb-3">
                    <div className="small fw-bold text-uppercase text-secondary mb-2 d-flex align-items-center">
                      <ClipboardList size={14} className="me-2" /> Mentions Légales (ICE &amp; RC)
                    </div>
                    {listing.ice && (
                      <div className="d-flex justify-content-between align-items-center small py-1 border-bottom">
                        <span className="text-muted">ICE :</span>
                        {allContactVisible ? (
                          <strong className="font-monospace text-dark">{listing.ice}</strong>
                        ) : (
                          <div className="contact-masked">
                            <span className="contact-value font-monospace" aria-hidden="true">•••••••••••••••</span>
                            <div className="contact-overlay">
                              <span className="font-monospace text-muted">•••••••••••••••</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    {listing.rc && (
                      <div className="d-flex justify-content-between small py-1 border-bottom">
                        <span className="text-muted">RC :</span>
                        <strong className="font-monospace text-dark">{listing.rc}</strong>
                      </div>
                    )}
                    {listing.formeJuridique && (
                      <div className="d-flex justify-content-between small py-1 border-bottom">
                        <span className="text-muted">Forme juridique :</span>
                        <span className="text-dark fw-medium">{listing.formeJuridique}</span>
                      </div>
                    )}
                    {listing.anneeCreation && (
                      <div className="d-flex justify-content-between small py-1">
                        <span className="text-muted">Création :</span>
                        <span className="text-dark fw-medium">{listing.anneeCreation}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* MARQUES DISTRIBUÉES */}
                {listing.marques && (
                  <div className="p-3 bg-light rounded-3 border mb-3">
                    <div className="small fw-bold text-uppercase text-secondary mb-1 d-flex align-items-center">
                      <Tag size={14} className="me-2" /> Marques &amp; Réseaux
                    </div>
                    <div className="small text-dark fw-medium">{listing.marques}</div>
                  </div>
                )}

                <hr />

                {/* RÉCLAMER LA FICHE STYLE TELECONTACT */}
                <div className="bg-light p-3 rounded-2 text-center">
                  <div className="small fw-bold mb-1">Vous êtes le dirigeant ?</div>
                  <p className="text-muted" style={{ fontSize: '0.8rem' }}>
                    Revendiquez cette fiche d&apos;entreprise, certifiez votre ICE et gérez vos devis en direct.
                  </p>
                  <a
                    href={`https://wa.me/212661934524?text=${encodeURIComponent(`Bonjour, je souhaite revendiquer ou valoriser la fiche de mon entreprise : ${listing.nom} sur l'annuaire du Quartier des Hôpitaux.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-outline-primary w-100 fw-semibold mb-2"
                  >
                    Revendiquer cette entreprise
                  </a>
                  <div className="d-flex flex-column gap-1 mt-2">
                    <Link href={`/contact?erreur=${listing.slug}`} className="small text-secondary text-decoration-none hover-underline">
                      Signaler une erreur sur la fiche
                    </Link>
                    <Link href={`/suppression-fiche?slug=${listing.slug}`} className="text-danger text-decoration-none hover-underline" style={{ fontSize: '0.76rem' }}>
                      Demander la suppression de cette fiche (Loi 09-08)
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* BARRE D'ACTIONS RAPIDES FLOTTANTE MOBILE STYLE TELECONTACT */}
      <div className="fiche-mobile-sticky-bar d-md-none">
        <div className="d-flex align-items-center justify-content-around gap-2 px-2 py-2">
          {phoneVisible && listing.telephone ? (
            <a href={`tel:${listing.telephone}`} className="btn-sticky-mobile btn-sticky-call">
              <Phone size={15} />
              <span>Appeler</span>
            </a>
          ) : isFreePlan ? (
            <a
              href={`https://wa.me/212661934524?text=${encodeURIComponent(`Bonjour, je souhaite réclamer la fiche de mon établissement : ${listing.nom} sur l'annuaire du Quartier des Hôpitaux.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sticky-mobile btn-sticky-claim"
              style={{ backgroundColor: '#ffce00', color: '#000', fontWeight: 700 }}
            >
              <Lock size={15} />
              <span>Réclamer</span>
            </a>
          ) : null}
          {allContactVisible && listing.whatsapp && (
            <a
              href={`https://wa.me/${listing.whatsapp.replace(/\D/g, '')}?text=Bonjour,%20je%20vous%20contacte%20depuis%20l'annuaire%20du%20Quartier%20des%20Hôpitaux`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sticky-mobile btn-sticky-wa"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          )}
          <a
            href={getGoogleMapsUrl(listing)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sticky-mobile btn-sticky-map"
          >
            <Navigation size={15} />
            <span>Itinéraire</span>
          </a>

          {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
          <Link
            href={`/demande-de-devis?societe=${encodeURIComponent(listing.nom)}`}
            className="btn-sticky-mobile btn-sticky-devis"
          >
            <FileText size={15} />
            <span>Devis</span>
          </Link>
          */}
        </div>
      </div>
    </>
  );
}

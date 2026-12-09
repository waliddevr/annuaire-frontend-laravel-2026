// src/app/page.tsx
// Page d'accueil officielle Quartier des Hôpitaux, Casablanca – Charte Bleu / Vert / Rouge
// Périmètre exclusif Mono-Quartier

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import dynamicImport from 'next/dynamic';

export const revalidate = 60;
import { getFiches, getFeaturedFiches, getEvents, getArticles } from '@/lib/api';
import { SITE, isInZone } from '@/config/site';
import { TelecontactSearch } from '@/components/home/TelecontactSearch';
import { FeaturedPartners, type FeaturedPartnerItem } from '@/components/FeaturedPartners';
import { PLAN_WEIGHTS, getListingPlan } from '@/lib/monetization';
import {
  Pill,
  Search,
  Building2,
  FileText,
  TrendingUp,
  Users,
  CheckCircle,
  CalendarDays,
  MapPin,
  Stethoscope,
  Star,
  PlusCircle,
  BookOpen,
} from 'lucide-react';
import { ProSectionQuotes } from '@/components/home/ProSectionQuotes';

const PopularCategoriesCarousel = dynamicImport(
  () => import('@/components/home/PopularCategoriesCarousel').then((m) => m.PopularCategoriesCarousel),
  {
    loading: () => <div style={{ height: 220, background: '#f4f6f8', borderRadius: 12 }} />,
  }
);

const QuartierMapClient = dynamicImport(
  () => import('@/components/home/QuartierMapClient').then((m) => m.QuartierMapClient),
  {
    loading: () => <div style={{ height: 420, background: '#f4f6f8', borderRadius: 12 }} />,
  }
);

export const metadata: Metadata = {
  title: 'Annuaire du Quartier des Hôpitaux Casablanca — Médecins, Commerces, Services',
  description:
    'Trouvez médecins, cliniques, pharmacies, restaurants et services au Quartier des Hôpitaux à Casablanca. Annuaire local gratuit avec adresses, horaires et itinéraires.',
  keywords: [
    'annuaire quartier des hôpitaux casablanca',
    'annuaire casablanca',
    'annuaire maroc casablanca',
    'annuaire entreprises casablanca',
    'annuaire telephone casablanca',
    'Quartier des Hôpitaux',
    'Casablanca',
  ],
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: 'https://quartierdeshopitaux.ma/',
    title: 'Annuaire du Quartier des Hôpitaux Casablanca — Médecins, Commerces, Services',
    description:
      'Trouvez médecins, cliniques, pharmacies, restaurants et services au Quartier des Hôpitaux à Casablanca.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Annuaire du Quartier des Hôpitaux Casablanca',
    description:
      'Médecins, cliniques, pharmacies de garde et services au Quartier des Hôpitaux à Casablanca.',
  },
};

function getInitials(name: string): string {
  const clean = name.replace(/^(Dr\.?|Pr\.?|Me\.?|Cabinet|Clinique|Centre)\s+/i, '').trim();
  const parts = clean.split(' ').filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return clean.slice(0, 2).toUpperCase() || 'QH';
}

export default async function HomePage() {
  const [fichesRes, featuredRes, eventsList, actualitesList, guidesList] = await Promise.all([
    getFiches({ per_page: '200' }),
    getFeaturedFiches(),
    getEvents(),
    getArticles('actualite'),
    getArticles('guide'),
  ]);

  const allFiches = fichesRes?.data || [];

  const specialties = Array.from(
    new Set(
      allFiches
        .map((f) => f.category?.name)
        .filter((n): n is string => Boolean(n))
    )
  ).sort();

  const mapListings = allFiches
    .filter((f) => f.coordinates?.lat != null && f.coordinates?.lng != null && isInZone(f.coordinates.lat, f.coordinates.lng))
    .map((f) => ({
      id: String(f.id),
      slug: f.slug,
      nom: f.name,
      lat: f.coordinates?.lat ?? null,
      lng: f.coordinates?.lng ?? null,
      adresse: f.address,
      telephone: f.contact?.phone ?? null,
      googleMapsUrl: f.google_maps_url ?? null,
      googlePlaceId: null,
      specialite: f.category?.name ?? null,
      categorie: f.category ? { nom: f.category.name, rubrique: f.category.group } : null,
    }));

  const sourcePartners = featuredRes.length > 0 ? featuredRes : allFiches.slice(0, 16);
  const formattedPartners: FeaturedPartnerItem[] = sourcePartners.map((item) => ({
    id: String(item.id),
    slug: item.slug,
    nom: item.name,
    specialite: item.category?.name ?? null,
    categorieNom: item.category?.name ?? undefined,
    categorySlug: item.category?.slug ?? null,
    adresse: item.address,
    verified: Boolean(item.is_verified),
    mise_en_avant: Boolean(item.is_featured),
    plan: item.plan,
    notesMoyenne: null,
    nbAvis: 0,
    logoUrl: item.logo || null,
    imageUrl: item.logo || item.images?.[0] || null,
    initials: getInitials(item.name),
  }));

  formattedPartners.sort((a, b) => {
    const aPlanWeight = PLAN_WEIGHTS[getListingPlan(a.plan)] + (a.mise_en_avant ? 2 : 0) + (a.verified ? 1 : 0);
    const bPlanWeight = PLAN_WEIGHTS[getListingPlan(b.plan)] + (b.mise_en_avant ? 2 : 0) + (b.verified ? 1 : 0);
    if (aPlanWeight !== bPlanWeight) return bPlanWeight - aPlanWeight;
    const aHasImg = (a.logoUrl || a.imageUrl) && !(a.logoUrl || a.imageUrl || '').includes('placeholder') ? 1 : 0;
    const bHasImg = (b.logoUrl || b.imageUrl) && !(b.logoUrl || b.imageUrl || '').includes('placeholder') ? 1 : 0;
    return bHasImg - aHasImg;
  });

  const partnersForCarousel = formattedPartners.slice(0, 16);

  const agendaEvents = (eventsList || []).slice(0, 4).map((ev) => ({
    id: String(ev.id),
    slug: ev.slug,
    titre: ev.title,
    dateDebut: ev.start_date,
    lieu: ev.location ?? '',
  }));

  const actualites = (actualitesList || []).slice(0, 3).map((a) => ({
    id: String(a.id),
    slug: a.slug,
    titre: a.title,
    extrait: a.excerpt ?? '',
    image: a.featured_image ?? null,
    createdAt: a.published_at || new Date().toISOString(),
  }));

  const guides = (guidesList || []).slice(0, 3).map((g) => ({
    id: String(g.id),
    slug: g.slug,
    titre: g.title,
    extrait: g.excerpt ?? '',
    image: g.featured_image ?? null,
    createdAt: g.published_at || new Date().toISOString(),
  }));

  const reviews: Array<{
    id: string;
    note: number;
    titre?: string | null;
    contenu: string;
    listing?: { nom: string; quartier?: string | null; slug: string } | null;
  }> = [];

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://quartierdeshopitaux.ma/#organization',
        name: 'Quartier des Hôpitaux – Annuaire',
        url: 'https://quartierdeshopitaux.ma',
        logo: 'https://quartierdeshopitaux.ma/img/logo-quartier-des-hopitaux.svg',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Casablanca',
          addressCountry: 'MA',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://quartierdeshopitaux.ma/#website',
        url: 'https://quartierdeshopitaux.ma',
        name: 'Annuaire du Quartier des Hôpitaux Casablanca',
        publisher: { '@id': 'https://quartierdeshopitaux.ma/#organization' },
        inLanguage: 'fr-MA',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://quartierdeshopitaux.ma/recherche?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <main className="telecontact-homepage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c') }}
      />
      
      {/* ── 1. HERO RECHERCHE 3 ONGLETS & 9 RACCOURCIS DE CATÉGORIES ── */}
      <TelecontactSearch specialties={specialties} />

      {/* ── 2. BLOC PHARMACIE DE GARDE ── */}
      <section className="yp-section-bg-white" aria-label="Pharmacies de garde">
        <div className="yp-container-1248">
          <div className="yp-pharmacie-card" style={{ margin: '0 auto', maxWidth: '1080px' }}>
            <div className="yp-pharmacie-box">
              <div className="d-flex align-items-center gap-3">
                <span className="yp-pulse-dot" aria-hidden="true"></span>
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                    <h2 className="fs-5 fw-bold text-dark mb-0">Pharmacies de garde</h2>
                    <span className="badge bg-success-subtle text-success border border-success-subtle fw-semibold px-2 py-0.5" style={{ fontSize: '0.72rem' }}>
                      Ouvert 24h/24 & Nuit
                    </span>
                  </div>
                  <p className="small text-muted mb-0">
                    Besoin urgent de médicaments au Quartier des Hôpitaux, Casablanca ? Trouvez les officines ouvertes la nuit, le dimanche et les jours fériés.
                  </p>
                </div>
              </div>
              <div className="mt-3 mt-md-0 flex-shrink-0">
                <Link
                  href="/pharmacies-de-garde"
                  className="btn-pharmacie-link"
                  aria-label="Consulter les pharmacies de garde au Quartier des Hôpitaux"
                >
                  <Pill size={16} />
                  <span>Consulter les gardes du quartier →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CARROUSEL DES CATÉGORIES POPULAIRES (#popular-category) ── */}
      <section className="yp-section-bg-white" aria-label="Catégories populaires">
        <PopularCategoriesCarousel />
      </section>

      {/* ── 5. CARTE DU QUARTIER DES HÔPITAUX ── */}
      {SITE.mapCenter && (
        <section className="yp-section-bg-alt" aria-label="Carte interactive du quartier">
          <div className="yp-container-1248">
            <QuartierMapClient listings={mapListings} />
          </div>
        </section>
      )}

      {/* ── 6. PARTENAIRES EN VEDETTE (CARROUSEL HORIZONTAL MODERNE) ── */}
      <FeaturedPartners partners={partnersForCarousel} />

      {/* SECTION DÉSACTIVÉE — À RÉACTIVER QUAND IL Y AURA DU CONTENU */}
      {/* ── 7. AGENDA ÉVÉNEMENTIEL & BANNIÈRE PUBLICITAIRE ──
      <section className="yp-section-bg-alt" aria-label="Agenda événementiel">
        <div className="yp-container-1248">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="fw-bold fs-4 text-dark mb-0">Agenda événementiel</h3>
            <Link href="/agenda" className="text-secondary small text-decoration-none fw-semibold">
              Consulter le calendrier complet →
            </Link>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-8 d-flex flex-column">
              <div
                className="card border shadow-sm bg-white rounded-3 p-3 p-md-4 flex-grow-1 d-flex flex-column justify-content-between"
                style={{ borderColor: 'var(--qh-border)' }}
              >
                {agendaEvents.length > 0 ? (
                  <>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {agendaEvents.map((evt) => (
                        <div key={evt.id} className="d-flex align-items-center justify-content-between p-3 rounded border bg-light">
                          <div>
                            <div className="small fw-bold d-flex align-items-center gap-2 mb-1" style={{ color: 'var(--qh-blue)' }}>
                              <span className="d-inline-flex align-items-center gap-1">
                                <CalendarDays size={14} />
                                <span>Du {new Date(evt.dateDebut).toLocaleDateString('fr-MA')} au {evt.dateFin ? new Date(evt.dateFin).toLocaleDateString('fr-MA') : ''}</span>
                              </span>
                              <span>•</span>
                              <span className="d-inline-flex align-items-center gap-1">
                                <MapPin size={14} />
                                <span>Quartier des Hôpitaux, Casablanca</span>
                              </span>
                            </div>
                            <h5 className="fw-bold fs-6 mb-1 text-dark">
                              <Link href={`/agenda/${evt.slug}`} className="text-dark text-decoration-none hover-primary">
                                {evt.titre}
                              </Link>
                            </h5>
                            <small className="text-secondary">{evt.description.slice(0, 100)}...</small>
                          </div>
                          <Link href={`/agenda/${evt.slug}`} className="btn btn-sm btn-outline-dark ms-2 text-nowrap">
                            Détails
                          </Link>
                        </div>
                      ))}
                    </div>

                    <div className="text-center">
                      <Link
                        href="/agenda"
                        className="btn fw-bold px-4 py-2 text-white"
                        style={{ backgroundColor: 'var(--qh-blue)', borderRadius: 'var(--qh-radius)' }}
                      >
                        Voir tous les événements
                      </Link>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-5 my-auto">
                    <div className="mb-3" style={{ color: 'var(--qh-blue)' }}>
                      <CalendarDays size={48} className="mx-auto opacity-75" />
                    </div>
                    <h5 className="fw-bold text-dark mb-2">Aucun événement à venir</h5>
                    <p className="text-secondary small mx-auto mb-4" style={{ maxWidth: '440px' }}>
                      Vous organisez un colloque médical, une journée de sensibilisation ou un salon au Quartier des Hôpitaux ? Proposez-le sur l&apos;annuaire.
                    </p>
                    <Link
                      href="/contact"
                      className="btn fw-bold px-4 py-2 text-white"
                      style={{ backgroundColor: 'var(--qh-blue)', borderRadius: 'var(--qh-radius)' }}
                    >
                      Proposer un événement
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4 d-flex flex-column">
              <div
                className="card border-0 shadow-sm rounded-3 p-4 text-white text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center"
                style={{ background: 'linear-gradient(135deg, var(--qh-blue-dark) 0%, #051b36 100%)' }}
              >
                <span
                  className="badge text-uppercase fw-bold mb-3 px-3 py-1"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', color: '#ffffff' }}
                >
                  Publicité & Visibilité Pro
                </span>
                <h4 className="fw-bold mb-3 fs-4 text-white" style={{ fontSize: '24px' }}>
                  Publicité & Visibilité Pro
                </h4>
                <p className="text-white opacity-90 small mb-4">
                  Mettez votre établissement en avant auprès des patients et des familles du Quartier des Hôpitaux.
                </p>
                <Link
                  href="/offres-professionnels"
                  className="btn fw-bold px-4 py-2 text-white"
                  style={{ backgroundColor: 'var(--qh-green)', borderRadius: 'var(--qh-radius)' }}
                >
                  Annoncer ici
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* SECTION DÉSACTIVÉE — À RÉACTIVER QUAND IL Y AURA DU CONTENU */}
      {/* ── 8. ACTUALITÉS DU QUARTIER (GRILLE DE 3 CARTES) ──
      <section className="yp-section-bg-white" aria-label="Actualités du Quartier des Hôpitaux">
        <div className="yp-container-1248">
          <div className="yp-articles-header">
            <div>
              <h3 className="yp-articles-title">Actualités du quartier</h3>
              <p className="yp-articles-subtitle">L&apos;actualité médicale et pratique au Quartier des Hôpitaux, Casablanca</p>
            </div>
            <Link href="/actualites" className="yp-article-link d-none d-md-inline-flex">
              Toutes les actualités →
            </Link>
          </div>

          {actualites.length > 0 ? (
            <div className="row g-4 mb-4">
              {actualites.map((art) => (
                <div key={art.id} className="col-lg-4 col-md-6 col-12">
                  <article className="yp-article-card">
                    <div style={{ aspectRatio: '16/9', overflow: 'hidden', borderRadius: '6px', position: 'relative' }} className="mb-3 bg-light">
                      <Image
                        src={art.imageUrl || '/img/sections/medecin_consultation.jpg'}
                        alt={art.titre}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <span className="yp-article-tag">
                      {new Date(art.createdAt).toLocaleDateString('fr-MA')} • {art.categorie}
                    </span>
                    <h4 className="yp-article-heading">
                      <Link href={`/actualites/${art.slug}`} className="text-dark text-decoration-none">
                        {art.titre}
                      </Link>
                    </h4>
                    <p className="yp-article-excerpt">
                      {art.extrait}
                    </p>
                    <Link
                      href={`/actualites/${art.slug}`}
                      className="yp-article-link"
                    >
                      Lire la suite →
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 px-3 bg-white rounded-3 border shadow-sm mb-4" style={{ borderColor: 'var(--yp-border)' }}>
              <FileText size={36} className="mx-auto mb-2 text-muted opacity-50" />
              <h5 className="fs-6 fw-bold text-dark mb-1">Aucune actualité pour le moment</h5>
              <p className="small text-muted mb-0">Les prochaines actualités du quartier seront diffusées ici.</p>
            </div>
          )}

          <div className="text-center pt-2">
            <Link
              href="/actualites"
              className="yp-btn-primary"
            >
              Toutes les actualités
            </Link>
          </div>
        </div>
      </section>
      */}

      {/* SECTION DÉSACTIVÉE — À RÉACTIVER QUAND IL Y AURA DU CONTENU */}
      {/* ── 9. GUIDES PRATIQUES (GRILLE DE 3 CARTES) ──
      <section className="yp-section-bg-alt" aria-label="Guides pratiques du Quartier des Hôpitaux">
        <div className="yp-container-1248">
          <div className="yp-articles-header">
            <div>
              <h3 className="yp-articles-title">Guides pratiques</h3>
              <p className="yp-articles-subtitle">Conseils santé, démarches et orientation pratique au Quartier des Hôpitaux</p>
            </div>
            <Link href="/guides" className="yp-article-link d-none d-md-inline-flex">
              Voir tous les guides →
            </Link>
          </div>

          {guides.length > 0 ? (
            <div className="row g-4 mb-4">
              {guides.map((guide) => (
                <div key={guide.id} className="col-lg-4 col-md-6 col-12">
                  <article className="yp-article-card">
                    <div style={{ aspectRatio: '16/9', overflow: 'hidden', borderRadius: '6px', position: 'relative' }} className="mb-3 bg-light">
                      <Image
                        src={guide.imageUrl || '/img/sections/hero_quartier_hopitaux.jpg'}
                        alt={guide.titre}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <span className="yp-article-tag">
                      {new Date(guide.createdAt).toLocaleDateString('fr-MA')} • Guide pratique
                    </span>
                    <h4 className="yp-article-heading">
                      <Link href={`/actualites/${guide.slug}`} className="text-dark text-decoration-none">
                        {guide.titre}
                      </Link>
                    </h4>
                    <p className="yp-article-excerpt">
                      {guide.extrait}
                    </p>
                    <Link
                      href={`/actualites/${guide.slug}`}
                      className="yp-article-link"
                    >
                      Lire la suite →
                    </Link>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 px-3 bg-white rounded-3 border shadow-sm mb-4" style={{ borderColor: 'var(--yp-border)' }}>
              <BookOpen size={36} className="mx-auto mb-2 text-muted opacity-50" />
              <h5 className="fs-6 fw-bold text-dark mb-1">Aucun guide pratique pour le moment</h5>
              <p className="small text-muted mb-0">Nos guides d&apos;orientation médicale et de vie de quartier seront bientôt disponibles.</p>
            </div>
          )}

          <div className="text-center pt-2">
            <Link
              href="/guides"
              className="yp-btn-primary"
            >
              Voir tous les guides
            </Link>
          </div>
        </div>
      </section>
      */}

      {/* ── 10. DERNIERS AVIS RÉELS (MASQUÉ SI AUCUN AVIS RÉEL VÉRIFIÉ) ── */}
      {reviews.length > 0 && (
        <section className="yp-section-bg-white text-center" aria-label="Derniers avis">
          <div className="yp-container-1248">
            <h3 className="fw-bold fs-4 text-dark mb-1">Derniers avis</h3>
            <p className="text-secondary small mb-4">
              Retours d’expérience partagés par les patients et usagers du quartier.
            </p>
            
            <div className="row justify-content-center g-3">
              {reviews.map((rev) => (
                <div key={rev.id} className="col-md-6 col-lg-5">
                  <div
                    className="card border p-4 shadow-sm bg-white rounded-3 text-start h-100 d-flex flex-column justify-content-between"
                    style={{ borderColor: 'var(--qh-border)' }}
                  >
                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <span className="fw-bold text-dark fs-6 text-truncate">
                          {rev.listing?.nom || 'Établissement du Quartier'}
                        </span>
                        <div className="d-flex text-warning gap-1">
                          {Array.from({ length: rev.note || 5 }).map((_, i) => (
                            <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                          ))}
                        </div>
                      </div>
                      {rev.titre && <h6 className="fw-bold text-dark small mb-1">{rev.titre}</h6>}
                      <p className="text-secondary small mb-2 fst-italic">
                        « {rev.contenu} »
                      </p>
                    </div>
                    <div className="pt-2 border-top mt-2 d-flex justify-content-between align-items-center">
                      <small className="text-muted fw-semibold">— Patient vérifié, Quartier des Hôpitaux</small>
                      {rev.listing?.slug && (
                        <Link href={`/fiche/${rev.listing.slug}`} className="small text-decoration-none fw-semibold" style={{ color: 'var(--qh-blue)' }}>
                          Voir la fiche →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 11. SECTION ÉDITORIALE & SEO LOCAL CASABLANCA ── */}
      <section className="py-5 bg-white border-top" aria-label="À propos de l'annuaire du Quartier des Hôpitaux à Casablanca">
        <div className="container" style={{ maxWidth: '1140px' }}>
          <div className="row g-4">
            <div className="col-lg-6">
              <h2 className="fs-5 fw-bold text-dark mb-3">
                L&apos;annuaire de référence du Quartier des Hôpitaux à Casablanca
              </h2>
              <p className="text-secondary small line-height-lg mb-3">
                Vous recherchez les coordonnées d&apos;un spécialiste de santé, d&apos;un cabinet juridique ou d&apos;un prestataire de proximité ? Véritable guide local au sein du Grand Casablanca, notre <strong>annuaire du Quartier des Hôpitaux Casablanca</strong> rassemble l&apos;ensemble des professionnels en activité autour du CHU Ibn Rochd, de la Faculté de Médecine et des grandes artères du quartier.
              </p>
              <p className="text-secondary small line-height-lg mb-0">
                Grâce à notre moteur de recherche rapide et notre <strong>annuaire telephone Casablanca</strong>, accédez en direct aux numéros de secrétariat, aux adresses complètes, aux horaires d&apos;ouverture et aux itinéraires Google Maps pour planifier facilement vos déplacements.
              </p>
            </div>
            <div className="col-lg-6">
              <h2 className="fs-5 fw-bold text-dark mb-3">
                Un annuaire d&apos;entreprises et de santé pensé pour Casablanca
              </h2>
              <p className="text-secondary small line-height-lg mb-3">
                Parmi les solutions d&apos;<strong>annuaire entreprises Casablanca</strong> et les plateformes de recherche d&apos;<strong>annuaire maroc casablanca</strong>, notre annuaire se distingue par son hyper-focalisation géographique. Toutes les fiches publiées sont rigoureusement vérifiées et situées dans un rayon de 1,5 km, garantissant aux habitants et usagers une information fiable et sans dispersion.
              </p>
              <p className="text-secondary small line-height-lg mb-0">
                Explorez nos 12 catégories thématiques (santé &amp; médical, avocats, artisans, B2B, commerces, restauration) pour trouver le professionnel adapté à votre besoin au Quartier des Hôpitaux, Casablanca.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. SECTION PROFESSIONNELS (UNIQUE, STYLE YELLOW PAGES AUSTRALIA #section-quotes) ── */}
      <ProSectionQuotes />

  </main>
  );
}

'use client';
// src/components/listings/ListingResults.tsx
// Composant central unifié pour TOUTES les pages de résultats (style UX Telecontact.ma)
// - Fil d'ariane gris clair (13px)
// - Titre : <strong>{Activité}</strong> au Quartier des Hôpitaux, <strong>{N}</strong> résultats trouvés
// - Bouton Carte, menu "Trier par", puces de filtres (Ouvert, Vérifié, WhatsApp, PMR, Paiement carte)
// - Bannière interne promo, grille 2 colonnes (liste 70%, sidebar 300px sticky), pagination 10/page

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ListingCard } from '@/components/listings/ListingCard';
import { ListingSidebar } from '@/components/listings/ListingSidebar';
import { Pagination } from '@/components/listings/Pagination';
import { ListingMap } from '@/components/listings/ListingMap';
import {
  Map,
  List,
  RotateCcw,
  Check,
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  MessageCircle,
  Accessibility,
  CreditCard,
} from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PromoBannerConfig {
  titre: string;
  sousTitre?: string;
  lien: string;
  boutonTexte: string;
  visible?: boolean;
}

interface Props {
  activiteLabel: string;
  totalCount: number;
  listings: any[];
  categorySlug?: string;
  currentPage?: number;
  totalPages?: number;
  breadcrumbs?: BreadcrumbItem[];
  promoBanner?: PromoBannerConfig | null;
  seoText?: React.ReactNode;
  customH1?: React.ReactNode;
  topIntro?: React.ReactNode;
}

export function ListingResults({
  activiteLabel,
  totalCount,
  listings,
  categorySlug = '',
  currentPage = 1,
  totalPages = 1,
  breadcrumbs,
  promoBanner = {
    titre: 'Professionnels du Quartier des Hôpitaux : développez votre patientèle locale',
    sousTitre: 'Référencez gratuitement votre cabinet ou boostez votre visibilité en tête de liste.',
    lien: '/offres-professionnels',
    boutonTexte: 'Valoriser ma fiche Pro',
    visible: true,
  },
  seoText,
  customH1,
  topIntro,
}: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Mode Carte ou Liste
  const initialView = searchParams.get('vue') === 'carte' ? 'carte' : 'liste';
  const [viewMode, setViewMode] = useState<'liste' | 'carte'>(initialView);

  // Valeurs des filtres actifs
  const currentTri = searchParams.get('tri') || 'pertinence';
  const isOuvert = searchParams.get('ouvert') === '1';
  const isVerifie = searchParams.get('verifie') === '1' || searchParams.get('verifie') === 'true';
  const isWhatsapp = searchParams.get('whatsapp') === '1';
  const isPmr = searchParams.get('pmr') === '1';
  const isCarte = searchParams.get('carte') === '1';

  const hasActiveFilters = isOuvert || isVerifie || isWhatsapp || isPmr || isCarte || currentTri !== 'pertinence';

  // Helper pour basculer un filtre d'URL
  function getFilterUrl(key: string, value: string, toggle = true): string {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('page'); // Réinitialiser à la page 1

    if (toggle && params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  // URL de réinitialisation des filtres
  function getResetUrl(): string {
    const params = new URLSearchParams();
    // Garder la vue si carte
    if (viewMode === 'carte') {
      params.set('vue', 'carte');
    }
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  // Fil d'Ariane par défaut si non fourni
  const defaultBreadcrumbs: BreadcrumbItem[] = [
    { label: 'Accueil', href: '/' },
    { label: 'Quartier des Hôpitaux', href: '/quartier-des-hopitaux' },
    { label: activiteLabel },
  ];
  const activeBreadcrumbs = breadcrumbs || defaultBreadcrumbs;

  return (
    <div className="tlc-results-page" id="results-top">
      
      {/* ── 1. FIL D'ARIANE SUR FOND GRIS CLAIR (13px) ── */}
      <div className="tlc-breadcrumb-wrapper">
        <div className="tlc-inner-container">
          <nav aria-label="breadcrumb">
            <ol className="tlc-breadcrumb-list breadcrumb">
              {activeBreadcrumbs.map((b, idx) => {
                const isLast = idx === activeBreadcrumbs.length - 1;
                return (
                  <li key={idx} className={`tlc-breadcrumb-item breadcrumb-item ${isLast ? 'active' : ''}`}>
                    {b.href && !isLast ? (
                      <Link href={b.href} className="tlc-breadcrumb-link">
                        {b.label}
                      </Link>
                    ) : (
                      <span aria-current={isLast ? 'page' : undefined}>
                        {b.label}
                      </span>
                    )}
                    {!isLast && <span className="tlc-breadcrumb-sep" aria-hidden="true">›</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>

      {/* ── 2. EN-TÊTE DE RÉSULTATS : H1 TELECONTACT + CONTRÔLES ── */}
      <div className="tlc-results-header-section">
        <div className="tlc-inner-container">
          
          <div className="tlc-header-top-row">
            {/* Titre H1 officiel */}
            <h1 className="tlc-results-h1">
              {customH1 ? (
                customH1
              ) : (
                <>
                  <strong>{activiteLabel}</strong> au Quartier des Hôpitaux, <strong>{totalCount}</strong> résultat{totalCount > 1 ? 's' : ''} trouvé{totalCount > 1 ? 's' : ''}
                </>
              )}
            </h1>

            {/* Boutons d'affichage et de tri (à droite) */}
            <div className="tlc-header-controls">
              {/* Bascule Vue Carte / Liste */}
              <button
                type="button"
                className={`tlc-view-toggle-btn tlc-map-toggle-btn ${viewMode === 'carte' ? 'active' : ''}`}
                onClick={() => setViewMode(viewMode === 'carte' ? 'liste' : 'carte')}
                aria-label={viewMode === 'carte' ? 'Afficher la vue liste' : 'Afficher la carte'}
              >
                {viewMode === 'carte' ? (
                  <>
                    <List size={16} aria-hidden="true" />
                    <span>Vue Liste</span>
                  </>
                ) : (
                  <>
                    <Map size={16} aria-hidden="true" />
                    <span>Carte</span>
                  </>
                )}
              </button>

              {/* Menu Trier par */}
              <div className="tlc-sort-dropdown">
                <label htmlFor="tlc-sort-select" className="tlc-sort-label">Trier par :</label>
                <select
                  id="tlc-sort-select"
                  className="tlc-sort-select"
                  value={currentTri}
                  onChange={(e) => {
                    const targetUrl = getFilterUrl('tri', e.target.value, false);
                    window.location.href = targetUrl;
                  }}
                  aria-label="Trier les résultats"
                >
                  <option value="pertinence">Pertinence</option>
                  <option value="distance">Plus proche du CHU</option>
                  <option value="ouvert">Ouverts maintenant</option>
                  <option value="note">Mieux notés</option>
                  <option value="nom">Nom (A-Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Rangée des Puces de Filtres */}
          <div className="tlc-filter-pills-row" role="region" aria-label="Filtres rapides">
            <span className="tlc-filter-pills-title">Filtres :</span>

            {/* Puce 1 : Ouvert maintenant */}
            <Link
              href={getFilterUrl('ouvert', '1')}
              className={`tlc-filter-pill ${isOuvert ? 'active' : ''}`}
              aria-pressed={isOuvert}
            >
              <Clock size={13} aria-hidden="true" />
              <span>Ouvert maintenant</span>
              {isOuvert && <Check size={12} className="ms-1" />}
            </Link>

            {/* Puce 2 : Vérifié */}
            <Link
              href={getFilterUrl('verifie', '1')}
              className={`tlc-filter-pill ${isVerifie ? 'active' : ''}`}
              aria-pressed={isVerifie}
            >
              <ShieldCheck size={13} aria-hidden="true" />
              <span>Vérifié</span>
              {isVerifie && <Check size={12} className="ms-1" />}
            </Link>

            {/* Puce 3 : WhatsApp */}
            <Link
              href={getFilterUrl('whatsapp', '1')}
              className={`tlc-filter-pill ${isWhatsapp ? 'active' : ''}`}
              aria-pressed={isWhatsapp}
            >
              <MessageCircle size={13} aria-hidden="true" />
              <span>WhatsApp</span>
              {isWhatsapp && <Check size={12} className="ms-1" />}
            </Link>

            {/* Puce 4 : Accès PMR */}
            <Link
              href={getFilterUrl('pmr', '1')}
              className={`tlc-filter-pill ${isPmr ? 'active' : ''}`}
              aria-pressed={isPmr}
            >
              <Accessibility size={13} aria-hidden="true" />
              <span>Accès PMR</span>
              {isPmr && <Check size={12} className="ms-1" />}
            </Link>

            {/* Puce 5 : Paiement carte */}
            <Link
              href={getFilterUrl('carte', '1')}
              className={`tlc-filter-pill ${isCarte ? 'active' : ''}`}
              aria-pressed={isCarte}
            >
              <CreditCard size={13} aria-hidden="true" />
              <span>Paiement carte</span>
              {isCarte && <Check size={12} className="ms-1" />}
            </Link>

            {/* Bouton Réinitialiser */}
            {hasActiveFilters && (
              <Link
                href={getResetUrl()}
                className="tlc-filter-reset-btn"
                title="Réinitialiser tous les filtres"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Réinitialiser</span>
              </Link>
            )}
          </div>

        </div>
      </div>

      {/* ── 3. BANNIÈRE PROMO INTERNE DU SITE (MASQUÉE SI VIDE) ── */}
      {promoBanner && promoBanner.visible !== false && (
        <div className="tlc-promo-wrapper">
          <div className="tlc-inner-container">
            <div className="tlc-promo-banner">
              <div className="tlc-promo-content">
                <span className="tlc-promo-badge">
                  <Sparkles size={13} aria-hidden="true" /> Offre Professionnels
                </span>
                <strong className="tlc-promo-title">{promoBanner.titre}</strong>
                {promoBanner.sousTitre && (
                  <span className="tlc-promo-subtitle">{promoBanner.sousTitre}</span>
                )}
              </div>
              <Link href={promoBanner.lien} className="tlc-promo-btn">
                <span>{promoBanner.boutonTexte}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. CORPS DE LA PAGE (GRILLE 2 COLONNES DESKTOP) ── */}
      <div className="tlc-inner-container tlc-main-layout">
        <div className="tlc-grid-layout">
          
          {/* Colonne Principale (≈ 70% en Desktop) */}
          <main className="tlc-main-column">
            {/* Paragraphe d'introduction SEO riche (150-250 mots) */}
            {topIntro && (
              <div
                className="tlc-category-top-intro mb-4 p-3 p-md-4 rounded-3 border"
                style={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e2e8f0',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                }}
              >
                {topIntro}
              </div>
            )}

            {viewMode === 'carte' ? (
              <div className="tlc-map-view-container">
                <div className="tlc-map-view-header">
                  <strong>Vue Carte ({totalCount} fiches au Quartier des Hôpitaux)</strong>
                  <button
                    type="button"
                    onClick={() => setViewMode('liste')}
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Retour à la liste
                  </button>
                </div>
                <ListingMap listings={listings} />
              </div>
            ) : listings.length > 0 ? (
              <>
                <ul className="tlc-cards-list" aria-label={`Fiches professionnelles pour ${activiteLabel}`}>
                  {listings.map((item, idx) => (
                    <li key={item.id} className="tlc-card-item">
                      <ListingCard
                        listing={item}
                        priority={idx === 0}
                      />
                    </li>
                  ))}
                </ul>

                {/* Pagination Telecontact (10 par page, URL ?page=N) */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                />
              </>
            ) : (
              /* État 0 résultat propre */
              <div className="tlc-empty-state">
                <div className="tlc-empty-icon-wrap">
                  <Search size={40} className="text-muted" aria-hidden="true" />
                </div>
                <h2 className="tlc-empty-title">
                  Aucun résultat immédiat trouvé pour « {activiteLabel} »
                </h2>
                <p className="tlc-empty-desc">
                  Aucun établissement ou praticien ne correspond exactement à ces critères dans le Quartier des Hôpitaux. Vous pouvez élargir votre recherche ou inscrire votre établissement.
                </p>
                <div className="tlc-empty-actions">
                  <a
                    href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20r%C3%A9f%C3%A9rencer%20mon%20%C3%A9tablissement%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tlc-sidebar-btn tlc-sidebar-btn-yellow"
                  >
                    Référencer mon établissement
                  </a>
                  {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
                  <Link
                    href={`/demande-de-devis${categorySlug ? `?categorie=${encodeURIComponent(categorySlug)}` : ''}`}
                    className="tlc-sidebar-btn tlc-sidebar-btn-outline"
                  >
                    Déposer une demande de devis
                  </Link>
                  */}
                </div>
              </div>
            )}

            {/* Texte SEO local optionnel */}
            {seoText && (
              <section className="tlc-seo-section" aria-label="Informations locales sur l'activité">
                {seoText}
              </section>
            )}
          </main>

          {/* Colonne Latérale Droite (300px sticky top 80px) */}
          <div className="tlc-sidebar-column">
            <ListingSidebar
              categorySlug={categorySlug}
              categoryLabel={activiteLabel}
              listings={listings}
            />
          </div>

        </div>
      </div>

    </div>
  );
}

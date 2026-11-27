'use client';
// src/components/home/FeaturedPartners.tsx
// Carrousel horizontal moderne des Partenaires en vedette (Quartier des Hôpitaux, Casablanca)
// Format 16:9 (280x160px), badges Vérifié / Sponsorisé, défilement flèches & touch swipe
// Responsive : 4 desktop (>=1024px), 3 tablette (>=768px), 2 mobile (>=480px), 1 petit écran

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  MapPin,
  Star,
  MessageSquare,
  Building2,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/listingMedia';
import { getCategoryIllustration } from '@/lib/categoryIllustrations';

export interface FeaturedPartnerItem {
  id: string;
  slug: string;
  nom: string;
  specialite?: string | null;
  categorieNom?: string | null;
  categorySlug?: string | null;
  adresse?: string | null;
  verified?: boolean;
  mise_en_avant?: boolean;
  plan?: string | null;
  notesMoyenne?: number | null;
  nbAvis?: number;
  logoUrl?: string | null;
  imageUrl?: string | null;
  initials?: string;
}

interface FeaturedPartnersProps {
  partners?: FeaturedPartnerItem[];
}

export function FeaturedPartners({ partners = [] }: FeaturedPartnersProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [failedFallback, setFailedFallback] = useState<Record<string, boolean>>({});

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, partners]);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    // Défiler d'environ la largeur d'une carte + gap (300px)
    const card = el.querySelector<HTMLElement>('.featured-partner-card');
    const scrollAmount = card ? (card.offsetWidth + 16) * (direction === 'right' ? 2 : -2) : (direction === 'right' ? 560 : -560);
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  if (!partners || partners.length === 0) {
    return null;
  }

  return (
    <section className="yp-section-bg-white py-4 py-md-5" aria-label="Partenaires en vedette">
      <div className="yp-container-1248">
        
        {/* En-tête de section avec titre, sous-titre et lien Tout l'annuaire */}
        <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
          <div>
            <h2 className="fw-bold fs-3 text-dark mb-1" style={{ letterSpacing: '-0.3px' }}>
              Partenaires en vedette
            </h2>
            <p className="text-secondary small mb-0">
              Établissements et praticiens recommandés au Quartier des Hôpitaux, Casablanca
            </p>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Link
              href="/annuaire"
              className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1 hover-primary"
              style={{ color: 'var(--qh-blue, #0c4891)' }}
            >
              <span>Tout l&apos;annuaire</span>
              <span aria-hidden="true">→</span>
            </Link>

            {/* Boutons de navigation Flèche gauche / droite */}
            <div className="d-none d-md-flex align-items-center gap-1">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                aria-label="Faire défiler vers la gauche"
                className={`btn btn-sm rounded-circle p-0 d-inline-flex align-items-center justify-content-center border ${
                  canScrollLeft
                    ? 'bg-white text-dark shadow-sm'
                    : 'bg-light text-muted border-light opacity-50 cursor-not-allowed'
                }`}
                style={{ width: '36px', height: '36px', transition: 'all 0.2s ease' }}
              >
                <ChevronLeft size={20} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                aria-label="Faire défiler vers la droite"
                className={`btn btn-sm rounded-circle p-0 d-inline-flex align-items-center justify-content-center border ${
                  canScrollRight
                    ? 'bg-white text-dark shadow-sm'
                    : 'bg-light text-muted border-light opacity-50 cursor-not-allowed'
                }`}
                style={{ width: '36px', height: '36px', transition: 'all 0.2s ease' }}
              >
                <ChevronRight size={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Rail de défilement horizontal (Scrollable avec Snap & Touch Swipe) */}
        <div
          ref={scrollContainerRef}
          className="featured-partners-track d-flex gap-3 overflow-x-auto pb-3 pt-1"
          style={{
            scrollSnapType: 'x mandatory',
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {partners.map((item) => {
            const resolvedLogo = resolveMediaUrl(item.logoUrl);
            const resolvedPhoto = resolveMediaUrl(item.imageUrl);
            const primarySrc = resolvedLogo || resolvedPhoto;
            const isLogo = Boolean(resolvedLogo);
            const primaryFailed = Boolean(failedImages[item.id]);
            const fallbackIllustration = getCategoryIllustration(item.categorySlug);
            const fallbackFailed = Boolean(failedFallback[item.id]);

            const activeSrc = !primaryFailed && primarySrc
              ? primarySrc
              : !fallbackFailed && fallbackIllustration
              ? fallbackIllustration
              : null;
            const activeIsLogo = !primaryFailed && isLogo;

            const initial = item.initials || item.nom.charAt(0).toUpperCase() || 'Q';
            const activity = item.specialite || item.categorieNom || 'Établissement professionnel';
            const hasRating = item.notesMoyenne && item.notesMoyenne > 0;
            const reviewCount = item.nbAvis || 0;

            return (
              <div
                key={item.id}
                className="featured-partner-card flex-shrink-0"
                style={{
                  scrollSnapAlign: 'start',
                  width: 'calc(100% - 24px)', // 1 carte par écran par défaut (mobile < 480px)
                  maxWidth: '300px',
                }}
              >
                <div
                  className="card h-100 border bg-white rounded-3 overflow-hidden shadow-sm d-flex flex-column transition-hover"
                  style={{
                    borderColor: 'var(--qh-border, #e2e8f0)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  {/* ZONE 1 : Image rectangulaire 16:9 en haut (280x160px) avec badges */}
                  <div
                    className="position-relative w-100 overflow-hidden"
                    style={{
                      aspectRatio: '16 / 9',
                      height: '160px',
                      backgroundColor: activeIsLogo ? '#ffffff' : '#f1f5f9',
                    }}
                  >
                    {activeSrc ? (
                      <Image
                        src={activeSrc}
                        alt={item.nom}
                        fill
                        loading="lazy"
                        placeholder={activeSrc.endsWith('.svg') ? undefined : 'blur'}
                        blurDataURL={activeSrc.endsWith('.svg') ? undefined : 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PC9zdmc+'}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        style={{
                          objectFit: activeIsLogo ? 'contain' : 'cover',
                          objectPosition: activeIsLogo ? 'center' : 'center top',
                          padding: activeIsLogo ? '8px' : undefined,
                          display: 'block',
                        }}
                        onError={() => {
                          if (!primaryFailed && primarySrc) {
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }));
                          } else {
                            setFailedFallback((prev) => ({ ...prev, [item.id]: true }));
                          }
                        }}
                      />
                    ) : (
                      <div
                        className="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-center p-3"
                        style={{
                          background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
                          color: '#475569',
                        }}
                      >
                        <Building2 size={36} className="mb-1 opacity-60" />
                        <span className="fw-bold fs-4">{initial}</span>
                      </div>
                    )}

                    {/* BADGES EN HAUT SUR L'IMAGE */}
                    <div className="position-absolute top-0 start-0 m-2 d-flex flex-column gap-1">
                      {(item.plan === 'sponsor' || item.mise_en_avant) && (
                        <span
                          className="badge d-inline-flex align-items-center gap-1 shadow-sm fw-bold px-2 py-1"
                          style={{
                            backgroundColor: '#ffce00',
                            color: '#111827',
                            fontSize: '0.68rem',
                            borderRadius: '4px',
                          }}
                        >
                          <Sparkles size={11} className="text-dark" />
                          <span>Sponsorisé</span>
                        </span>
                      )}
                    </div>

                    <div className="position-absolute top-0 end-0 m-2">
                      {(item.plan === 'premium' || item.verified) && item.plan !== 'sponsor' && !item.mise_en_avant && (
                        <span
                          className="badge d-inline-flex align-items-center gap-1 shadow-sm fw-bold px-2 py-1 text-white"
                          style={{
                            backgroundColor: '#16a34a',
                            fontSize: '0.68rem',
                            borderRadius: '4px',
                          }}
                        >
                          <CheckCircle2 size={11} />
                          <span>Vérifié</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ZONE 2 : Corps de la carte */}
                  <div className="p-3 d-flex flex-column flex-grow-1">
                    {/* Nom de l'établissement : h3, bold, 1 ligne, ellipsis */}
                    <h3
                      className="fw-bold fs-6 mb-1 text-truncate text-dark"
                      style={{ fontSize: '0.98rem', lineHeight: 1.35 }}
                      title={item.nom}
                    >
                      <Link
                        href={`/fiche/${item.slug}`}
                        className="text-dark text-decoration-none hover-primary"
                      >
                        {item.nom}
                      </Link>
                    </h3>

                    {/* Activité / spécialité : texte gris, 2 lignes max */}
                    <p
                      className="text-muted small mb-2 text-truncate-2"
                      style={{
                        fontSize: '0.82rem',
                        lineHeight: 1.4,
                        minHeight: '2.3em',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                      title={activity}
                    >
                      {activity}
                    </p>

                    {/* Localisation : 📍 Quartier des Hôp. */}
                    <div
                      className="d-flex align-items-center gap-1 small text-secondary mb-2"
                      style={{ fontSize: '0.78rem' }}
                    >
                      <MapPin size={13} className="text-danger flex-shrink-0" />
                      <span className="text-truncate">Quartier des Hôpitaux, Casablanca</span>
                    </div>

                    {/* Note + Nombre d'avis (optionnel, affiché si présent ou neutre) */}
                    <div className="d-flex align-items-center gap-2 mb-3 small" style={{ fontSize: '0.78rem' }}>
                      {hasRating ? (
                        <>
                          <div className="d-flex align-items-center gap-1 text-warning fw-bold">
                            <Star size={13} fill="#f59e0b" color="#f59e0b" />
                            <span>{item.notesMoyenne?.toFixed(1)}</span>
                          </div>
                          {reviewCount > 0 && (
                            <div className="text-muted d-flex align-items-center gap-1">
                              <MessageSquare size={12} />
                              <span>{reviewCount} avis</span>
                            </div>
                          )}
                        </>
                      ) : (
                        <span className="text-muted fst-italic" style={{ fontSize: '0.75rem' }}>
                          Établissement certifié
                        </span>
                      )}
                    </div>

                    {/* Bouton d'action [En savoir +] */}
                    <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                      <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                        Fiche officielle
                      </span>
                      <Link
                        href={`/fiche/${item.slug}`}
                        className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ color: 'var(--qh-blue, #0c4891)' }}
                      >
                        <span>En savoir +</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style jsx>{`
        /* Responsive widths pour le carrousel */
        .featured-partner-card {
          width: 82vw;
          max-width: 280px;
        }
        @media (min-width: 480px) {
          .featured-partner-card {
            width: calc(50% - 8px); /* 2 cartes visibles */
            max-width: 290px;
          }
        }
        @media (min-width: 768px) {
          .featured-partner-card {
            width: calc(33.333% - 11px); /* 3 cartes visibles */
            max-width: 300px;
          }
        }
        @media (min-width: 1024px) {
          .featured-partner-card {
            width: calc(25% - 12px); /* 4 cartes visibles */
            max-width: 290px;
          }
        }
        .featured-partners-track::-webkit-scrollbar {
          display: none;
        }
        .transition-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08) !important;
        }
      `}</style>
    </section>
  );
}

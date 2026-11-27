'use client';
// src/components/home/PopularCategoriesCarousel.tsx
// Grille complète des 12 groupes de catégories professionnelles (#popular-category)
// Annuaire officiel Quartier des Hôpitaux, Casablanca
// Affiche les 12 groupes sur une grille responsive sans scroll horizontal ni coupure

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ChevronUp,
  HeartPulse,
  Hammer,
  Home,
  Scale,
  Car,
  Utensils,
  Hotel,
  ShoppingBag,
  Sparkles,
  GraduationCap,
  Briefcase,
  PartyPopper,
  ArrowRight,
} from 'lucide-react';
import { CATEGORY_GROUPS, CategoryGroup } from '@/data/categories';

// Icônes représentatives pour chacun des 12 groupes
const GROUP_ICONS: Record<string, React.ReactNode> = {
  'sante-medical': <HeartPulse size={20} className="text-danger" />,
  'artisans-batiment': <Hammer size={20} className="text-warning" />,
  'maison-services': <Home size={20} className="text-primary" />,
  'juridique-finance': <Scale size={20} className="text-success" />,
  'auto-transport': <Car size={20} className="text-info" />,
  'restauration': <Utensils size={20} style={{ color: '#ea580c' }} />,
  'hebergement': <Hotel size={20} style={{ color: '#0284c7' }} />,
  'commerces-shopping': <ShoppingBag size={20} style={{ color: '#db2777' }} />,
  'beaute-bien-etre': <Sparkles size={20} style={{ color: '#a855f7' }} />,
  'education-formation': <GraduationCap size={20} style={{ color: '#059669' }} />,
  'entreprises-b2b': <Briefcase size={20} style={{ color: '#475569' }} />,
  'evenements-loisirs': <PartyPopper size={20} style={{ color: '#d97706' }} />,
};

export function PopularCategoriesCarousel() {
  // Sur mobile / petit écran, permettre d'afficher 6 groupes puis de dérouler les 12
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section
      id="popular-category"
      className="yp-popular-category-section py-4 py-md-5"
      aria-label="Catégories populaires au Quartier des Hôpitaux"
    >
      <div className="yp-container-1248">
        
        {/* En-tête de section */}
        <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
          <div>
            <h2 className="yp-carousel-heading mb-1">
              Catégories & Métiers du Quartier
            </h2>
            <p className="yp-carousel-subheading mb-0">
              Explorez l&apos;ensemble des 12 secteurs d&apos;activité au Quartier des Hôpitaux, Casablanca.
            </p>
          </div>

          <Link
            href="/annuaire"
            className="small fw-bold text-decoration-none d-inline-flex align-items-center gap-1 hover-primary"
            style={{ color: 'var(--qh-blue, #0c4891)' }}
          >
            <span>Toutes les rubriques (12)</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Grille responsive des 12 groupes de catégories */}
        <div className="row g-3 g-lg-4">
          {CATEGORY_GROUPS.map((col: CategoryGroup, index: number) => {
            const isHiddenMobile = !showAllMobile && index >= 6;

            return (
              <div
                key={col.id}
                className={`col-12 col-sm-6 col-md-4 col-lg-3 ${
                  isHiddenMobile ? 'd-none d-md-block' : 'd-block'
                }`}
              >
                <div
                  className="card h-100 border rounded-3 p-3 bg-white shadow-sm transition-hover"
                  style={{
                    borderColor: 'var(--qh-border, #e2e8f0)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  {/* Titre du groupe avec icône */}
                  <div className="d-flex align-items-center gap-2 mb-2 pb-2 border-bottom">
                    <span
                      className="d-inline-flex align-items-center justify-content-center rounded-2 p-1 bg-light border"
                      style={{ width: '32px', height: '32px', flexShrink: 0 }}
                    >
                      {GROUP_ICONS[col.id] || <Briefcase size={18} />}
                    </span>
                    <h3
                      className="fw-bold fs-6 text-dark mb-0 text-truncate"
                      title={col.title}
                      style={{ fontSize: '0.94rem' }}
                    >
                      {col.title}
                    </h3>
                  </div>

                  {/* Liste des catégories cliquables */}
                  <ul className="list-unstyled mb-2 d-flex flex-column gap-1 small flex-grow-1">
                    {col.items.slice(0, 6).map((link) => (
                      <li key={link.slug} className="text-truncate">
                        <Link
                          href={link.href}
                          className="text-secondary text-decoration-none hover-primary d-inline-block py-0.5 text-truncate w-100"
                          style={{ fontSize: '0.84rem' }}
                        >
                          • {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Lien voir plus si plus de 6 activités dans ce groupe */}
                  {col.items.length > 6 && (
                    <div className="pt-2 border-top mt-auto">
                      <Link
                        href={`/annuaire?groupe=${col.slug}`}
                        className="small fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ color: 'var(--qh-blue, #0c4891)', fontSize: '0.78rem' }}
                      >
                        <span>+{col.items.length - 6} autres activités</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bouton Voir Plus / Voir Moins sur Mobile (< 768px) */}
        <div className="d-block d-md-none text-center mt-3 pt-2">
          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="btn btn-outline-dark btn-sm rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
          >
            <span>{showAllMobile ? 'Voir moins de catégories' : 'Voir les 12 groupes de catégories'}</span>
            {showAllMobile ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

      </div>

      <style jsx>{`
        .transition-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06) !important;
          border-color: #cbd5e1 !important;
        }
      `}</style>
    </section>
  );
}

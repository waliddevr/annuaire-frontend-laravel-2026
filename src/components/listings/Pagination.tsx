'use client';
// src/components/listings/Pagination.tsx
// Pagination Telecontact : "‹ Précédent | 1 | 2 | 3 | 4 | 5 | Suivant ›"
// Page active en jaune plein, zones tactiles >= 44px, ellipses au-delà de 7 pages, scroll vers le haut

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

interface Props {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  // Créer une URL avec le paramètre de page mis à jour
  function buildPageUrl(page: number): string {
    const params = new URLSearchParams(searchParams.toString());
    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', page.toString());
    }
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  // Calcul des numéros de pages avec ellipses au-delà de 7
  function getPageNumbers(): (number | string)[] {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | string)[] = [];
    const delta = 2; // Nombre de pages autour de currentPage

    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);

    if (left > 2) {
      pages.push('…');
    }

    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    if (right < totalPages - 1) {
      pages.push('…');
    }

    pages.push(totalPages);

    return pages;
  }

  const pageNumbers = getPageNumbers();
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const handlePageClick = () => {
    if (typeof window !== 'undefined') {
      const topTarget = document.getElementById('results-top') || document.body;
      topTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className="tlc-pagination-wrapper"
      role="navigation"
      aria-label="Pagination des fiches de l’annuaire"
    >
      <div className="tlc-pagination-bar">
        {/* Bouton Précédent */}
        {hasPrev ? (
          <Link
            href={buildPageUrl(currentPage - 1)}
            rel="prev"
            className="tlc-page-btn tlc-page-prev"
            aria-label="Page précédente"
            onClick={handlePageClick}
          >
            ‹ Précédent
          </Link>
        ) : (
          <span className="tlc-page-btn tlc-page-disabled" aria-disabled="true">
            ‹ Précédent
          </span>
        )}

        <span className="tlc-page-divider" aria-hidden="true">|</span>

        {/* Numéros de page */}
        {pageNumbers.map((p, idx) => {
          if (p === '…') {
            return (
              <span key={`ellipsis-${idx}`} className="tlc-page-dots" aria-hidden="true">
                …
              </span>
            );
          }

          const pageNum = Number(p);
          const isActive = pageNum === currentPage;

          return (
            <span key={pageNum} className="d-inline-flex align-items-center">
              {isActive ? (
                <span
                  className="tlc-page-btn tlc-page-active"
                  aria-current="page"
                  aria-label={`Page ${pageNum}, page active`}
                >
                  {pageNum}
                </span>
              ) : (
                <Link
                  href={buildPageUrl(pageNum)}
                  className="tlc-page-btn"
                  aria-label={`Aller à la page ${pageNum}`}
                  onClick={handlePageClick}
                >
                  {pageNum}
                </Link>
              )}
              {idx < pageNumbers.length - 1 && (
                <span className="tlc-page-divider" aria-hidden="true">|</span>
              )}
            </span>
          );
        })}

        <span className="tlc-page-divider" aria-hidden="true">|</span>

        {/* Bouton Suivant */}
        {hasNext ? (
          <Link
            href={buildPageUrl(currentPage + 1)}
            rel="next"
            className="tlc-page-btn tlc-page-next"
            aria-label="Page suivante"
            onClick={handlePageClick}
          >
            Suivant ›
          </Link>
        ) : (
          <span className="tlc-page-btn tlc-page-disabled" aria-disabled="true">
            Suivant ›
          </span>
        )}
      </div>
    </nav>
  );
}

// src/app/activites/page.tsx
// Répertoire A à Z de toutes les activités et rubriques professionnelles au Maroc

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Toutes les Activités au Maroc – Répertoire A-Z des Professionnels',
  description:
    'Consultez la liste alphabétique intégrale de toutes les activités, rubriques professionnelles, commerces et métiers référencés au Maroc.',
};

export default async function ActivitesIndexPage() {
  const categories = await prisma.category.findMany({
    orderBy: { nom: 'asc' },
    include: {
      _count: {
        select: { listings: true },
      },
    },
  });

  // Regroupement par initiale
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const grouped: Record<string, typeof categories> = {};

  alphabet.forEach((letter) => {
    grouped[letter] = categories.filter((c) =>
      c.nom.trim().toUpperCase().startsWith(letter)
    );
  });

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark text-uppercase fw-bold px-3 py-1 mb-2">
            Index National du Maroc
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Toutes les Activités & Rubriques Professionnelles</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Explorez notre répertoire de A à Z pour trouver tous les secteurs d&apos;activité, métiers, prestataires et commerces au Maroc.
          </p>
        </div>

        {/* BARRE D'INDEX ALPHABÉTIQUE RAPIDE */}
        <div className="bg-white p-3 rounded-3 shadow-sm border mb-5 d-flex flex-wrap justify-content-center gap-2">
          {alphabet.map((letter) => {
            const hasItems = (grouped[letter] || []).length > 0;
            return (
              <a
                key={letter}
                href={hasItems ? `#letter-${letter}` : undefined}
                className={`btn btn-sm ${hasItems ? 'btn-outline-primary fw-bold' : 'btn-light text-muted disabled'}`}
                style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {letter}
              </a>
            );
          })}
        </div>

        {/* SECTIONS PAR LETTRE */}
        <div className="row g-4">
          {alphabet.map((letter) => {
            const items = grouped[letter] || [];
            if (items.length === 0) return null;

            return (
              <div key={letter} id={`letter-${letter}`} className="col-lg-6">
                <div className="card h-100 border-0 shadow-sm p-4 rounded-3">
                  <div className="d-flex align-items-center gap-3 mb-3 pb-2 border-bottom">
                    <span
                      className="bg-primary text-white fw-bold rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '42px', height: '42px', fontSize: '1.2rem' }}
                    >
                      {letter}
                    </span>
                    <h2 className="fw-bold fs-4 mb-0 text-dark">Lettre {letter}</h2>
                    <span className="badge bg-secondary ms-auto">{items.length} rubrique{items.length > 1 ? 's' : ''}</span>
                  </div>

                  <div className="row g-2">
                    {items.map((cat) => (
                      <div key={cat.id} className="col-sm-6">
                        <Link
                          href={`/maroc/${cat.slug}`}
                          className="text-decoration-none d-flex justify-content-between align-items-center p-2 rounded hover-bg-light"
                        >
                          <span className="text-dark fw-medium small">
                            {cat.icone ? `${cat.icone} ` : '🏷️ '}{cat.nom}
                          </span>
                          <span className="badge bg-light text-muted border small">
                            {cat._count.listings}
                          </span>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

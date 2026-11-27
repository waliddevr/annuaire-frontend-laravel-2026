// src/app/marques/page.tsx
// Répertoire et recherche des marques distribuées au Maroc – Style Telecontact

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { ListingCard } from '@/components/listings/ListingCard';

export const revalidate = 86400;

interface Props {
  searchParams: Promise<{ marque?: string }>;
}

export const metadata: Metadata = {
  title: 'Marques au Maroc – Distributeurs, Revendeurs & SAV Officiels',
  description:
    'Trouvez les distributeurs agréés, importateurs, revendeurs et services après-vente des plus grandes marques internationales au Maroc.',
};

export default async function MarquesPage({ searchParams }: Props) {
  const { marque } = await searchParams;
  const rawMarque = (marque || '').trim();

  // Liste de toutes les marques
  const allBrands = await prisma.brand.findMany({
    orderBy: { nom: 'asc' },
  });

  // Si recherche par marque
  let matchingListings: any[] = [];
  if (rawMarque) {
    matchingListings = await prisma.listing.findMany({
      where: {
        statut: 'PUBLIE',
        OR: [
          { marques: { contains: rawMarque } },
          { description: { contains: rawMarque } },
          { produitsServices: { contains: rawMarque } },
        ],
      },
      include: {
        categorie: true,
        photos: { where: { estCover: true }, take: 1 },
        reviews: { where: { statut: 'APPROUVE' }, select: { note: true } },
      },
      take: 20,
    });
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark text-uppercase fw-bold px-3 py-1 mb-2">
            Réseaux Officiels & SAV Maroc
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Recherche par Marque au Maroc</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Trouvez les importateurs officiels, concessionnaires, distributeurs agréés et ateliers de réparation au Maroc.
          </p>
        </div>

        {/* RECHERCHE */}
        <div className="card border-0 shadow-sm p-4 rounded-3 max-w-2xl mx-auto mb-5 bg-white">
          <form method="get" action="/marques">
            <label className="form-label fw-bold text-dark small text-uppercase">
              Nom de la marque recherchée
            </label>
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-white">🏷️</span>
              <input
                type="text"
                name="marque"
                defaultValue={rawMarque}
                placeholder="Ex: Siemens, Dacia, Samsung, Bosch, Renault..."
                className="form-control"
                required
              />
              <button type="submit" className="btn btn-primary fw-bold px-4">
                Trouver les distributeurs
              </button>
            </div>
          </form>

          {/* SUGGESTIONS RAPIDES */}
          <div className="d-flex flex-wrap gap-2 mt-3 align-items-center">
            <small className="text-muted fw-semibold me-1">Marques populaires :</small>
            {allBrands.slice(0, 8).map((b) => (
              <Link
                key={b.id}
                href={`/marques?marque=${encodeURIComponent(b.nom)}`}
                className="badge bg-light text-dark border text-decoration-none px-2 py-1 hover-shadow"
              >
                {b.nom}
              </Link>
            ))}
          </div>
        </div>

        {/* RÉSULTATS DE RECHERCHE DE LA MARQUE */}
        {rawMarque && (
          <div className="mb-5">
            <h2 className="fw-bold fs-4 mb-3">
              Distributeurs & Réparateurs pour la marque <span className="text-primary">{rawMarque}</span>
            </h2>

            {matchingListings.length > 0 ? (
              <div className="row g-4">
                {matchingListings.map((item) => (
                  <div key={item.id} className="col-xl-3 col-lg-4 col-md-6">
                    <ListingCard listing={item} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-5 rounded-3 border text-center shadow-sm">
                <div className="fs-1 mb-3">🏷️</div>
                <h4 className="fw-bold">Aucun distributeur répertorié pour {rawMarque}</h4>
                <p className="text-secondary max-w-md mx-auto mb-4">
                  Votre entreprise distribue ou assure la maintenance de la marque <strong>{rawMarque}</strong> au Maroc ? Déclarez-la sur votre fiche !
                </p>
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20inscrire%20mon%20entreprise%20comme%20distributeur%20de%20marque%20sur%20l'annuaire."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary fw-bold px-4 py-2"
                >
                  Inscrire votre entreprise comme distributeur
                </a>
              </div>
            )}
          </div>
        )}

        {/* RÉPERTOIRE GÉNÉRAL DES MARQUES */}
        {!rawMarque && (
          <div>
            <h2 className="fw-bold fs-4 mb-4">Principales Marques Référencées</h2>
            <div className="row g-3">
              {allBrands.map((b) => (
                <div key={b.id} className="col-lg-3 col-md-4 col-sm-6">
                  <Link
                    href={`/marques?marque=${encodeURIComponent(b.nom)}`}
                    className="card h-100 border-0 shadow-sm p-3 rounded-3 text-decoration-none hover-shadow transition"
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <span className="fw-bold text-dark fs-6">{b.nom}</span>
                      <span className="badge bg-light text-primary border small">{b.description || 'Maroc'}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

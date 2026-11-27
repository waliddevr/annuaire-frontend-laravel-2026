// src/app/ville/[ville]/page.tsx
// Page dédiée à une ville marocaine – Style Telecontact

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { ListingCard } from '@/components/listings/ListingCard';

export const revalidate = 1800;

interface Props {
  params: Promise<{ ville: string }>;
  searchParams: Promise<{ tri?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const nomVille = ville.charAt(0).toUpperCase() + ville.slice(1);

  return {
    title: `Professionnels & Entreprises à ${nomVille} – Annuaire, Téléphones & Avis`,
    description: `Consultez l'annuaire complet des entreprises, médecins, notaires, artisans et services à ${nomVille} avec coordonnées certifiées et avis vérifiés.`,
  };
}

export default async function VillePage({ params, searchParams }: Props) {
  const { ville } = await params;
  const { tri } = await searchParams;
  const nomVille = ville.charAt(0).toUpperCase() + ville.slice(1);

  // Ville dans la base
  const city = await prisma.city.findFirst({
    where: {
      OR: [
        { slug: ville },
        { nom: { contains: nomVille } },
      ],
    },
  });

  // Listings de la ville
  let orderByClause: any[] = [{ recommandee: 'desc' }, { verified: 'desc' }, { notesMoyenne: 'desc' }];
  if (tri === 'note') orderByClause = [{ notesMoyenne: 'desc' }];
  if (tri === 'nom') orderByClause = [{ nom: 'asc' }];

  const listings = await prisma.listing.findMany({
    where: {
      statut: 'PUBLIE',
      OR: [
        { ville: { contains: nomVille } },
        { adresse: { contains: nomVille } },
      ],
    },
    include: {
      categorie: true,
      photos: { where: { estCover: true }, take: 1 },
      reviews: { where: { statut: 'APPROUVE' }, select: { note: true } },
    },
    orderBy: orderByClause,
    take: 30,
  });

  // Catégories populaires
  const categories = await prisma.category.findMany({
    take: 8,
    orderBy: { listings: { _count: 'desc' } },
  });

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container-xl">
        
        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/villes" className="text-decoration-none">Villes</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{nomVille}</li>
          </ol>
        </nav>

        {/* EN-TÊTE DE LA VILLE */}
        <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge bg-primary text-white fw-bold mb-2 text-uppercase">
                📍 {city?.region || 'Maroc'}
              </span>
              <h1 className="fw-bold mb-2 fs-2 text-dark">
                Entreprises & Professionnels à {nomVille}
              </h1>
              <p className="text-secondary mb-0">
                {listings.length} professionnel{listings.length > 1 ? 's' : ''} répertorié{listings.length > 1 ? 's' : ''} à {nomVille}. Trouvez les coordonnées complètes, horaires et déposez vos demandes de devis.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <Link href={`/pharmacies-de-garde/${ville}`} className="btn btn-danger fw-bold me-2">
                🚨 Pharmacies de garde
              </Link>
              <a
                href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20inscrire%20mon%20entreprise%20sur%20l'annuaire."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary fw-semibold"
              >
                ➕ Inscrire mon entreprise
              </a>
            </div>
          </div>
        </div>

        {/* RACCOURCIS D'ACTIVITÉS LOCALES */}
        <div className="bg-white p-3 rounded-3 shadow-sm border mb-4">
          <span className="small fw-bold text-secondary d-block mb-2">Activités populaires à {nomVille} :</span>
          <div className="d-flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/maroc/${c.slug}/${ville}`}
                className="badge bg-light text-dark border text-decoration-none px-3 py-2 hover-shadow"
              >
                {c.icone ? `${c.icone} ` : ''}{c.nom}
              </Link>
            ))}
          </div>
        </div>

        {/* LISTE DES PROFESSIONNELS */}
        {listings.length > 0 ? (
          <div className="row g-4 mb-5">
            {listings.map((item) => (
              <div key={item.id} className="col-xl-3 col-lg-4 col-md-6">
                <ListingCard listing={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-5 rounded-3 border text-center shadow-sm mb-5">
            <div className="fs-1 mb-3">📍</div>
            <h4 className="fw-bold">Aucune fiche enregistrée pour le moment à {nomVille}</h4>
            <p className="text-secondary max-w-md mx-auto mb-4">
              Soyez le premier établissement visible à <strong>{nomVille}</strong> sur notre annuaire national !
            </p>
            <a
              href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20inscrire%20mon%20entreprise%20sur%20l'annuaire."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary fw-bold px-4 py-2"
            >
              Inscrire mon entreprise
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

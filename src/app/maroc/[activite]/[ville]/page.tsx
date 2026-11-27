// src/app/maroc/[activite]/[ville]/page.tsx
// Page combinée Activité + Ville – Style Telecontact

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { ListingCard } from '@/components/listings/ListingCard';

export const revalidate = 1800;

interface Props {
  params: Promise<{ activite: string; ville: string }>;
  searchParams: Promise<{ tri?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { activite, ville } = await params;
  const nomActivite = activite.replace(/-/g, ' ');
  const titreActivite = nomActivite.charAt(0).toUpperCase() + nomActivite.slice(1);
  const nomVille = ville.charAt(0).toUpperCase() + ville.slice(1);

  return {
    title: `${titreActivite} à ${nomVille} – Téléphones, Adresses & Devis`,
    description: `Liste complète des ${titreActivite.toLowerCase()} à ${nomVille} : numéros de téléphone, adresses géolocalisées, avis vérifiés et devis gratuits.`,
  };
}

export default async function ActiviteVillePage({ params, searchParams }: Props) {
  const { activite, ville } = await params;
  const { tri } = await searchParams;

  const nomActivite = activite.replace(/-/g, ' ');
  const titreActivite = nomActivite.charAt(0).toUpperCase() + nomActivite.slice(1);
  const nomVille = ville.charAt(0).toUpperCase() + ville.slice(1);

  // Recherche des professionnels
  let orderByClause: any[] = [{ recommandee: 'desc' }, { verified: 'desc' }, { notesMoyenne: 'desc' }];
  if (tri === 'note') orderByClause = [{ notesMoyenne: 'desc' }];
  if (tri === 'nom') orderByClause = [{ nom: 'asc' }];

  const listings = await prisma.listing.findMany({
    where: {
      statut: 'PUBLIE',
      OR: [
        { categorie: { slug: activite } },
        { specialite: { contains: nomActivite } },
        { nom: { contains: nomActivite } },
        { description: { contains: nomActivite } },
      ],
      ville: { contains: nomVille },
    },
    include: {
      categorie: true,
      photos: { where: { estCover: true }, take: 1 },
      reviews: { where: { statut: 'APPROUVE' }, select: { note: true } },
    },
    orderBy: orderByClause,
    take: 30,
  });

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container-xl">
        
        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/activites" className="text-decoration-none">Activités</Link></li>
            <li className="breadcrumb-item"><Link href={`/maroc/${activite}`} className="text-decoration-none">{titreActivite}</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{nomVille}</li>
          </ol>
        </nav>

        {/* EN-TÊTE DE LA PAGE */}
        <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge bg-primary text-white fw-bold mb-2 text-uppercase">📍 {nomVille}</span>
              <h1 className="fw-bold mb-2 fs-2 text-dark">
                {titreActivite} à {nomVille}
              </h1>
              <p className="text-secondary mb-0">
                Trouvez rapidement un professionnel certifié en {nomActivite} à {nomVille}. Consultez les fiches détaillées, adresses et horaires d&apos;ouverture.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
              <Link href={`/demande-de-devis?activite=${encodeURIComponent(titreActivite)}&ville=${encodeURIComponent(nomVille)}`} className="btn btn-warning fw-bold text-dark me-2">
                📝 Demander un devis à {nomVille}
              </Link>
              */}
            </div>
          </div>
        </div>

        {/* RÉSULTATS */}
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
            <h4 className="fw-bold">Aucun établissement répertorié à {nomVille}</h4>
            <p className="text-secondary max-w-md mx-auto mb-4">
              Vous êtes un professionnel en <strong>{titreActivite}</strong> établi à <strong>{nomVille}</strong> ? Référencez votre entreprise dès maintenant.
            </p>
            <a
              href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20inscrire%20mon%20entreprise%20sur%20l'annuaire."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary fw-bold px-4 py-2"
            >
              Inscrire mon entreprise à {nomVille}
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

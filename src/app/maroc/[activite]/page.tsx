// src/app/maroc/[activite]/page.tsx
// Page d'activité nationale marocaine – Style Telecontact avec filtres avancés et SEO

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { ListingCard } from '@/components/listings/ListingCard';
import { getCategoryIntroDescription } from '@/config/categoryDescriptions';
import { sanitizeSearchParam } from '@/lib/slug';

export const revalidate = 1800;

interface Props {
  params: Promise<{ activite: string }>;
  searchParams: Promise<{ ville?: string; tri?: string; verifie?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { activite } = await params;
  const nomActivite = activite.replace(/-/g, ' ');
  const titre = nomActivite.charAt(0).toUpperCase() + nomActivite.slice(1);

  return {
    title: `${titre} au Maroc – Annuaire, Téléphones & Adresses vérifiées`,
    description: `Trouvez les meilleurs ${titre.toLowerCase()} au Maroc : coordonnées téléphoniques, adresses, fiches certifiées ICE, avis et demande de devis en ligne.`,
  };
}

export default async function ActiviteMarocPage({ params, searchParams }: Props) {
  const { activite: rawActivite } = await params;
  const { ville: rawVille, tri, verifie } = await searchParams;
  const activite = sanitizeSearchParam(rawActivite, 120);
  const ville = sanitizeSearchParam(rawVille, 100);

  // Recherche de la catégorie correspondante
  const category = await prisma.category.findFirst({
    where: {
      OR: [
        { slug: activite },
        { nom: { contains: activite.replace(/-/g, ' ') } },
      ],
    },
  });

  const nomAffiche = category ? category.nom : activite.replace(/-/g, ' ').toUpperCase();

  // Liste des villes du Maroc pour le filtre
  const cities = await prisma.city.findMany({
    orderBy: { ordre: 'asc' },
    take: 15,
  });

  // Filtre de base
  const whereClause: any = {
    statut: 'PUBLIE',
    OR: [
      { categorie: { slug: activite } },
      { specialite: { contains: activite.replace(/-/g, ' ') } },
      { nom: { contains: activite.replace(/-/g, ' ') } },
      { description: { contains: activite.replace(/-/g, ' ') } },
    ],
  };

  if (category) {
    whereClause.OR.push({ categorieId: category.id });
  }

  if (ville) {
    whereClause.ville = { contains: ville };
  }

  if (verifie === 'true') {
    whereClause.verified = true;
  }

  // Tri
  let orderByClause: any[] = [{ recommandee: 'desc' }, { verified: 'desc' }, { notesMoyenne: 'desc' }];
  if (tri === 'note') orderByClause = [{ notesMoyenne: 'desc' }];
  if (tri === 'vues') orderByClause = [{ vues: 'desc' }];
  if (tri === 'nom') orderByClause = [{ nom: 'asc' }];

  const listings = await prisma.listing.findMany({
    where: whereClause,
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
            <li className="breadcrumb-item active" aria-current="page">{nomAffiche}</li>
            {ville && <li className="breadcrumb-item active">📍 {ville}</li>}
          </ol>
        </nav>

        {/* EN-TÊTE DE LA PAGE */}
        <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge bg-warning text-dark fw-bold mb-2 text-uppercase">Annuaire National Maroc</span>
              <h1 className="fw-bold mb-2 fs-2 text-dark">
                {nomAffiche} au Maroc {ville ? `– ${ville}` : ''}
              </h1>
              <p className="text-secondary mb-2">
                {listings.length} professionnel{listings.length > 1 ? 's' : ''} répertorié{listings.length > 1 ? 's' : ''} avec adresses, téléphones directs, mentions légales (ICE & RC) et avis certifiés.
              </p>
              <p className="text-secondary small mb-0" data-seo-intro="true" style={{ lineHeight: '1.7' }}>
                {getCategoryIntroDescription(activite, nomAffiche, category?.description)}
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
              <Link href={`/demande-de-devis?activite=${encodeURIComponent(nomAffiche)}`} className="btn btn-warning fw-bold text-dark me-2">
                📝 Demander un devis
              </Link>
              */}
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

        {/* BARRE DE FILTRES RAPIDES */}
        <div className="bg-white p-3 rounded-3 shadow-sm border mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="small fw-bold text-secondary me-1">Filtrer par ville :</span>
            <Link
              href={`/maroc/${activite}`}
              className={`badge text-decoration-none px-3 py-2 ${!ville ? 'bg-primary text-white' : 'bg-light text-dark border'}`}
            >
              Tout le Maroc
            </Link>
            {cities.slice(0, 6).map((c) => (
              <Link
                key={c.id}
                href={`/maroc/${activite}/${c.slug}`}
                className={`badge text-decoration-none px-3 py-2 ${ville?.toLowerCase() === c.nom.toLowerCase() ? 'bg-primary text-white' : 'bg-light text-dark border'}`}
              >
                {c.nom}
              </Link>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="small text-secondary">Trier par :</span>
            <div className="btn-group btn-group-sm">
              <Link href={`/maroc/${activite}?tri=recent`} className="btn btn-outline-secondary">Recommandés</Link>
              <Link href={`/maroc/${activite}?tri=note`} className="btn btn-outline-secondary">Mieux notés</Link>
              <Link href={`/maroc/${activite}?tri=nom`} className="btn btn-outline-secondary">A-Z</Link>
            </div>
          </div>
        </div>

        {/* GRILLE DES RÉSULTATS */}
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
            <div className="fs-1 mb-3">🔍</div>
            <h4 className="fw-bold">Aucun professionnel répertorié pour le moment</h4>
            <p className="text-secondary max-w-md mx-auto mb-4">
              Soyez le premier établissement référencé dans la catégorie <strong>{nomAffiche}</strong> au Maroc !
            </p>
            <a
              href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20inscrire%20mon%20entreprise%20sur%20l'annuaire."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary fw-bold px-4 py-2"
            >
              Inscrire votre entreprise
            </a>
          </div>
        )}

        {/* TEXTE SEO DE RÉFÉRENCE DE LA CATÉGORIE (STYLE TELECONTACT) */}
        <div className="bg-white p-4 rounded-3 border shadow-sm mt-4">
          <h3 className="fw-bold fs-5 mb-3">
            À propos de la recherche « {nomAffiche} » au Maroc
          </h3>
          <p className="text-secondary small line-height-lg mb-3">
            Vous recherchez un professionnel fiable dans le secteur <strong>{nomAffiche}</strong> ? Notre annuaire national regroupe les coordonnées actualisées, les numéros de téléphone fixes et mobiles, les localisations précises, les identifiants fiscaux marocains (ICE et Registre de Commerce) ainsi que les avis clients vérifiés pour vous guider en toute confiance.
          </p>
          <p className="text-secondary small line-height-lg mb-0">
            Comparez les prestations, demandez un devis gratuit en ligne et contactez directement les prestataires par téléphone ou messagerie WhatsApp. Pour les entreprises opérant dans ce domaine, inscrivez votre établissement pour valoriser vos services et toucher une clientèle active partout au Royaume.
          </p>
        </div>

      </div>
    </div>
  );
}

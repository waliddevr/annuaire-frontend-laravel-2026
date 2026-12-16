// src/app/immobilier/page.tsx
// Module Immobilier complet avec prix en MAD, filtres et liens Mubawab / Avito

import type { Metadata } from 'next';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import Link from 'next/link';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Immobilier – Quartier des Hôpitaux Casablanca',
  description: 'Cabinets médicaux, locaux professionnels, agences immobilières et logements au Quartier des Hôpitaux à Casablanca.',
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/immobilier',
  },
};

interface Props {
  searchParams: Promise<{ type?: string }>;
}

export default async function ImmobilierPage({ searchParams }: Props) {
  const params = await searchParams;
  const filterType = params.type;

  const where: any = { statut: 'PUBLIE' };
  if (filterType) where.type = filterType;

  const annonces = await prisma.annonce.findMany({
    where,
    include: {
      photos: true,
      auteur: { select: { name: true, telephone: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Immobilier</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                🏠 Immobilier au Quartier des Hôpitaux
              </h1>
              <p className="text-muted small mb-0">
                Cabinets médicaux, appartements, studios et locations meublées à Casablanca
              </p>
            </div>
            <Link href="/contact" className="btn btn-yelp btn-sm fw-bold">
              + Publier une annonce
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="alert alert-warning d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4 border-0 shadow-sm">
          <div>
            <strong>Guide loyers 2026 :</strong> consultez les fourchettes de prix et les agences pour les appartements aux Hôpitaux.
          </div>
          <Link href="/quartier-des-hopitaux/appartements-a-louer" className="btn btn-dark btn-sm fw-semibold">
            Voir le guide appartements à louer →
          </Link>
        </div>

        {/* LIENS PARTENAIRES EXTERNES */}
        <div className="card mb-4 border rounded-3 shadow-sm bg-white">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-1">🔎 Recherche étendue sur les grands portails marocains</h5>
            <p className="text-muted small mb-3">
              Consultez directement les résultats géociblés sur le quartier des Hôpitaux (sans recopie de données) :
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a
                href="https://www.mubawab.ma/fr/sc/casablanca/quartier-des-hopitaux/immobilier-a-louer"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary btn-sm fw-bold px-3 py-2"
              >
                🌐 Rechercher sur <strong>Mubawab.ma</strong> ↗
              </a>
              <a
                href="https://www.avito.ma/fr/casablanca/immobilier/quartier_des_hopitaux"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-danger btn-sm fw-bold px-3 py-2"
              >
                🌐 Rechercher sur <strong>Avito.ma</strong> ↗
              </a>
            </div>
          </div>
        </div>

        {/* PILLS DE FILTRE PAR TYPE */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          <Link href="/immobilier" className={`btn btn-sm ${!filterType ? 'btn-yelp' : 'btn-outline-secondary'}`}>
            Toutes les annonces
          </Link>
          <Link href="/immobilier?type=LOCATION" className={`btn btn-sm ${filterType === 'LOCATION' ? 'btn-yelp' : 'btn-outline-secondary'}`}>
            À louer
          </Link>
          <Link href="/immobilier?type=VENTE" className={`btn btn-sm ${filterType === 'VENTE' ? 'btn-yelp' : 'btn-outline-secondary'}`}>
            À vendre
          </Link>
          <Link href="/immobilier?type=STUDIO" className={`btn btn-sm ${filterType === 'STUDIO' ? 'btn-yelp' : 'btn-outline-secondary'}`}>
            Studios
          </Link>
          <Link href="/immobilier?type=LOCATION_MEUBLEE" className={`btn btn-sm ${filterType === 'LOCATION_MEUBLEE' ? 'btn-yelp' : 'btn-outline-secondary'}`}>
            Locations meublées
          </Link>
        </div>

        {annonces.length === 0 ? (
          <div className="card p-5 text-center border shadow-sm rounded-3 bg-white">
            <h5 className="fw-bold mb-2">Aucune annonce trouvée dans cette sélection</h5>
            <p className="text-muted mb-0">Consultez les liens vers Mubawab et Avito ci-dessus.</p>
          </div>
        ) : (
          <div className="row g-4">
            {annonces.map((item) => (
              <div key={item.id} className="col-lg-4 col-md-6">
                <div className="card h-100 shadow-sm border rounded-3 overflow-hidden bg-white">
                  <div
                    style={{
                      height: '190px',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Image
                      src={item.photos[0]?.url || (item.type === 'STUDIO' ? '/img/sections/studio_moderne_sejour.jpg' : '/img/sections/appartement_lumineux_studio.jpg')}
                      alt={item.titre}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PC9zdmc+"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="card-body p-3 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-secondary">
                        {item.type.replace('_', ' ')}
                      </span>
                      {item.isDemo && <span className="badge-demo">DÉMO</span>}
                    </div>

                    <h5 className="fw-bold mb-1" style={{ fontSize: '1.1rem' }}>
                      {item.titre}
                    </h5>

                    <div className="fw-bold fs-5 mb-2" style={{ color: 'var(--brand-blue)' }}>
                      {item.prix.toLocaleString('fr-MA')} MAD
                    </div>

                    <p className="text-muted small mb-2">
                      📍 {item.adresse}
                    </p>

                    <div className="d-flex gap-2 text-muted small mb-3 flex-wrap">
                      {item.surface && <span className="badge bg-light text-dark border">📐 {item.surface} m²</span>}
                      {item.pieces && <span className="badge bg-light text-dark border">🚪 {item.pieces} pièces</span>}
                      <span className="badge bg-light text-dark border">{item.meuble ? '🛋️ Meublé' : 'Non meublé'}</span>
                    </div>

                    <p className="small text-secondary mb-3 mt-auto" style={{ lineHeight: '1.5' }}>
                      {item.description}
                    </p>

                    <div className="d-flex gap-2 pt-2 border-top">
                      {item.telephone && (
                        <a href={`tel:${item.telephone}`} className="btn btn-sm btn-outline-dark flex-fill fw-bold">
                          📞 Appeler
                        </a>
                      )}
                      {item.whatsapp && (
                        <a
                          href={`https://wa.me/${item.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-success flex-fill fw-bold"
                          style={{ background: '#25D366', borderColor: '#25D366' }}
                        >
                          💬 WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

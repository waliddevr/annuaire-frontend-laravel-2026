// src/app/actualites/page.tsx
// Actualités du Quartier 100% Yelp

import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import { SafeImage } from '@/components/ui/SafeImage';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Actualités du Quartier des Hôpitaux – Casablanca',
  description: 'Toute l’actualité locale, chantiers, travaux, ouvertures de commerces et événements du quartier.',
};

export default async function ActualitesPage() {
  const articles = await prisma.article.findMany({
    where: { publie: true },
    include: { auteur: { select: { name: true } } },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Actualités</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                📰 Actualités & Événements du Quartier
              </h1>
              <p className="text-muted small mb-0">
                Chantiers urbains, nouveaux commerces, santé et vie associative à Casablanca
              </p>
            </div>
            <Link href="/guides" className="btn btn-outline-dark btn-sm fw-bold">
              📚 Voir les guides pratiques
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {articles.map((art) => (
            <div key={art.id} className="col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm border rounded-3 overflow-hidden bg-white d-flex flex-column">
                <div
                  style={{
                    height: '180px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <SafeImage
                    src={art.imageUrl}
                    fallbackSrc="/img/sections/tramway_station_hopitaux.jpg"
                    alt={art.titre}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                  />
                </div>
                <div className="card-body p-3 d-flex flex-column">
                  <span className="badge bg-secondary mb-2 align-self-start">{art.categorie}</span>
                  <h5 className="fw-bold mb-2">
                    <Link href={`/actualites/${art.slug}`} className="text-dark text-decoration-none">
                      {art.titre}
                    </Link>
                  </h5>
                  <p className="card-text text-muted small mb-3">{art.extrait}</p>
                  <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      {art.publishedAt ? new Date(art.publishedAt).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }) : ''}
                    </small>
                    <Link href={`/actualites/${art.slug}`} className="btn btn-sm btn-yelp">
                      Lire l&apos;article →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

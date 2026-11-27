// src/app/guides/page.tsx
// Guides Pratiques 100% Yelp

import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import { SafeImage } from '@/components/ui/SafeImage';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Guides Pratiques – Quartier des Hôpitaux Casablanca',
  description: 'Guides d’accès, démarches médicales, stationnement et vie pratique dans le quartier des Hôpitaux.',
};

export default async function GuidesPage() {
  const guides = await prisma.article.findMany({
    where: { publie: true, categorie: 'GUIDE' },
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
              <li className="breadcrumb-item active" aria-current="page">Guides</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                📖 Guides & Dossiers Pratiques
              </h1>
              <p className="text-muted small mb-0">
                Conseils utiles, démarches de santé et repères au Quartier des Hôpitaux
              </p>
            </div>
            <Link href="/sante/urgences" className="btn btn-outline-danger btn-sm fw-bold">
              🆘 Urgences
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {guides.length === 0 ? (
            <div className="col-12 text-center py-5">
              <div className="card p-5 border shadow-sm rounded-3 bg-white">
                <h5 className="fw-bold mb-2">Les guides pratiques sont en cours de mise à jour</h5>
                <p className="text-muted mb-3">Revenez bientôt pour découvrir nos dossiers santé et vie locale.</p>
                <div>
                  <Link href="/annuaire" className="btn btn-yelp">
                    Consulter l&apos;annuaire
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            guides.map((g) => (
              <div key={g.id} className="col-lg-6">
                <div className="card h-100 shadow-sm border rounded-3 overflow-hidden bg-white d-flex flex-column">
                  <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                    <SafeImage
                      src={g.imageUrl}
                      fallbackSrc="/img/sections/medecin_specialiste.jpg"
                      alt={g.titre}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                    />
                  </div>
                  <div className="card-body p-4 d-flex flex-column">
                    <span className="badge bg-secondary mb-2 align-self-start">Guide Pratique</span>
                    <h4 className="fw-bold mb-2">
                      <Link href={`/actualites/${g.slug}`} className="text-dark text-decoration-none">
                        {g.titre}
                      </Link>
                    </h4>
                    <p className="text-muted small mb-3">{g.extrait}</p>
                    <Link href={`/actualites/${g.slug}`} className="btn btn-sm btn-yelp mt-auto align-self-start">
                      Lire le dossier complet →
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

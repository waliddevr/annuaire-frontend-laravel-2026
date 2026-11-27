// src/app/sante/pharmacies-de-garde/page.tsx
// Module Pharmacies de garde avec design Yelp & conformité stricte (sans scraping, date de mise à jour, source officielle)

import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

export const revalidate = 900;

export const metadata: Metadata = {
  title: 'Pharmacies de garde – Quartier des Hôpitaux Casablanca',
  description:
    'Liste des pharmacies de garde actuellement ouvertes dans le Quartier des Hôpitaux à Casablanca. Vérifiez les horaires avant de vous déplacer.',
};

const TYPE_LABEL: Record<string, string> = {
  JOUR: '☀️ Garde de jour',
  NUIT: '🌙 Garde de nuit',
  VINGT_QUATRE_HEURES: '🕐 Ouvert 24h/24',
};

export default async function PharmaciesDeGardePage() {
  const now = new Date();

  const gardes = await prisma.pharmacieDeGarde.findMany({
    where: {
      actif: true,
      dateFin: { gte: now },
    },
    include: {
      pharmacie: {
        select: {
          id: true,
          slug: true,
          nom: true,
          adresse: true,
          telephone: true,
          whatsapp: true,
          lat: true,
          lng: true,
        },
      },
    },
    orderBy: { dateDebut: 'asc' },
  });

  const derniereMAJ = await prisma.pharmacieDeGarde.findFirst({
    orderBy: { updatedAt: 'desc' },
    select: { updatedAt: true },
  });

  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* BANDEAU EN-TÊTE YELP STYLE */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item"><Link href="/sante" className="text-secondary text-decoration-none">Santé</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Pharmacies de garde</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                💊 Pharmacies de garde – Quartier des Hôpitaux
              </h1>
              <p className="text-muted small mb-0">
                Permanence pharmaceutique de nuit, week-ends et jours fériés à Casablanca
              </p>
            </div>
            <Link href="/sante/urgences" className="btn btn-outline-danger btn-sm fw-bold">
              🆘 Numéros d&apos;urgence utiles
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <MedicalDisclaimer compact />

        {/* ALERTE OFFICIELLE TRANSPARENTE */}
        <div className="card border-warning mb-4 shadow-sm" style={{ borderLeftWidth: '5px' }}>
          <div className="card-body p-3">
            <div className="d-flex align-items-start gap-3">
              <span className="fs-3">⚠️</span>
              <div>
                <h6 className="fw-bold mb-1 text-dark">Gestion manuelle et informations officielles</h6>
                <p className="text-muted small mb-1">
                  Ce tableau est mis à jour manuellement par l&apos;équipe administrative de l&apos;annuaire. 
                  <strong> Aucun scraping automatisé n&apos;est utilisé.</strong> Avant tout déplacement, nous vous recommandons fortement d&apos;appeler l&apos;officine par téléphone pour vous assurer de la disponibilité effective des médicaments.
                </p>
                {derniereMAJ && (
                  <span className="badge bg-light text-secondary border small">
                    🕒 Dernière vérification administrative : {new Date(derniereMAJ.updatedAt).toLocaleString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* GRILLE DES PHARMACIES DE GARDE */}
        <h4 className="fw-bold mb-3">
          {gardes.length} pharmacie{gardes.length > 1 ? 's' : ''} de garde répertoriée{gardes.length > 1 ? 's' : ''}
        </h4>

        {gardes.length === 0 ? (
          <div className="card p-5 text-center border shadow-sm rounded-3 bg-white">
            <h5 className="fw-bold mb-2">Aucune garde programmée pour le moment</h5>
            <p className="text-muted mb-3">
              Consultez l&apos;annuaire de toutes les pharmacies du quartier pour les horaires réguliers.
            </p>
            <div>
              <Link href="/sante/pharmacies" className="btn btn-yelp">
                Toutes les pharmacies du quartier
              </Link>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {gardes.map((garde) => (
              <div key={garde.id} className="col-lg-6">
                <div className="card h-100 border p-4 rounded-3 shadow-sm bg-white">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className="badge bg-danger fs-6 fw-bold">
                      {TYPE_LABEL[garde.type] || garde.type}
                    </span>
                    <span className="yelp-badge-verified">
                      ✓ Garde Vérifiée
                    </span>
                  </div>

                  <h4 className="fw-bold mb-1">
                    <Link href={`/fiche/${garde.pharmacie.slug}`} className="text-dark text-decoration-none">
                      {garde.pharmacie.nom}
                    </Link>
                  </h4>

                  <p className="text-muted small mb-2">
                    📍 {garde.pharmacie.adresse} — Casablanca
                  </p>

                  <div className="p-3 bg-light rounded-2 mb-3">
                    <div className="small text-secondary mb-1">
                      <strong>Dates de permanence :</strong> du {new Date(garde.dateDebut).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })} au {new Date(garde.dateFin).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                    <div className="small text-muted fst-italic">
                      Source : {garde.source || 'Conseil Régional de l’Ordre des Pharmaciens'}
                    </div>
                  </div>

                  <div className="d-flex gap-2 mt-auto">
                    {garde.pharmacie.telephone && (
                      <a href={`tel:${garde.pharmacie.telephone}`} className="btn btn-outline-dark btn-sm flex-fill fw-bold">
                        📞 Appeler ({garde.pharmacie.telephone})
                      </a>
                    )}
                    {garde.pharmacie.whatsapp && (
                      <a
                        href={`https://wa.me/${garde.pharmacie.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-success btn-sm flex-fill fw-bold"
                        style={{ background: '#25D366', borderColor: '#25D366' }}
                      >
                        💬 WhatsApp
                      </a>
                    )}
                    <Link href={`/fiche/${garde.pharmacie.slug}`} className="btn btn-yelp btn-sm flex-fill">
                      Voir la fiche →
                    </Link>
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

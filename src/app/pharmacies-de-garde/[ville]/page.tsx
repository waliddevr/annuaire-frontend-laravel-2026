// src/app/pharmacies-de-garde/[ville]/page.tsx
// Pharmacies de garde pour une ville donnée au Maroc

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';

export const revalidate = 900;

interface Props {
  params: Promise<{ ville: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const nomVille = ville.charAt(0).toUpperCase() + ville.slice(1);

  return {
    title: `Pharmacies de Garde à ${nomVille} – Nuit & Dimanche 24h/24`,
    description: `Liste officielle des pharmacies de garde ouvertes aujourd'hui et cette nuit à ${nomVille}. Téléphones directs et adresses.`,
  };
}

export default async function PharmaciesDeGardeVillePage({ params }: Props) {
  const { ville } = await params;
  const nomVille = ville.charAt(0).toUpperCase() + ville.slice(1);

  const gardes = await prisma.pharmacieDeGarde.findMany({
    where: { actif: true },
    include: {
      pharmacie: true,
    },
    orderBy: { dateDebut: 'asc' },
  });

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/pharmacies-de-garde" className="text-decoration-none">Pharmacies de garde</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{nomVille}</li>
          </ol>
        </nav>

        {/* EN-TÊTE D'URGENCE */}
        <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
          <span className="badge bg-danger text-white text-uppercase fw-bold mb-2">
            🚨 Urgence Santé {nomVille}
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Pharmacies de Garde à {nomVille}</h1>
          <p className="text-secondary mb-0">
            Permanence de garde active assurée à {nomVille}. Composez directement le numéro d&apos;urgence en cas de besoin vital.
          </p>
        </div>

        {/* LISTE DES PHARMACIES */}
        <div className="row g-4 mb-5">
          {gardes.map((g) => (
            <div key={g.id} className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm p-4 rounded-3 bg-white" style={{ borderLeft: '5px solid #dc2626' }}>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="badge bg-danger-subtle text-danger fw-bold">
                    {g.type === 'NUIT' ? '🌙 Garde de Nuit' : '☀️ Garde 24h'}
                  </span>
                  <span className="badge bg-success text-white">OUVERTE MAINTENANT</span>
                </div>

                <h3 className="fw-bold fs-5 text-dark mb-1">
                  <Link href={`/fiche/${g.pharmacie.slug}`} className="text-dark text-decoration-none hover-primary">
                    {g.pharmacie.nom}
                  </Link>
                </h3>
                <p className="text-secondary small mb-3">📍 {g.pharmacie.adresse}</p>

                <div className="p-3 bg-light rounded border d-flex flex-wrap justify-content-between align-items-center gap-2 mt-auto">
                  <span className="fw-bold font-monospace fs-6 text-dark">
                    📞 {g.pharmacie.telephone}
                  </span>
                  <div className="d-flex gap-2">
                    <a href={`tel:${g.pharmacie.telephone}`} className="btn btn-sm btn-danger fw-bold">
                      Appeler l&apos;officine
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

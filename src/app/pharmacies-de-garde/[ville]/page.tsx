// src/app/pharmacies-de-garde/[ville]/page.tsx
// Pharmacies de garde pour une ville donnée

import type { Metadata } from 'next';
import Link from 'next/link';
import { getPharmaciesGarde, type PharmacieGardeDTO } from '@/lib/api';
import { Phone, MapPin, Clock, Pill } from 'lucide-react';

export const revalidate = 180;

interface Props {
  params: Promise<{ ville: string }>;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function isCurrentlyActive(g: PharmacieGardeDTO) {
  const now = Date.now();
  return new Date(g.date_debut).getTime() <= now && new Date(g.date_fin).getTime() >= now;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const nomVille = decodeURIComponent(ville).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `Pharmacies de Garde à ${nomVille} – Nuit & Dimanche 24h/24`,
    description: `Liste des pharmacies de garde ouvertes aujourd'hui et cette nuit à ${nomVille}. Téléphones directs et adresses.`,
  };
}

export default async function PharmaciesDeGardeVillePage({ params }: Props) {
  const { ville } = await params;
  const nomVille = decodeURIComponent(ville).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const all = await getPharmaciesGarde(ville);
  const gardes = all.filter(isCurrentlyActive);

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl" style={{ maxWidth: 960 }}>

        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/pharmacies-de-garde" className="text-decoration-none">Pharmacies de garde</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{nomVille}</li>
          </ol>
        </nav>

        {/* EN-TÊTE */}
        <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
          <span className="badge bg-danger text-white text-uppercase fw-bold mb-2">
            🚨 Urgence Santé {nomVille}
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Pharmacies de Garde à {nomVille}</h1>
          <p className="text-secondary mb-0">
            Permanence de garde active à {nomVille}. Composez directement le numéro avant de vous déplacer.
          </p>
        </div>

        {/* LISTE DES PHARMACIES */}
        {gardes.length > 0 ? (
          <div className="row g-4 mb-5">
            {gardes.map((g) => (
              <div key={g.id} className="col-lg-6">
                <div className="card h-100 border shadow-sm p-4 rounded-3 bg-white" style={{ borderLeft: '5px solid #dc2626' }}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className="badge d-inline-flex align-items-center gap-1" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
                      <Clock size={12} />
                      <span>Garde de Nuit</span>
                    </span>
                    <span className="badge text-white" style={{ backgroundColor: '#16a34a' }}>
                      <Pill size={12} className="me-1" />
                      Ouverte
                    </span>
                  </div>

                  <h3 className="fw-bold fs-5 text-dark mb-1">{g.name}</h3>
                  <p className="text-secondary small mb-1 d-flex align-items-start gap-1">
                    <MapPin size={14} className="flex-shrink-0 mt-1" />
                    <span>{g.address}</span>
                  </p>
                  <p className="text-muted small mb-3">
                    Du {formatDate(g.date_debut)} au {formatDate(g.date_fin)}
                  </p>

                  <div className="p-3 bg-light rounded border d-flex flex-wrap justify-content-between align-items-center gap-2 mt-auto">
                    <span className="fw-bold font-monospace fs-6 text-dark d-inline-flex align-items-center gap-1">
                      <Phone size={14} className="text-secondary" />
                      <span>{g.phone || 'Non communiqué'}</span>
                    </span>
                    {g.phone && (
                      <a
                        href={`tel:${g.phone.replace(/\s/g, '')}`}
                        className="btn btn-sm btn-danger fw-bold"
                      >
                        Appeler l&apos;officine
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-5 rounded-3 border text-center shadow-sm mb-5">
            <Pill size={48} className="mx-auto mb-3 text-secondary" />
            <h4 className="fw-bold text-dark">Aucune garde déclarée à {nomVille}</h4>
            <p className="text-secondary mb-3">
              Composez le 141 (SAMU) ou le 15 (Protection Civile) en cas d&apos;urgence.
            </p>
            <Link href="/pharmacies-de-garde" className="btn btn-outline-dark fw-semibold">
              Voir les gardes du Quartier des Hôpitaux
            </Link>
          </div>
        )}

        {/* AVERTISSEMENT */}
        <div className="p-3 bg-white rounded-3 border shadow-sm">
          <p className="text-danger small mb-0 fw-semibold">
            ⚠️ Appelez l&apos;officine par téléphone avant tout déplacement nocturne.
          </p>
        </div>
      </div>
    </div>
  );
}

// src/app/villes/page.tsx
// Répertoire de toutes les villes du Maroc – Style Telecontact

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Villes du Maroc – Annuaire des Entreprises & Professionnels par Ville',
  description:
    'Retrouvez tous les professionnels, artisans, commerces et services de santé dans les 15+ principales villes du Royaume du Maroc.',
};

export default async function VillesIndexPage() {
  const cities = await prisma.city.findMany({
    orderBy: { ordre: 'asc' },
  });

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-primary text-white text-uppercase fw-bold px-3 py-1 mb-2">
            Territoire National
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Annuaire des Professionnels par Ville au Maroc</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Sélectionnez votre ville pour consulter les entreprises, praticiens de santé, cliniques, notaires et prestataires à proximité.
          </p>
        </div>

        {/* GRILLE DES VILLES */}
        <div className="row g-4">
          {cities.map((city) => (
            <div key={city.id} className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm rounded-3 p-4 hover-shadow transition">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <span className="fs-3">🏙️</span>
                    <div>
                      <h2 className="fw-bold fs-5 mb-0 text-dark">
                        <Link href={`/ville/${city.slug}`} className="text-dark text-decoration-none hover-primary">
                          {city.nom}
                        </Link>
                      </h2>
                      <span className="small text-muted">{city.region}</span>
                    </div>
                  </div>
                  <span className="badge bg-light text-primary border fw-semibold">
                    Royaume du Maroc
                  </span>
                </div>

                <div className="d-flex flex-wrap gap-2 mt-auto pt-3 border-top">
                  <Link href={`/ville/${city.slug}`} className="btn btn-sm btn-outline-primary">
                    Voir les professionnels →
                  </Link>
                  <Link href={`/pharmacies-de-garde/${city.slug}`} className="btn btn-sm btn-outline-danger">
                    🚨 Pharmacies de garde
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

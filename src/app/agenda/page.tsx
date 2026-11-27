// src/app/agenda/page.tsx
// Agenda officiel des salons et événements professionnels au Maroc – Style Telecontact

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { SafeImage } from '@/components/ui/SafeImage';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Agenda des Salons & Événements Professionnels au Maroc – Telecontact Style',
  description:
    'Consultez les dates des salons professionnels, congrès médicaux, foires et rendez-vous d\'affaires à Casablanca, Rabat, Marrakech et au Maroc.',
};

export default async function AgendaIndexPage() {
  const events = await prisma.event.findMany({
    orderBy: { dateDebut: 'asc' },
  });

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-success text-white text-uppercase fw-bold px-3 py-1 mb-2">
            Agenda Professionnel Maroc
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Salons, Congrès & Événements B2B</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Découvrez tous les salons spécialisés, expositions commerciales et congrès médicaux programmés au Royaume du Maroc.
          </p>
        </div>

        {/* LISTE DES ÉVÉNEMENTS */}
        <div className="row g-4 mb-5">
          {events.map((evt) => (
            <div key={evt.id} className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden bg-white d-flex flex-column">
                <div style={{ height: '170px', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
                  <SafeImage
                    src={evt.image}
                    fallbackSrc="/img/sections/clinique_reception.jpg"
                    alt={evt.titre}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                  />
                </div>
                <div className="p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="badge bg-success-subtle text-success fw-bold">
                    📍 {evt.ville}
                  </span>
                  <span className="small text-muted font-monospace">
                    {new Date(evt.dateDebut).toLocaleDateString('fr-MA')}
                  </span>
                </div>

                <h3 className="fw-bold fs-5 text-dark mb-2">
                  <Link href={`/agenda/${evt.slug}`} className="text-dark text-decoration-none hover-primary">
                    {evt.titre}
                  </Link>
                </h3>

                <p className="text-secondary small mb-3" style={{ lineHeight: '1.6' }}>
                  {evt.description}
                </p>

                <div className="mt-auto pt-3 border-top small text-secondary d-flex justify-content-between align-items-center">
                  <span>🏢 {evt.lieu || evt.ville}</span>
                  <Link href={`/agenda/${evt.slug}`} className="btn btn-sm btn-outline-success">
                    Détails du salon →
                  </Link>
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

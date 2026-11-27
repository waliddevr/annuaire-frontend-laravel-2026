// src/app/agenda/[slug]/page.tsx
// Page détail d'un événement / salon professionnel au Maroc

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { SafeImage } from '@/components/ui/SafeImage';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await prisma.event.findUnique({ where: { slug } });
  if (!event) return { title: 'Événement introuvable' };

  return {
    title: `${event.titre} à ${event.ville} – Agenda des Salons Maroc`,
    description: event.description.slice(0, 155),
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await prisma.event.findUnique({ where: { slug } });
  if (!event) notFound();

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/agenda" className="text-decoration-none">Agenda</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{event.titre}</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white max-w-3xl mx-auto">
          {event.image && (
            <div style={{ maxHeight: '340px', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
              <SafeImage
                src={event.image}
                fallbackSrc="/img/sections/clinique_reception.jpg"
                alt={event.titre}
                style={{ width: '100%', height: '100%', maxHeight: '340px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          )}
          <div className="p-4 p-md-5">
          <span className="badge bg-success text-white fw-bold mb-2 align-self-start text-uppercase">
            📍 {event.ville} • Événement B2B
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-3">{event.titre}</h1>

          <div className="p-3 bg-light rounded-3 border mb-4">
            <div className="row g-2 small">
              <div className="col-sm-6">
                <strong>📅 Date de début :</strong> {new Date(event.dateDebut).toLocaleDateString('fr-MA')}
              </div>
              {event.dateFin && (
                <div className="col-sm-6">
                  <strong>🏁 Date de fin :</strong> {new Date(event.dateFin).toLocaleDateString('fr-MA')}
                </div>
              )}
              <div className="col-sm-6">
                <strong>📍 Lieu / Parc des Expos :</strong> {event.lieu || event.ville}
              </div>
              {event.organisateur && (
                <div className="col-sm-6">
                  <strong>🏢 Organisateur :</strong> {event.organisateur}
                </div>
              )}
            </div>
          </div>

          <div className="text-secondary mb-4" style={{ lineHeight: '1.8' }}>
            <p className="fs-6">{event.description}</p>
          </div>

          <div className="d-flex flex-wrap gap-2 pt-3 border-top">
            <Link href="/agenda" className="btn btn-outline-secondary">
              ← Retour à l&apos;agenda
            </Link>
            {event.lienExterne && (
              <a href={event.lienExterne} target="_blank" rel="noopener noreferrer" className="btn btn-success fw-bold">
                Site officiel du salon ↗
              </a>
            )}
          </div>
          </div>
        </div>

      </div>
    </div>
  );
}

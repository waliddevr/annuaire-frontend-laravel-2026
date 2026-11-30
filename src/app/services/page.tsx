// src/app/services/page.tsx
// Pôle Services et Commerces 100% Yelp

import type { Metadata } from 'next';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import { ListingCard } from '@/components/listings/ListingCard';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Services et Commerces – Quartier des Hôpitaux Casablanca',
  description: 'Restaurants, cafés, banques, assurances, avocats, instituts de beauté et services à domicile du quartier.',
};

const CATEGORIES_SERVICES = [
  { slug: 'restaurants', label: 'Restaurants & Cafés', icon: '🍽', desc: 'Déjeuners, pauses café et gastronomie' },
  { slug: 'banques', label: 'Banques & Assurances', icon: '🏦', desc: 'Agences bancaires et courtiers' },
  { slug: 'avocats', label: 'Avocats & Experts-comptables', icon: '⚖', desc: 'Conseil juridique et fiscal' },
  { slug: 'beaute', label: 'Beauté & Bien-être', icon: '💆', desc: 'Salons de coiffure, spas et soins' },
  { slug: 'reparation', label: 'Dépannage & Services à domicile', icon: '🔧', desc: 'Plomberie, électricité et entretien' },
  { slug: 'parkings', label: 'Parkings & Stationnement', icon: '🅿', desc: 'Garages gardés et zones de stationnement' },
];

export default async function ServicesPage() {
  const listings = await prisma.listing.findMany({
    where: {
      statut: 'PUBLIE',
      categorie: {
        slug: {
          in: ['restaurants', 'banques', 'avocats', 'beaute', 'reparation', 'parkings', 'autres'],
        },
      },
    },
    include: {
      categorie: true,
      photos: { where: { estCover: true }, take: 1 },
      reviews: { where: { statut: 'APPROUVE' }, select: { note: true } },
    },
    orderBy: { vues: 'desc' },
  });

  return (
    <main style={{ background: '#fdfdfd' }}>
      <style>{`
        .svc-cat-card { transition: box-shadow 0.2s, transform 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
        .svc-cat-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.12); transform: translateY(-2px); }
      `}</style>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Services & Commerces</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                🛍️ Services & Commerces du Quartier
              </h1>
              <p className="text-muted small mb-0">
                Restaurants, banques, professions libérales et services de proximité à Casablanca
              </p>
            </div>
            <a
              href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20ajouter%20un%20commerce%20ou%20service%20sur%20l'annuaire."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-yelp btn-sm fw-bold"
            >
              + Ajouter un commerce
            </a>
          </div>
        </div>
      </div>

      <div className="container py-4">
        {/* BANNIÈRE ILLUSTRÉE COMMERCES & RESTAURATION */}
        <div className="card border-0 rounded-3 overflow-hidden shadow-sm mb-4" style={{ minHeight: '180px', height: '220px', position: 'relative' }}>
          <Image
            src="/img/sections/cafe_restaurant_terrasse.jpg"
            alt="Services commerces et restaurants Quartier des Hôpitaux Casablanca"
            fill
            priority
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PC9zdmc+"
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 100%)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 30px',
              color: '#fff',
            }}
          >
            <div>
              <span className="badge bg-warning text-dark mb-2 fw-bold">COMMERCES DE PROXIMITÉ</span>
              <h3 className="fw-bold mb-1 text-white">Vie locale, Gastronomie & Prestations</h3>
              <p className="small text-light mb-0">Restaurants, pauses café, agences bancaires, avocats et services quotidiens</p>
            </div>
          </div>
        </div>

        <h4 className="fw-bold mb-3">Grandes catégories de services</h4>
        <div className="row g-3 mb-5">
          {CATEGORIES_SERVICES.map((cat) => (
            <div key={cat.slug} className="col-md-4 col-sm-6">
              <Link
                href={`/annuaire?categorie=${cat.slug}`}
                className="card h-100 text-decoration-none border rounded-3 p-3 bg-white svc-cat-card"
              >
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="d-flex align-items-center justify-content-center flex-shrink-0 rounded-3"
                    style={{ width: 52, height: 52, fontSize: '1.6rem', background: '#fff8e1' }}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1" style={{ fontSize: '0.95rem' }}>
                      {cat.label}
                    </h6>
                    <p className="text-muted small mb-0">
                      {cat.desc}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Établissements & Commerces répertoriés</h4>
          <span className="text-muted small">{listings.length} adresses</span>
        </div>

        <div className="d-flex flex-column gap-3">
          {listings.map((l, idx) => (
            <ListingCard
              key={l.id}
              index={idx + 1}
              listing={{
                id: l.id,
                slug: l.slug,
                nom: l.nom,
                adresse: l.adresse,
                telephone: l.telephone,
                whatsapp: l.whatsapp,
                verified: l.verified,
                mise_en_avant: l.mise_en_avant,
                notesMoyenne: l.notesMoyenne,
                vues: l.vues,
                horaires: l.horaires,
                specialite: l.specialite,
                categorie: l.categorie,
                coverPhoto: l.photos[0]?.url,
                nbAvis: l.reviews.length,
              }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

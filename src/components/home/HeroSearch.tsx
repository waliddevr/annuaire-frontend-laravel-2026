'use client';
// src/components/home/HeroSearch.tsx
// Grand Hero Yelp avec fond immersif, double recherche Find / Near et pastilles de catégories

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [near, setNear] = useState('Quartier des Hôpitaux, Casablanca');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    router.push(`/recherche?${params.toString()}`);
  }

  return (
    <section className="yelp-hero">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <h1>Trouvez les meilleurs services du quartier</h1>
            <p>Médecins, cliniques, pharmacies de garde, restaurants et commerces vérifiés</p>

            {/* DUAL SEARCH INPUT YELP */}
            <form onSubmit={handleSubmit} className="mb-3">
              <div className="yelp-search-container" style={{ height: '54px' }}>
                <div className="yelp-search-part find">
                  <label>Quoi</label>
                  <input
                    type="text"
                    placeholder="Médecins, cardiologues, cliniques, tagines..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    style={{ fontSize: '1rem' }}
                  />
                </div>
                <div className="yelp-search-part near">
                  <label>Où</label>
                  <input
                    type="text"
                    value={near}
                    onChange={(e) => setNear(e.target.value)}
                    placeholder="Quartier des Hôpitaux"
                    style={{ fontSize: '1rem' }}
                  />
                </div>
                <button type="submit" className="yelp-search-btn" style={{ padding: '0 28px' }}>
                  <span style={{ fontWeight: 800 }}>Rechercher</span>
                </button>
              </div>
            </form>

            {/* CATÉGORIES POPULAIRES EN PASTILLES */}
            <div className="yelp-category-pills">
              <Link href="/sante/pharmacies-de-garde" className="yelp-pill pill-red">
                🚨 Pharmacies de garde
              </Link>
              <Link href="/sante/medecins" className="yelp-pill">
                👨‍⚕️ Médecins Spécialistes
              </Link>
              <Link href="/sante/cliniques" className="yelp-pill">
                🏥 Cliniques Privées
              </Link>
              <Link href="/services" className="yelp-pill pill-green">
                🍽️ Restaurants & Commerces
              </Link>
              <Link href="/immobilier" className="yelp-pill">
                🏠 Immobilier & Studios
              </Link>
              <Link href="/sante/urgences" className="yelp-pill pill-red">
                🆘 Urgences 24/7
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

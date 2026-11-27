// src/app/vie-pratique/page.tsx
// Vie pratique 100% Yelp pour le Quartier des Hôpitaux

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Vie Pratique & Transports – Quartier des Hôpitaux Casablanca',
  description: 'Transports, tramway T1, stationnement, écoles et vie pratique du quartier des Hôpitaux.',
};

export default function ViePratiquePage() {
  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Vie pratique</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                🧭 Vie Pratique & Mobilité au Quartier des Hôpitaux
              </h1>
              <p className="text-muted small mb-0">
                Transports en commun, stationnement, facultés et vie quotidienne à Casablanca
              </p>
            </div>
            <Link href="/sante/urgences" className="btn btn-outline-danger btn-sm fw-bold">
              🆘 Urgences 24h/24
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        {/* BANNIÈRE ILLUSTRÉE TRAMWAY & MOBILITÉ */}
        <div className="card border-0 rounded-3 overflow-hidden shadow-sm mb-4" style={{ height: '220px', position: 'relative' }}>
          <Image
            src="/img/sections/tramway_station_hopitaux.jpg"
            alt="Mobilité et Tramway Quartier des Hôpitaux Casablanca"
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
              <span className="badge bg-success mb-2">TRAMWAY LIGNE T1 & ACCÈS</span>
              <h3 className="fw-bold mb-1 text-white">Au cœur des mobilités de Casablanca</h3>
              <p className="small text-light mb-0">Stations Faculté de Médecine et Hôpital 20 Août • Stationnement & Facultés</p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card h-100 shadow-sm border p-4 rounded-3 bg-white">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span style={{ fontSize: '2.5rem' }}>🚊</span>
                <div>
                  <h5 className="fw-bold mb-0">Tramway & Transports en commun</h5>
                  <span className="text-muted small">Ligne T1 du Tramway de Casablanca</span>
                </div>
              </div>
              <p className="text-secondary small" style={{ lineHeight: '1.6' }}>
                Le quartier est idéalement desservi par la <strong>Ligne T1 du Tramway</strong> (stations <em>Faculté de Médecine</em> et <em>Hôpital 20 Août</em>), assurant une liaison rapide vers Sidi Moumen, le centre-ville et Lissasfa.
              </p>
              <ul className="text-secondary small mb-0">
                <li>Correspondances faciles avec le réseau de bus Alsa Casablanca.</li>
                <li>Stations de taxis rouges en continu le long des grands boulevards.</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card h-100 shadow-sm border p-4 rounded-3 bg-white">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span style={{ fontSize: '2.5rem' }}>🅿️</span>
                <div>
                  <h5 className="fw-bold mb-0">Stationnement & Garages Gardés</h5>
                  <span className="text-muted small">Accès véhicules et parkings</span>
                </div>
              </div>
              <p className="text-secondary small" style={{ lineHeight: '1.6' }}>
                En raison de l&apos;affluence quotidienne liée aux pôles médicaux, plusieurs parkings sécurisés et zones de stationnement gardées de jour comme de nuit sont accessibles autour des artères principales.
              </p>
              <Link href="/services" className="btn btn-sm btn-outline-dark mt-auto">
                Consulter les parkings répertoriés →
              </Link>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card h-100 shadow-sm border p-4 rounded-3 bg-white">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span style={{ fontSize: '2.5rem' }}>🎓</span>
                <div>
                  <h5 className="fw-bold mb-0">Pôle Universitaire & Formation Médicale</h5>
                  <span className="text-muted small">Universités et instituts de santé</span>
                </div>
              </div>
              <p className="text-secondary small" style={{ lineHeight: '1.6' }}>
                Le quartier abrite la <strong>Faculté de Médecine et de Pharmacie de Casablanca</strong>, la Faculté de Chirurgie Dentaire et plusieurs instituts supérieurs paramédicaux, formant l&apos;élite médicale du pays.
              </p>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card h-100 shadow-sm border p-4 rounded-3 bg-white border-danger" style={{ borderLeftWidth: '5px' }}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <span style={{ fontSize: '2.5rem' }}>🚨</span>
                <div>
                  <h5 className="fw-bold mb-0 text-danger">Services d&apos;Urgence & Garde</h5>
                  <span className="text-muted small">Accès direct 24h/24</span>
                </div>
              </div>
              <p className="text-secondary small" style={{ lineHeight: '1.6' }}>
                Permanences médicales, CHU Ibn Rochd, urgences pédiatriques et pharmacies de garde assurant le service de nuit.
              </p>
              <div className="d-flex gap-2 mt-auto">
                <Link href="/sante/urgences" className="btn btn-sm btn-yelp flex-fill">
                  Numéros d&apos;urgence
                </Link>
                <Link href="/sante/pharmacies-de-garde" className="btn btn-sm btn-outline-danger flex-fill">
                  Pharmacies de garde
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

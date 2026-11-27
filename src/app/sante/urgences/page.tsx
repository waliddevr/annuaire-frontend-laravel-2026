// src/app/sante/urgences/page.tsx
// Numéros d'urgence officiels au Maroc avec appel direct tel: et conformité stricte

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Urgences et Numéros utiles – Quartier des Hôpitaux Casablanca',
  description: 'Numéros d\'urgence officiels à Casablanca : Protection civile 15, Police secours 19, Gendarmerie royale 177, SAMU 141.',
};

const URGENCES = [
  { numero: '15', nom: 'Protection civile (Pompiers & Ambulances)', emoji: '🚒', desc: 'Secours d’urgence, accidents et interventions d’incendie.' },
  { numero: '19', nom: 'Police secours (Urbain)', emoji: '👮', desc: 'Sécurité publique, urgences et interventions urbaines à Casablanca.' },
  { numero: '177', nom: 'Gendarmerie royale', emoji: '🛡️', desc: 'Interventions en zone périurbaine et sur le réseau autoroutier.' },
  { numero: '141', nom: 'SAMU Maroc (Aide médicale urgente)', emoji: '🚑', desc: 'Orientation et coordination médicale d’urgence 24h/24.' },
];

export default function UrgencesPage() {
  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item"><Link href="/sante" className="text-secondary text-decoration-none">Santé</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Urgences</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem', color: 'var(--brand-red)' }}>
                🚨 Urgences & Numéros Utiles à Casablanca
              </h1>
              <p className="text-muted small mb-0">
                Services publics de secours d&apos;urgence disponibles 24h/24 et 7j/7
              </p>
            </div>
            <Link href="/sante/pharmacies-de-garde" className="btn btn-outline-dark btn-sm fw-bold">
              💊 Voir les pharmacies de garde
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        {/* AVERTISSEMENT OBLIGATOIRE */}
        <div className="card border-danger mb-4 shadow-sm" style={{ borderLeftWidth: '5px' }}>
          <div className="card-body p-3">
            <div className="d-flex align-items-start gap-3">
              <span className="fs-3">⚠️</span>
              <div>
                <h6 className="fw-bold mb-1 text-danger">En cas d&apos;urgence vitale immédiate</h6>
                <p className="text-muted small mb-0">
                  Composez directement le <strong>15</strong> (Protection Civile) ou le <strong>141</strong> (SAMU).<br />
                  <strong>Note importante :</strong> Ces numéros officiels d&apos;intérêt public sont fournis gracieusement. Nous invitons tout citoyen à vérifier régulièrement la validité des coordonnées auprès des autorités administratives marocaines.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-4">
          {URGENCES.map((u) => (
            <div key={u.numero} className="col-lg-3 col-md-6">
              <div className="card h-100 text-center border p-4 shadow-sm rounded-3 bg-white">
                <div style={{ fontSize: '2.5rem' }} className="mb-2">{u.emoji}</div>
                <h2 className="fw-bold my-1" style={{ fontSize: '3rem', color: 'var(--brand-red)' }}>
                  {u.numero}
                </h2>
                <h6 className="fw-bold mb-2">{u.nom}</h6>
                <p className="text-muted small mb-4">{u.desc}</p>
                <a
                  href={`tel:${u.numero}`}
                  className="btn w-100 py-2 fw-bold mt-auto text-white"
                  style={{ background: 'var(--brand-red)' }}
                >
                  📞 Appeler le {u.numero}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* BANNIÈRE ILLUSTRÉE URGENCES */}
        <div className="card border-0 rounded-3 overflow-hidden shadow-sm mb-4" style={{ height: '220px', position: 'relative' }}>
          <Image
            src="/img/sections/urgences_ambulance_samu.jpg"
            alt="Services d'urgence et ambulances Casablanca"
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
              <span className="badge bg-danger mb-2">SECOURS D&apos;URGENCE 24/7</span>
              <h3 className="fw-bold mb-1 text-white">Permanence hospitalière et secours médicalisé</h3>
              <p className="small text-light mb-0">Casablanca — Prise en charge immédiate au cœur du pôle hospitalier</p>
            </div>
          </div>
        </div>

        {/* HÔPITAUX & CENTRES DU QUARTIER */}
        <div className="card border p-4 rounded-3 shadow-sm bg-white">
          <h4 className="fw-bold mb-3">Principaux centres hospitaliers à proximité</h4>
          <p className="text-muted small mb-3">
            Le Quartier des Hôpitaux concentre les pôles de référence médicale du Maroc, notamment le Centre Hospitalier Universitaire Ibn Rochd et de nombreux centres spécialisés.
          </p>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="p-3 border rounded-2">
                <div className="fw-bold">CHU Ibn Rochd</div>
                <div className="text-muted small">Rue des Hôpitaux, Casablanca</div>
                <div className="small text-danger fw-semibold mt-1">Urgences Générales 24h/24</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 border rounded-2">
                <div className="fw-bold">Hôpital 20 Août 1953</div>
                <div className="text-muted small">Avenue Hassan II, Casablanca</div>
                <div className="small text-danger fw-semibold mt-1">Ophtalmologie & Spécialités</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 border rounded-2">
                <div className="fw-bold">Hôpital d&apos;Enfants Abderrahim Harouchi</div>
                <div className="text-muted small">Quartier des Hôpitaux, Casablanca</div>
                <div className="small text-danger fw-semibold mt-1">Urgences Pédiatriques 24h/24</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

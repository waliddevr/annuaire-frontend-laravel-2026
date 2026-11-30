// src/app/heure-maroc/page.tsx
// Heure et Date au Maroc — Quartier des Hôpitaux

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/config/site';
import { MoroccoClockClient } from './MoroccoClockClient';

export const metadata: Metadata = {
  title: `Heure au Maroc – Quelle heure est-il à Casablanca ? | ${SITE.name}`,
  description:
    'Heure exacte au Maroc (GMT+1). Horloge en temps réel, date du jour, horaires de prière indicatifs et décalages horaires avec Paris, New York et Dubaï.',
  alternates: { canonical: '/heure-maroc' },
};

export default function HeureMarocPage() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl" style={{ maxWidth: 900 }}>

        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/vie-pratique" className="text-decoration-none">Vie pratique</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Heure au Maroc</li>
          </ol>
        </nav>

        <div className="text-center mb-4">
          <h1 className="fw-bold fs-2 text-dark mb-2">🕐 Heure et Date au Maroc</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: 560 }}>
            Fuseau horaire : <strong>GMT+1</strong> — Horloge en temps réel.
          </p>
        </div>

        <MoroccoClockClient />

        {/* INFORMATIONS COMPLÉMENTAIRES */}
        <div className="row g-4 mt-4">
          <div className="col-md-6">
            <div className="bg-white p-4 rounded-3 border shadow-sm h-100">
              <h3 className="fw-bold fs-6 mb-3">📋 Fuseau horaire du Maroc</h3>
              <ul className="list-unstyled small text-secondary mb-0" style={{ lineHeight: 2 }}>
                <li>• Le Maroc est en <strong>GMT+1</strong> toute l&apos;année depuis 2018</li>
                <li>• Pas de changement d&apos;heure été/hiver</li>
                <li>• Exception : retour au GMT+0 pendant le Ramadan</li>
                <li>• <Link href="/horaires-prieres" className="text-primary text-decoration-none">Horaires de prières →</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="bg-white p-4 rounded-3 border shadow-sm h-100">
              <h3 className="fw-bold fs-6 mb-3">🏥 Horaires utiles au Quartier des Hôpitaux</h3>
              <ul className="list-unstyled small text-secondary mb-0" style={{ lineHeight: 2 }}>
                <li>• CHU Ibn Rochd Urgences : <strong>24h/24</strong></li>
                <li>• Pharmacies de garde : <Link href="/pharmacies-de-garde" className="text-primary text-decoration-none">voir la liste</Link></li>
                <li>• Cabinets médicaux : généralement 9h – 12h30 / 15h – 19h</li>
                <li>• Laboratoires d&apos;analyses : 7h – 18h (lun-sam)</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

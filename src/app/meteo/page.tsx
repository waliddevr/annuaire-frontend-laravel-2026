// src/app/meteo/page.tsx
// Météo Casablanca – Quartier des Hôpitaux

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/config/site';
import { MeteoClient } from './MeteoClient';

export const metadata: Metadata = {
  title: `Météo Casablanca – Quartier des Hôpitaux | ${SITE.name}`,
  description:
    'Prévisions météo en temps réel pour le Quartier des Hôpitaux à Casablanca : température, humidité, vent et prévisions sur 7 jours.',
  alternates: { canonical: '/meteo' },
};

async function fetchInitialMeteo(lat: number, lng: number) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum,wind_speed_10m_max,sunrise,sunset,uv_index_max&timezone=Africa%2FCasablanca&forecast_days=7`;
    const res = await fetch(url, { next: { revalidate: 900 } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function MeteoPage() {
  const initial = await fetchInitialMeteo(SITE.lat, SITE.lng);

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl" style={{ maxWidth: 900 }}>

        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/vie-pratique" className="text-decoration-none">Vie pratique</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Météo</li>
          </ol>
        </nav>

        <div className="text-center mb-4">
          <h1 className="fw-bold fs-2 text-dark mb-2">🌤️ Météo – Quartier des Hôpitaux, Casablanca</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: 560 }}>
            Prévisions météo en temps réel et sur 7 jours pour le Quartier des Hôpitaux.
          </p>
        </div>

        <MeteoClient lat={SITE.lat} lng={SITE.lng} initialData={initial} />

      </div>
    </div>
  );
}

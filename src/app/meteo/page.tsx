// src/app/meteo/page.tsx
// Météo Casablanca – Quartier des Hôpitaux

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/config/site';
import { MeteoClient } from './MeteoClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Météo Casablanca – Prévisions en temps réel | Quartier des Hôpitaux',
  },
  description:
    'Météo Casablanca en temps réel : température, humidité, vent, indice UV et prévisions sur 7 jours. Données actualisées pour le Quartier des Hôpitaux.',
  alternates: { canonical: 'https://quartierdeshopitaux.ma/meteo' },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: 'https://quartierdeshopitaux.ma/meteo',
    title: 'Météo Casablanca – Prévisions en temps réel',
    description:
      'Température, humidité, vent, indice UV et prévisions sur 7 jours pour le Quartier des Hôpitaux à Casablanca.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Météo Casablanca – Prévisions en temps réel',
    description:
      'Météo en temps réel et prévisions sur 7 jours pour le Quartier des Hôpitaux, Casablanca.',
  },
};

const METEO_FAQ = [
  {
    q: 'Quelle est la température moyenne à Casablanca ?',
    a: "La température moyenne à Casablanca varie de 12 °C en janvier à 27 °C en août. En hiver, les minimales descendent rarement sous 7 °C. L'influence de l'Atlantique modère les extrêmes.",
  },
  {
    q: 'Quand pleut-il à Casablanca ?',
    a: "Les précipitations se concentrent entre novembre et mars, avec un pic en décembre-janvier (environ 70-80 mm/mois). L'été est quasiment sec de juin à septembre.",
  },
  {
    q: 'Fait-il chaud à Casablanca en été ?',
    a: 'Les températures estivales à Casablanca restent modérées (22 à 28 °C) grâce aux brises atlantiques. Les journées au-dessus de 35 °C sont rares et liées au chergui, un vent chaud du sud-est.',
  },
  {
    q: 'Quelle est la meilleure période pour visiter Casablanca ?',
    a: "Les meilleures périodes sont le printemps (avril-mai) et l'automne (septembre-octobre) : températures agréables (18-25 °C), peu de pluie et ensoleillement optimal.",
  },
  {
    q: 'Où consulter la météo du Quartier des Hôpitaux à Casablanca ?',
    a: 'La page quartierdeshopitaux.ma/meteo affiche les prévisions météo en temps réel pour le Quartier des Hôpitaux à Casablanca : température, humidité, vent, indice UV et prévisions sur 7 jours, actualisées automatiquement.',
  },
];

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

  const meteoJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Météo Casablanca – Prévisions en temps réel',
      description:
        'Météo Casablanca en temps réel : température, humidité, vent, indice UV et prévisions sur 7 jours. Données actualisées pour le Quartier des Hôpitaux.',
      url: 'https://quartierdeshopitaux.ma/meteo',
      inLanguage: 'fr',
      isPartOf: {
        '@type': 'WebSite',
        name: 'Quartier des Hôpitaux – Annuaire Casablanca',
        url: 'https://quartierdeshopitaux.ma',
      },
      about: {
        '@type': 'City',
        name: 'Casablanca',
        containedInPlace: {
          '@type': 'Country',
          name: 'Maroc',
        },
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil',
            item: 'https://quartierdeshopitaux.ma',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Vie pratique',
            item: 'https://quartierdeshopitaux.ma/vie-pratique',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Météo Casablanca',
            item: 'https://quartierdeshopitaux.ma/meteo',
          },
        ],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: METEO_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return (
    <div className="bg-light min-vh-100 py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(meteoJsonLd).replace(/</g, '\\u003c') }}
      />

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

        {/* FAQ VISIBLE (COHÉRENTE AVEC LE JSON-LD FAQPage) */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mt-5 bg-white" aria-label="Questions fréquentes sur la météo à Casablanca">
          <h2 className="fs-5 fw-bold text-dark mb-3">Questions fréquentes — Météo à Casablanca</h2>
          <div className="d-flex flex-column gap-3">
            {METEO_FAQ.map((item) => (
              <div key={item.q} className="border-bottom pb-3 last:border-0">
                <h3 className="fs-6 fw-semibold text-dark mb-1">{item.q}</h3>
                <p className="small text-secondary mb-0">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

// src/app/horaires-prieres/page.tsx
// Horaires de prières à Casablanca – Quartier des Hôpitaux
// Source : API Aladhan (gratuite) — Méthode 21 (Ministère des Habous et Affaires Islamiques du Maroc)

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/config/site';
import { PrayerTimesClient } from './PrayerTimesClient';

export const revalidate = 3600; // 1h — les horaires ne changent qu'une fois par jour

export const metadata: Metadata = {
  title: `Horaires de Prières à Casablanca – Quartier des Hôpitaux | ${SITE.name}`,
  description:
    'Horaires de prières du jour à Casablanca (Fajr, Dhuhr, Asr, Maghrib, Isha). Méthode officielle du Ministère des Habous du Maroc. Mise à jour quotidienne.',
  alternates: { canonical: '/horaires-prieres' },
  keywords: ['horaires prières casablanca', 'heure salat casablanca', 'adhan casablanca', 'awkat salat', 'مواقيت الصلاة الدار البيضاء'],
};

interface AladhanResponse {
  code: number;
  data: {
    timings: Record<string, string>;
    date: {
      readable: string;
      hijri: {
        date: string;
        day: string;
        weekday: { en: string; ar: string };
        month: { number: number; en: string; ar: string };
        year: string;
      };
      gregorian: {
        date: string;
        day: string;
        weekday: { en: string };
        month: { number: number; en: string };
        year: string;
      };
    };
  };
}

async function fetchPrayerTimes() {
  try {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    const url = `https://api.aladhan.com/v1/timingsByCity/${dd}-${mm}-${yyyy}?city=Casablanca&country=Morocco&method=21`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const json = (await res.json()) as AladhanResponse;
    return json.code === 200 ? json.data : null;
  } catch {
    return null;
  }
}

export default async function HorairesPrieresPage() {
  const data = await fetchPrayerTimes();

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl" style={{ maxWidth: 900 }}>

        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/vie-pratique" className="text-decoration-none">Vie pratique</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Horaires de prières</li>
          </ol>
        </nav>

        <div className="text-center mb-4">
          <h1 className="fw-bold fs-2 text-dark mb-2">🕌 Horaires de Prières à Casablanca</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: 580 }}>
            Horaires officiels selon la méthode du <strong>Ministère des Habous et des Affaires Islamiques du Maroc</strong>.
          </p>
        </div>

        <PrayerTimesClient initialData={data ? { timings: data.timings, date: data.date } : null} />

        {/* MOSQUÉES DU QUARTIER */}
        <div className="row g-4 mt-4">
          <div className="col-md-6">
            <div className="bg-white p-4 rounded-3 border shadow-sm h-100">
              <h3 className="fw-bold fs-6 mb-3">🕌 Mosquées proches du Quartier des Hôpitaux</h3>
              <ul className="list-unstyled small text-secondary mb-0" style={{ lineHeight: 2 }}>
                <li>• Mosquée Al Mouahidine — Bd Moulay Driss 1er</li>
                <li>• Mosquée Al Houda — Rue Sebta</li>
                <li>• Mosquée Ibn Rochd — Près du CHU</li>
                <li>• <Link href="/annuaire" className="text-primary text-decoration-none">Voir tout l&apos;annuaire →</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="bg-white p-4 rounded-3 border shadow-sm h-100">
              <h3 className="fw-bold fs-6 mb-3">📋 À savoir</h3>
              <ul className="list-unstyled small text-secondary mb-0" style={{ lineHeight: 2 }}>
                <li>• Horaires selon la méthode officielle du Ministère des Habous du Maroc</li>
                <li>• Fuseau horaire : Casablanca (GMT+1)</li>
                <li>• Les horaires peuvent varier de ±1 min selon la position exacte</li>
                <li>• <Link href="/heure-maroc" className="text-primary text-decoration-none">Heure actuelle au Maroc →</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <p className="text-muted small text-center mt-4 mb-0">
          Horaires calculés selon la méthode officielle du Ministère des Habous et des Affaires Islamiques du Maroc.
        </p>

      </div>
    </div>
  );
}

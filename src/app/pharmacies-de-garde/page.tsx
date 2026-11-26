import Link from 'next/link';
import type { Metadata } from 'next';
import { getPharmaciesGarde } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Pharmacies de garde — Casablanca & Quartier des Hôpitaux',
  description: 'Liste mise à jour des pharmacies de garde à Casablanca et au Quartier des Hôpitaux.',
};

const VILLES = ['Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Fès', 'Agadir'];

export default async function PharmaciesDeGardePage() {
  const list = await getPharmaciesGarde();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Pharmacies de garde</h1>
        <p className="mt-2 text-slate-600">Consultez les pharmacies de garde de nuit, week-end et jours fériés.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {VILLES.map((v) => (
            <Link
              key={v}
              href={`/pharmacies-de-garde/${v.toLowerCase()}`}
              className="px-3 py-1.5 rounded-full text-sm font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            >
              {v}
            </Link>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Aucune pharmacie de garde publiée pour le moment.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-bold text-slate-900">{p.name}</h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">{p.city}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{p.address}</p>
              {p.phone && (
                <a href={`tel:${p.phone}`} className="mt-3 inline-block text-sm font-semibold text-teal-700 hover:underline">
                  {p.phone}
                </a>
              )}
              <p className="mt-2 text-xs text-slate-400">
                Du {p.date_debut} au {p.date_fin}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

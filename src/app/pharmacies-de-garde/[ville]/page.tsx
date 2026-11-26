import Link from 'next/link';
import type { Metadata } from 'next';
import { getPharmaciesGarde } from '@/lib/api';

type Props = { params: Promise<{ ville: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const label = ville.charAt(0).toUpperCase() + ville.slice(1);
  return {
    title: `Pharmacies de garde à ${label}`,
    description: `Trouvez une pharmacie de garde ouverte à ${label}.`,
  };
}

export default async function PharmaciesDeGardeVillePage({ params }: Props) {
  const { ville } = await params;
  const label = ville.charAt(0).toUpperCase() + ville.slice(1);
  const list = await getPharmaciesGarde(label);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/pharmacies-de-garde" className="text-sm text-teal-700 hover:underline">
        ← Toutes les villes
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold text-slate-900">Pharmacies de garde — {label}</h1>

      {list.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Aucune pharmacie de garde enregistrée pour {label} actuellement.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-slate-900">{p.name}</h2>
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

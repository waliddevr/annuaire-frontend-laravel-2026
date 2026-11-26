import type { Metadata } from 'next';
import { getFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';

type Props = { params: Promise<{ ville: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const label = ville.charAt(0).toUpperCase() + ville.slice(1);
  return {
    title: `Annuaire des professionnels à ${label}`,
    description: `Découvrez les médecins, cliniques, pharmacies et entreprises à ${label}.`,
  };
}

export default async function VilleDetailPage({ params }: Props) {
  const { ville } = await params;
  const label = ville.charAt(0).toUpperCase() + ville.slice(1);
  const res = await getFiches({ city: label });
  const fiches = res?.data || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Professionnels à {label}</h1>
      <p className="mt-2 text-slate-600">{fiches.length} établissement(s) trouvé(s).</p>

      {fiches.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Aucun établissement enregistré pour {label} pour le moment.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fiches.map((f) => (
            <FicheCard key={f.id} fiche={f} />
          ))}
        </div>
      )}
    </div>
  );
}

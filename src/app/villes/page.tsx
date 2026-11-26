import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Villes & Zones couvertes — Annuaire',
  description: 'Explorez les professionnels et services par ville et quartier au Maroc.',
};

const VILLES = [
  { slug: 'casablanca', name: 'Casablanca', desc: 'Quartier des Hôpitaux, Maarif, Gauthier, Anfa, Mers Sultan...' },
  { slug: 'rabat', name: 'Rabat', desc: 'Agdal, Hassan, Souissi, Hay Riad...' },
  { slug: 'marrakech', name: 'Marrakech', desc: 'Guéliz, Hivernage, Médina...' },
  { slug: 'tanger', name: 'Tanger', desc: 'Centre-ville, Malabata, Iberia...' },
  { slug: 'fes', name: 'Fès', desc: 'Ville Nouvelle, Atlas...' },
  { slug: 'agadir', name: 'Agadir', desc: 'Talborjt, Hay Mohammadi, Founty...' },
];

export default function VillesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Villes couvertes</h1>
      <p className="mt-2 text-slate-600">Sélectionnez une ville pour consulter les établissements disponibles.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VILLES.map((v) => (
          <Link key={v.slug} href={`/ville/${v.slug}`} className="rounded-xl border border-slate-200 bg-white p-6 hover:border-teal-500 transition">
            <h2 className="text-lg font-bold text-slate-900">{v.name}</h2>
            <p className="mt-1 text-sm text-slate-600">{v.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

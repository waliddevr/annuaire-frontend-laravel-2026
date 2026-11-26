import { getCategories, getFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
import Link from 'next/link';
export const revalidate = 300;
export default async function QuartierPage() {
  const [{ data: categories }, { data: fiches }] = await Promise.all([getCategories(), getFiches({ quartier: 'Quartier des Hôpitaux' })]);
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-3">Quartier des Hôpitaux, Casablanca</h1>
      <div className="flex flex-wrap gap-2 mb-8">{categories.slice(0, 16).map((c) => <Link key={c.slug} href={`/quartier-des-hopitaux/${c.slug}`} className="bg-white border border-gray-200 hover:border-[#ffce00] text-xs font-semibold px-3 py-1.5 rounded-full">{c.name}</Link>)}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

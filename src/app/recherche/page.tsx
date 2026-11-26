import { searchFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
import Link from 'next/link';
export const dynamic = 'force-dynamic';
export default async function RecherchePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  const { fiches, categories } = q ? await searchFiches(q) : { fiches: [], categories: [] };
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-extrabold text-[#222] mb-2">Résultats pour : &laquo; {q || '...'} &raquo;</h1>
      <p className="text-sm text-gray-600 mb-6">{fiches.length} établissement(s) trouvé(s)</p>
      {categories.length > 0 && <div className="flex flex-wrap gap-2 mb-6">{categories.map((c) => <Link key={c.slug} href={`/annuaire/${c.slug}`} className="bg-[#ffce00] text-[#222] text-xs font-bold px-3 py-1.5 rounded-full">{c.name}</Link>)}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

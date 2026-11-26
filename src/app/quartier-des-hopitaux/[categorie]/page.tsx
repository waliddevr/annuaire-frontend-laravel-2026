import { getCategoryBySlug } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
export const revalidate = 300;
export default async function QuartierCategoriePage({ params }: { params: Promise<{ categorie: string }> }) {
  const { categorie } = await params;
  const res = await getCategoryBySlug(categorie);
  const fiches = res?.fiches?.data || [];
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-6">{res?.category?.name || categorie} — Quartier des Hôpitaux</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

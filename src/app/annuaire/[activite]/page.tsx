import { getCategoryBySlug } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
export const revalidate = 300;
export default async function AnnuaireActivitePage({ params }: { params: Promise<{ activite: string }> }) {
  const { activite } = await params;
  const res = await getCategoryBySlug(activite);
  const fiches = res?.fiches?.data || [];
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-2">{res?.category?.name || activite}</h1>
      <p className="text-gray-600 text-sm mb-8">{res?.category?.description}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

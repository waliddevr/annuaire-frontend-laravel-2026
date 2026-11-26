import { getFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
export const revalidate = 180;
export default async function AnnuairePage({ searchParams }: { searchParams: Promise<{ page?: string; plan?: string }> }) {
  const sp = await searchParams;
  const { data: fiches } = await getFiches({ ...(sp.page ? { page: sp.page } : {}), ...(sp.plan ? { plan: sp.plan } : {}) });
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-6">Annuaire Professionnel</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

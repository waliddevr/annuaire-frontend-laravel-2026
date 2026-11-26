import { getFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
export const revalidate = 300;
export default async function PharmaciesPage() {
  const { data } = await getFiches({ category: 'pharmacies' });
  return <div className="max-w-6xl mx-auto px-4 py-10"><h1 className="text-3xl font-extrabold text-[#222] mb-6">Pharmacies</h1><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{data.map((f) => <FicheCard key={f.id} fiche={f} />)}</div></div>;
}

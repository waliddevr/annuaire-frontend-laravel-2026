import { getFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
export const dynamic = 'force-dynamic';
export default async function RechercheIcePage({ searchParams }: { searchParams: Promise<{ ice?: string }> }) {
  const { ice = '' } = await searchParams;
  const { data: fiches } = ice ? await getFiches({ ice }) : { data: [] };
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-4">Recherche par numéro ICE</h1>
      <form method="GET" className="flex gap-2 mb-8">
        <input type="text" name="ice" defaultValue={ice} placeholder="Entrez les 15 chiffres de l'ICE..." className="flex-1 px-4 py-3 rounded-lg border border-gray-300 bg-white outline-none focus:border-[#ffce00]" />
        <button type="submit" className="bg-[#ffce00] hover:bg-[#e6b800] text-[#222] font-bold px-6 py-3 rounded-lg">Rechercher</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">{fiches.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

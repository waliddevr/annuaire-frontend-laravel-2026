import Link from 'next/link';
import { getFiches } from '@/lib/api';
import { FicheCard } from '@/components/FicheCard';
export const revalidate = 300;
export default async function SanteHubPage() {
  const { data: fiches } = await getFiches();
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-6">Hub Santé & Médical</h1>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
        {[{ href: '/sante/cliniques', label: 'Cliniques' }, { href: '/sante/medecins', label: 'Médecins' }, { href: '/sante/pharmacies', label: 'Pharmacies' }, { href: '/sante/laboratoires', label: 'Laboratoires' }, { href: '/sante/urgences', label: 'Urgences' }].map((i) => (
          <Link key={i.href} href={i.href} className="bg-[#ffce00] hover:bg-[#e6b800] text-[#222] font-bold text-center py-3 px-4 rounded-xl">{i.label}</Link>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{fiches.slice(0, 12).map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
    </div>
  );
}

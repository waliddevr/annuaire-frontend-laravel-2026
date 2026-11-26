import Link from 'next/link';
import { getCategories, getFeaturedFiches, getStats } from '@/lib/api';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { FicheCard } from '@/components/FicheCard';
import { CategoryIcon } from '@/components/CategoryIcon';
import { Search } from 'lucide-react';

export const revalidate = 300;

export default async function HomePage() {
  const [{ grouped, data: allCategories }, featured, stats] = await Promise.all([
    getCategories(),
    getFeaturedFiches(),
    getStats(),
  ]);

  const popular = allCategories.slice(0, 8);
  const groupEntries = Object.entries(grouped).slice(0, 12);

  return (
    <div>
      <section className="bg-[#222222] text-white py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Trouvez un professionnel au Quartier des Hôpitaux</h1>
          <p className="text-gray-300 text-sm sm:text-base mb-8">{stats.fiches_count} établissements et {stats.categories_count} catégories à Casablanca</p>
          <form action="/recherche" method="GET" className="flex flex-col sm:flex-row rounded-xl overflow-hidden shadow-lg bg-white">
            <input type="text" name="q" placeholder="Que cherchez-vous ? (médecin, pharmacie, avocat...)" className="flex-1 px-5 py-4 text-[#222] outline-none text-base" />
            <input type="text" readOnly value="Quartier des Hôpitaux, Casablanca" className="px-5 py-4 bg-gray-100 text-gray-600 text-sm border-t sm:border-t-0 sm:border-l border-gray-200 outline-none" />
            <button type="submit" className="bg-[#ffce00] hover:bg-[#e6b800] text-[#222] font-bold px-7 py-4 flex items-center justify-center gap-2 transition cursor-pointer">
              <Search size={20} /><span>Rechercher</span>
            </button>
          </form>
          {popular.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {popular.map((cat) => (
                <Link key={cat.slug} href={`/annuaire/${cat.slug}`} className="bg-[#ffce00] hover:bg-[#e6b800] text-[#222] text-xs font-bold px-3.5 py-1.5 rounded-full transition">{cat.name}</Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#222]">Établissements à la une</h2>
            <Link href="/annuaire" className="text-sm font-bold text-blue-700 hover:underline">Tout voir →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{featured.map((f) => <FicheCard key={f.id} fiche={f} />)}</div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-[#222] mb-6">Explorer par rubrique</h2>
        {groupEntries.length === 0 ? (
          <p className="text-gray-500 text-sm">Les catégories apparaîtront dès que l&apos;API Laravel sera connectée.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {groupEntries.map(([groupName, cats]) => (
              <div key={groupName} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#ffce00] transition">
                <div className="flex items-center gap-3 mb-3"><CategoryIcon svg={cats[0]?.icon} /><h3 className="font-bold text-base text-[#222]">{groupName}</h3></div>
                <ul className="space-y-1.5 text-sm">
                  {cats.slice(0, 6).map((c) => (<li key={c.slug}><Link href={`/annuaire/${c.slug}`} className="text-gray-700 hover:text-blue-700 hover:underline">{c.name}</Link></li>))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#ffce00] py-14 px-4 mt-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222] mb-3">Développez votre clientèle locale.</h2>
          <p className="text-[#222]/80 text-sm sm:text-base mb-6 max-w-2xl mx-auto">Référencez votre activité au Quartier des Hôpitaux dès maintenant via WhatsApp.</p>
          <a href={getWhatsAppUrl('Bonjour, je souhaite référencer mon activité sur Quartier des Hôpitaux.')} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#222222] hover:bg-black text-[#ffce00] font-bold px-7 py-3.5 rounded-lg transition">Nous contacter sur WhatsApp</a>
        </div>
      </section>
    </div>
  );
}

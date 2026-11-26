import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { Search } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#ffce00] border-b border-black/10 shadow-sm">
      <div className="bg-[#222222] text-white text-xs py-1.5 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span>Urgences Maroc : 15 (SAMU) · 19 (Police) · 177 (Gendarmerie) · 150 (Pompiers)</span>
          <Link href="/pharmacies-de-garde" className="text-[#ffce00] font-semibold hover:underline">Pharmacies de garde</Link>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-[#222222] font-extrabold text-lg tracking-tight">
          <span className="w-9 h-9 rounded-full bg-[#222222] text-[#ffce00] flex items-center justify-center font-black">QH</span>
          <span>Quartier des Hôpitaux</span>
        </Link>
        <form action="/recherche" method="GET" className="flex-1 max-w-md hidden md:flex">
          <input type="text" name="q" placeholder="Médecin, clinique, pharmacie, service..." className="w-full px-4 py-2 rounded-l-full bg-white text-sm text-[#222] outline-none border border-black/10" />
          <button type="submit" aria-label="Rechercher" className="px-4 py-2 rounded-r-full bg-[#222222] text-[#ffce00] hover:bg-black transition"><Search size={18} /></button>
        </form>
        <nav className="flex items-center gap-4 text-sm font-semibold text-[#222222]">
          <Link href="/annuaire" className="hover:underline">Annuaire</Link>
          <Link href="/sante" className="hover:underline">Santé</Link>
          <Link href="/actualites" className="hover:underline hidden sm:inline">Actualités</Link>
          <a href={getWhatsAppUrl('Bonjour, je souhaite ajouter mon entreprise sur Quartier des Hôpitaux.')} target="_blank" rel="noopener noreferrer" className="bg-[#222222] text-[#ffce00] px-3.5 py-2 rounded-lg hover:bg-black transition">
            + Ajouter mon entreprise
          </a>
        </nav>
      </div>
    </header>
  );
}

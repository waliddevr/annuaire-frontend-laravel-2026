import Link from 'next/link';
import type { FicheDTO } from '@/lib/api';
import { MapPin, CheckCircle2, Star, Phone } from 'lucide-react';

export function FicheCard({ fiche }: { fiche: FicheDTO }) {
  const isSponsor = fiche.plan === 'sponsor';
  const isPremium = fiche.plan === 'premium';
  const showPhone = fiche.plan !== 'free' && fiche.contact?.phone;

  return (
    <article className={`bg-white rounded-xl border p-5 transition hover:shadow-md flex flex-col justify-between ${isSponsor ? 'border-[#ffce00] ring-2 ring-[#ffce00]/40' : 'border-gray-200'}`}>
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link href={`/fiche/${fiche.slug}`} className="font-bold text-lg text-[#222222] hover:underline">{fiche.name}</Link>
          <div className="flex items-center gap-1.5 shrink-0">
            {isSponsor && <span className="inline-flex items-center gap-1 bg-[#ffce00] text-[#222] text-xs font-bold px-2.5 py-0.5 rounded-full"><Star size={12} /> Sponsorisé</span>}
            {(isPremium || fiche.is_verified) && <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full"><CheckCircle2 size={12} /> Vérifié</span>}
          </div>
        </div>
        {fiche.category && <span className="inline-block text-xs font-semibold bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md mb-3">{fiche.category.name}</span>}
        <p className="text-sm text-gray-600 flex items-start gap-1.5 mb-2"><MapPin size={15} className="shrink-0 mt-0.5 text-[#222]" /><span>{fiche.address}</span></p>
        {showPhone && <p className="text-sm font-semibold text-[#222] flex items-center gap-1.5"><Phone size={14} /> {fiche.contact.phone}</p>}
      </div>
      <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
        <span className="text-xs text-gray-500">{fiche.quartier || 'Quartier des Hôpitaux'}</span>
        <Link href={`/fiche/${fiche.slug}`} className="text-sm font-bold bg-[#ffce00] hover:bg-[#e6b800] text-[#222] px-3.5 py-1.5 rounded-lg transition">Voir la fiche</Link>
      </div>
    </article>
  );
}

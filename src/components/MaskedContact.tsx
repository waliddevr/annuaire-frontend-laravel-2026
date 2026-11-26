import type { FicheDTO } from '@/lib/api';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { Phone, Mail, Globe, MessageCircle, Lock } from 'lucide-react';

export function MaskedContact({ fiche }: { fiche: FicheDTO }) {
  const isFree = fiche.plan === 'free';
  const isBasic = fiche.plan === 'basic';
  const phoneVisible = !isFree;
  const restVisible = fiche.plan === 'premium' || fiche.plan === 'sponsor';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
      <h3 className="font-bold text-base text-[#222] border-b border-gray-100 pb-2">Coordonnées</h3>
      {fiche.contact.phone && (
        <div className="flex items-center gap-2 text-sm font-semibold text-[#222]">
          <Phone size={16} />
          <span className={phoneVisible ? '' : 'contact-blur'}>{fiche.contact.phone}</span>
        </div>
      )}
      {fiche.contact.whatsapp && (
        <div className="flex items-center gap-2 text-sm">
          <MessageCircle size={16} className="text-emerald-600" />
          <span className={restVisible ? 'font-medium' : 'contact-blur'}>{fiche.contact.whatsapp}</span>
        </div>
      )}
      {fiche.contact.email && (
        <div className="flex items-center gap-2 text-sm">
          <Mail size={16} />
          <span className={restVisible ? 'font-medium' : 'contact-blur'}>{fiche.contact.email}</span>
        </div>
      )}
      {fiche.contact.website && (
        <div className="flex items-center gap-2 text-sm">
          <Globe size={16} />
          <span className={restVisible ? 'text-blue-600 underline' : 'contact-blur'}>{fiche.contact.website}</span>
        </div>
      )}
      {(isFree || isBasic) && (
        <div className="bg-amber-50 border border-[#ffce00] rounded-lg p-3 text-xs text-[#222] space-y-2">
          <p className="font-semibold flex items-center gap-1.5"><Lock size={14} /> Contactez le professionnel pour accéder aux coordonnées complètes</p>
          <a href={getWhatsAppUrl(`Bonjour, je suis le gérant de "${fiche.name}" et je souhaite débloquer mes coordonnées.`)} target="_blank" rel="noopener noreferrer" className="inline-block w-full text-center bg-[#ffce00] hover:bg-[#e6b800] text-[#222] font-bold py-2 px-3 rounded-md transition">
            Valoriser cette fiche via WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

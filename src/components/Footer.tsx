import Link from 'next/link';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function Footer() {
  return (
    <footer className="bg-[#222222] text-gray-300 mt-16 pt-12 pb-8 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div>
          <h3 className="text-[#ffce00] font-bold text-base mb-3">Quartier des Hôpitaux</h3>
          <p className="text-sm text-gray-400 leading-relaxed">L&apos;annuaire local de référence autour du CHU Ibn Rochd à Casablanca.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Explorer</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/annuaire" className="hover:text-[#ffce00]">Tout l&apos;annuaire</Link></li>
            <li><Link href="/sante" className="hover:text-[#ffce00]">Hub Santé</Link></li>
            <li><Link href="/pharmacies-de-garde" className="hover:text-[#ffce00]">Pharmacies de garde</Link></li>
            <li><Link href="/quartier-des-hopitaux" className="hover:text-[#ffce00]">Le Quartier</Link></li>
            <li><Link href="/recherche-ice" className="hover:text-[#ffce00]">Recherche par ICE</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Professionnels</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/espace-pro" className="hover:text-[#ffce00]">Espace Pro</Link></li>
            <li><Link href="/offres-professionnels" className="hover:text-[#ffce00]">Tarifs & Plans</Link></li>
            <li><a href={getWhatsAppUrl('Bonjour, je souhaite référencer mon établissement.')} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffce00]">Ajouter mon entreprise</a></li>
            <li><Link href="/demande-de-devis" className="hover:text-[#ffce00]">Demande de devis</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Informations</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/a-propos" className="hover:text-[#ffce00]">À propos</Link></li>
            <li><Link href="/contact" className="hover:text-[#ffce00]">Contact</Link></li>
            <li><Link href="/mentions-legales" className="hover:text-[#ffce00]">Mentions légales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-[#ffce00]">Confidentialité</Link></li>
            <li><Link href="/conditions-utilisation" className="hover:text-[#ffce00]">CGU</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-2">
        <span>© {new Date().getFullYear()} Quartier des Hôpitaux – Casablanca. Tous droits réservés.</span>
        <span>Annuaire local indépendant</span>
      </div>
    </footer>
  );
}

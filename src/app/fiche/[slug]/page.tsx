import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getFiche } from '@/lib/api';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { MaskedContact } from '@/components/MaskedContact';
import { MapPin, CheckCircle2, Star, Clock, ExternalLink } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const fiche = await getFiche(slug);
  if (!fiche) return { title: 'Fiche introuvable' };
  return { title: fiche.meta_title || `${fiche.name} — Quartier des Hôpitaux Casablanca`, description: fiche.meta_description || fiche.address };
}

export default async function FicheDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fiche = await getFiche(slug);
  if (!fiche) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: fiche.name,
    address: { '@type': 'PostalAddress', streetAddress: fiche.address, addressLocality: fiche.city || 'Casablanca', addressCountry: 'MA' },
    telephone: fiche.contact?.phone || undefined,
    email: fiche.contact?.email || undefined,
    url: fiche.contact?.website || undefined,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {fiche.plan === 'sponsor' && <span className="inline-flex items-center gap-1 bg-[#ffce00] text-[#222] text-xs font-bold px-3 py-1 rounded-full"><Star size={12} /> Sponsorisé</span>}
              {(fiche.is_verified || fiche.plan === 'premium') && <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full"><CheckCircle2 size={12} /> Vérifié</span>}
              {fiche.category && <Link href={`/annuaire/${fiche.category.slug}`} className="text-xs font-semibold bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{fiche.category.name}</Link>}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222] mb-2">{fiche.name}</h1>
            <p className="text-sm text-gray-600 flex items-center gap-2"><MapPin size={16} /> {fiche.address}</p>
          </div>
          {fiche.description && (
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-[#222] pb-2 mb-4 border-b-2 border-[#ffce00]">À propos de cet établissement</h2>
              <div className="prose prose-sm max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: fiche.description }} />
            </section>
          )}
          {fiche.images && fiche.images.length > 0 && (
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-[#222] pb-2 mb-4 border-b-2 border-[#ffce00]">Photos de l&apos;établissement</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {fiche.images.map((url, idx) => <img key={idx} src={url} alt={`${fiche.name} - photo ${idx + 1}`} className="w-full h-52 object-cover rounded-lg border" />)}
              </div>
            </section>
          )}
          {fiche.horaires && Object.keys(fiche.horaires).length > 0 && (
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-[#222] pb-2 mb-4 border-b-2 border-[#ffce00] flex items-center gap-2"><Clock size={18} /> Horaires d&apos;ouverture</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {Object.entries(fiche.horaires).map(([day, hours]) => <div key={day} className="flex justify-between border-b border-gray-100 pb-1.5"><span className="font-semibold capitalize">{day}</span><span className="text-gray-600">{hours}</span></div>)}
              </div>
            </section>
          )}
        </div>
        <aside className="space-y-5">
          <MaskedContact fiche={fiche} />
          {fiche.google_maps_url && <a href={fiche.google_maps_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition"><span>Voir sur Google Maps</span><ExternalLink size={16} /></a>}
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center space-y-3">
            <p className="text-xs text-gray-600">Vous êtes le propriétaire de cet établissement ?</p>
            <a href={getWhatsAppUrl(`Bonjour, je souhaite réclamer la fiche "${fiche.name}" (${fiche.slug}).`)} target="_blank" rel="noopener noreferrer" className="block w-full bg-[#222] hover:bg-black text-[#ffce00] font-bold text-sm py-2.5 px-4 rounded-lg transition">Réclamer ma fiche via WhatsApp</a>
          </div>
        </aside>
      </div>
    </div>
  );
}

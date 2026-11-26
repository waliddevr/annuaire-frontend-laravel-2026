import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Espace Professionnel — Quartier des Hôpitaux',
  description: 'Solutions de visibilité, revendication de fiche et publicité locale pour les professionnels à Casablanca.',
};

export default function EspaceProPage() {
  const cards = [
    {
      title: 'Réclamer votre fiche',
      desc: 'Prenez le contrôle de votre fiche existante et mettez à jour vos horaires et contacts.',
      href: '/espace-pro/reclamer',
    },
    {
      title: 'Valoriser votre établissement',
      desc: 'Ajoutez photos, description détaillée, badge vérifié et lien WhatsApp direct.',
      href: '/espace-pro/valoriser',
    },
    {
      title: 'Annoncer & Sponsoring',
      desc: 'Apparaissez en tête des résultats sur votre spécialité au Quartier des Hôpitaux.',
      href: '/espace-pro/annoncer',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Espace Professionnel</h1>
      <p className="mt-2 text-slate-600">Développez votre visibilité locale auprès des patients et clients de Casablanca.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-teal-500 hover:shadow-md transition"
          >
            <h2 className="text-lg font-bold text-slate-900">{c.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{c.desc}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-teal-700">Découvrir →</span>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-teal-900 text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Vous n&apos;êtes pas encore référencé ?</h2>
          <p className="text-teal-100 text-sm mt-1">Créez votre fiche gratuitement en 2 minutes.</p>
        </div>
        <Link href="/ajouter-entreprise" className="rounded-lg bg-white text-teal-900 px-5 py-2.5 text-sm font-bold hover:bg-teal-50">
          Ajouter mon entreprise
        </Link>
      </div>
    </div>
  );
}

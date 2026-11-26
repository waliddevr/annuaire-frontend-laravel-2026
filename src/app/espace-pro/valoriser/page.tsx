import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Valoriser votre fiche — Espace Pro',
  description: 'Passez à une fiche Premium ou Sponsor pour maximiser vos appels et demandes de rendez-vous.',
};

export default function ValoriserPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Valoriser votre établissement</h1>
      <p className="mt-2 text-slate-600">
        Une fiche complète et vérifiée génère jusqu&apos;à 4x plus de contacts qualifiés.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Ce que vous gagnez</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li>Badge « Établissement Vérifié »</li>
            <li>Galerie photos haute définition et logo</li>
            <li>Bouton WhatsApp et prise de rendez-vous directe</li>
            <li>Horaires détaillés et géolocalisation Google Maps</li>
          </ul>
        </div>
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-teal-950">Prêt à passer au niveau supérieur ?</h2>
            <p className="mt-2 text-sm text-teal-800">Découvrez nos formules adaptées aux professionnels de santé et entreprises.</p>
          </div>
          <Link href="/offres-professionnels" className="mt-6 inline-block text-center rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800">
            Voir les offres
          </Link>
        </div>
      </div>
    </div>
  );
}

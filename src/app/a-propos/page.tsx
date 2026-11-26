import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À propos — Annuaire Quartier des Hôpitaux Casablanca',
  description: 'Présentation de l’annuaire local dédié aux professionnels de santé, entreprises et services du Quartier des Hôpitaux.',
};

export default function AProposPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-5">
      <h1 className="text-3xl font-extrabold text-slate-900">À propos de l&apos;annuaire</h1>
      <p className="text-slate-700 leading-relaxed">
        L&apos;Annuaire du Quartier des Hôpitaux est le portail de référence pour trouver rapidement un médecin spécialiste, une clinique, une pharmacie de garde, un laboratoire d&apos;analyses ou tout service professionnel à Casablanca.
      </p>
      <p className="text-slate-700 leading-relaxed">
        Notre mission est de simplifier la mise en relation entre les patients, les habitants, les entreprises et les acteurs économiques du quartier grâce à des fiches fiables, vérifiées et mises à jour régulièrement.
      </p>
    </div>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Conditions générales d’utilisation — Annuaire Quartier des Hôpitaux',
};

export default function ConditionsUtilisationPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4 text-slate-700">
      <h1 className="text-3xl font-extrabold text-slate-900">Conditions d&apos;utilisation</h1>
      <p>L&apos;accès et l&apos;utilisation de l&apos;annuaire du Quartier des Hôpitaux impliquent l&apos;acceptation pleine et entière des présentes conditions générales.</p>
      <p>Toute extraction automatisée massive (scraping) des données de l&apos;annuaire sans autorisation écrite préalable est strictement interdite.</p>
    </div>
  );
}

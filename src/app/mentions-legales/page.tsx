import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions légales — Annuaire Quartier des Hôpitaux',
};

export default function MentionsLegalesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4 text-slate-700">
      <h1 className="text-3xl font-extrabold text-slate-900">Mentions légales</h1>
      <p>Éditeur : Annuaire Quartier des Hôpitaux — Casablanca, Maroc.</p>
      <p>Contact : contact@quartierdeshopitaux.ma</p>
      <p>Les informations publiées sur ce site sont fournies à titre indicatif et peuvent être modifiées ou mises à jour à tout moment sur demande des professionnels concernés.</p>
    </div>
  );
}

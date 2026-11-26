import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politique de confidentialité — Annuaire Quartier des Hôpitaux',
};

export default function ConfidentialitePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4 text-slate-700">
      <h1 className="text-3xl font-extrabold text-slate-900">Politique de confidentialité</h1>
      <p>Conformément à la loi 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel au Maroc, les données collectées via nos formulaires ne sont utilisées que pour traiter vos demandes de devis, de contact ou de revendication de fiche.</p>
      <p>Vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données en nous écrivant via la page Contact.</p>
    </div>
  );
}

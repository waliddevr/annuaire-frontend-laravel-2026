import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/SubmissionForm';

export const metadata: Metadata = {
  title: 'Ajouter votre entreprise ou cabinet',
  description: 'Inscrivez gratuitement votre cabinet médical, clinique, pharmacie ou entreprise dans l’annuaire du Quartier des Hôpitaux.',
};

export default function AjouterEntreprisePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Ajouter votre entreprise</h1>
      <p className="mt-2 text-slate-600">
        Remplissez ce formulaire pour référencer votre établissement dans l&apos;annuaire du Quartier des Hôpitaux à Casablanca.
      </p>
      <div className="mt-8">
        <SubmissionForm endpoint="/claims" title="Demande d'inscription dans l'annuaire" />
      </div>
    </div>
  );
}

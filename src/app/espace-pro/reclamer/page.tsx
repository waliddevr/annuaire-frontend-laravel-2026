import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/SubmissionForm';

export const metadata: Metadata = {
  title: 'Réclamer votre fiche — Espace Pro',
  description: 'Revendiquez la gestion de votre fiche professionnelle sur l’annuaire du Quartier des Hôpitaux.',
};

export default function ReclamerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Réclamer votre fiche</h1>
      <p className="mt-2 text-slate-600">
        Votre cabinet ou entreprise figure déjà dans notre annuaire ? Demandez le transfert de gestion.
      </p>
      <div className="mt-8">
        <SubmissionForm endpoint="/claims" title="Formulaire de revendication" />
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/SubmissionForm';

export const metadata: Metadata = {
  title: 'Annoncer sur l’annuaire — Quartier des Hôpitaux',
  description: 'Sponsorisez votre fiche et apparaissez en première position sur vos mots-clés à Casablanca.',
};

export default function AnnoncerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Annoncer &amp; Sponsoring</h1>
      <p className="mt-2 text-slate-600">
        Boostez votre visibilité avec nos emplacements sponsorisés sur la page d&apos;accueil et les catégories.
      </p>
      <div className="mt-8">
        <SubmissionForm endpoint="/contact" title="Demander le kit média & tarifs" />
      </div>
    </div>
  );
}

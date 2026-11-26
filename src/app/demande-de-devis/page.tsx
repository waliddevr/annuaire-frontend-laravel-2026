import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/SubmissionForm';

export const metadata: Metadata = {
  title: 'Demande de devis — Quartier des Hôpitaux',
  description: 'Recevez des devis gratuits auprès des professionnels de Casablanca et du Quartier des Hôpitaux.',
};

export default function DemandeDevisPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Demande de devis</h1>
      <p className="mt-2 text-slate-600">
        Décrivez votre besoin et recevez rapidement une réponse de professionnels qualifiés.
      </p>
      <div className="mt-8">
        <SubmissionForm endpoint="/demandes-devis" title="Votre demande de devis" />
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { SubmissionForm } from '@/components/SubmissionForm';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact — Annuaire Quartier des Hôpitaux',
  description: 'Contactez l’équipe de l’annuaire du Quartier des Hôpitaux à Casablanca.',
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Contactez-nous</h1>
      <p className="mt-2 text-slate-600">
        Une question sur une fiche, un partenariat ou une mise à jour ? Écrivez-nous directement.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <SubmissionForm endpoint="/contact" title="Envoyer un message" />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 h-fit">
          <h2 className="font-bold text-slate-900">Coordonnées directes</h2>
          <p className="text-sm text-slate-600">Quartier des Hôpitaux, 20250 Casablanca, Maroc</p>
          <a
            href={getWhatsAppUrl('Bonjour, je souhaite contacter l’équipe de l’annuaire Quartier des Hôpitaux.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Contacter sur WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

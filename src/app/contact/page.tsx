import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contactez-nous — Annuaire Quartier des Hôpitaux Casablanca',
  description:
    'Contactez l’équipe de l’annuaire du Quartier des Hôpitaux à Casablanca pour toute question, mise à jour de fiche ou partenariat.',
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: 'https://quartierdeshopitaux.ma/contact',
    title: 'Contact — Annuaire Quartier des Hôpitaux Casablanca',
    description: 'Contactez notre équipe à Casablanca par formulaire ou WhatsApp.',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

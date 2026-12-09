import type { Metadata } from 'next';
import ReclamerClient from './ReclamerClient';

export const metadata: Metadata = {
  title: 'Réclamer votre fiche professionnelle — Casablanca',
  description:
    'Revendiquez et gérez votre fiche d’établissement dans l’annuaire du Quartier des Hôpitaux à Casablanca.',
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/espace-pro/reclamer',
  },
};

export default function ReclamerPage() {
  return <ReclamerClient />;
}

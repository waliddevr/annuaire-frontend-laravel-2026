import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Offres Professionnels — Tarifs & Plans',
  description: 'Comparez nos formules Gratuit, Basic, Premium et Sponsor sur l’annuaire du Quartier des Hôpitaux.',
};

const PLANS = [
  { name: 'Gratuit', price: '0 DH/an', features: ['Nom, adresse, catégorie', 'Présence dans l’annuaire', 'Demande de mise à jour par email'] },
  { name: 'Basic', price: '900 DH/an', features: ['Téléphone & WhatsApp cliquables', 'Horaires d’ouverture', 'Lien site web & Google Maps'] },
  { name: 'Premium', price: '1 900 DH/an', highlight: true, features: ['Badge Vérifié', 'Logo + Galerie photos', 'Description SEO complète', 'Priorité dans la catégorie'] },
  { name: 'Sponsor', price: '3 500 DH/an', features: ['Mise en avant page d’accueil', 'Top 1 de votre spécialité', 'Support dédié WhatsApp'] },
];

export default function OffresProfessionnelsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900 text-center">Offres Professionnels</h1>
      <p className="mt-2 text-slate-600 text-center">Des formules transparentes pour booster votre visibilité au Quartier des Hôpitaux.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl p-6 flex flex-col justify-between ${
              plan.highlight ? 'border-2 border-teal-600 bg-white shadow-lg' : 'border border-slate-200 bg-white'
            }`}
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>
              <p className="mt-2 text-2xl font-extrabold text-teal-700">{plan.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {plan.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="mt-6 block text-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Choisir {plan.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

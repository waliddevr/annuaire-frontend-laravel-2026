// src/app/conditions-utilisation/page.tsx
import type { Metadata } from 'next';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Conditions d’Utilisation – Quartier des Hôpitaux Annuaire',
};

export default function ConditionsUtilisationPage() {
  return (
    <>
      <div className="sub_header_in sticky_header">
        <div className="container">
          <h1>📜 Conditions Générales d&apos;Utilisation</h1>
        </div>
      </div>

      <main>
        <div className="container margin_60_35">
          <div className="row justify-content-center">
            <div className="col-lg-8" style={{ lineHeight: 1.8 }}>
              <h4>1. Accès au service</h4>
              <p>
                L&apos;annuaire du Quartier des Hôpitaux est un service gratuit permettant la consultation des coordonnées des professionnels et commerces.
              </p>

              <h4 className="mt-4">2. Validation et modération</h4>
              <p>
                Toute fiche ajoutée ou avis déposé est contrôlé et modéré préalablement par l&apos;équipe du site pour garantir la fiabilité des informations locales.
              </p>

              <h4 className="mt-4">3. Responsabilité</h4>
              <p>
                Les informations fournies sont indicatives. Nous recommandons de contacter directement les praticiens pour confirmer les disponibilités.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

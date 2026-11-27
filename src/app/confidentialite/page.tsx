// src/app/confidentialite/page.tsx
// Conformité Loi marocaine 09-08 (CNDP)

import type { Metadata } from 'next';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Politique de confidentialité (Loi 09-08 CNDP) – Quartier des Hôpitaux',
  description: 'Engagement de conformité à la loi 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel.',
};

export default function ConfidentialitePage() {
  return (
    <>
      <div className="sub_header_in sticky_header">
        <div className="container">
          <h1>🔒 Protection des Données Personnelles</h1>
        </div>
      </div>

      <main>
        <div className="container margin_60_35">
          <div className="row justify-content-center">
            <div className="col-lg-9" style={{ lineHeight: 1.8 }}>
              <h3>1. Cadre légal et conformité CNDP</h3>
              <p>
                Le site <strong>Quartier des Hôpitaux – Annuaire</strong> applique strictement les dispositions de la <strong>loi marocaine n° 09-08</strong> relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel.
              </p>

              <h3 className="mt-4">2. Données collectées</h3>
              <p>Les données traitées sont strictement limitées :</p>
              <ul>
                <li><strong>Comptes professionnels :</strong> Nom, e-mail professionnel, téléphone, mot de passe haché (bcrypt).</li>
                <li><strong>Fiches :</strong> Coordonnées publiques d&apos;exercice (adresse, horaires, spécialité).</li>
                <li><strong>Formulaire de contact :</strong> Informations nécessaires au traitement des demandes usagers.</li>
              </ul>

              <h3 className="mt-4">3. Droits d&apos;accès, de rectification et d&apos;opposition</h3>
              <p>
                Conformément aux articles 7, 8 et 9 de la loi 09-08, vous pouvez exercer votre droit d&apos;accès et de rectification à tout moment via le formulaire de contact ou à l&apos;adresse légale du site.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

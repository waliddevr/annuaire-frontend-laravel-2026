// src/app/mentions-legales/page.tsx
import type { Metadata } from 'next';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Mentions Légales – Quartier des Hôpitaux Annuaire',
};

export default function MentionsLegalesPage() {
  return (
    <>
      <div className="sub_header_in sticky_header">
        <div className="container">
          <h1>⚖️ Mentions Légales</h1>
        </div>
      </div>

      <main>
        <div className="container margin_60_35">
          <div className="row justify-content-center">
            <div className="col-lg-8" style={{ lineHeight: 1.8 }}>
              <h4>1. Éditeur de la plateforme</h4>
              <p>
                Le site <strong>Quartier des Hôpitaux – Annuaire</strong> est un annuaire d&apos;intérêt local dédié au quartier des Hôpitaux à Casablanca (Maroc).<br />
                Directeur de la publication : Équipe Quartier des Hôpitaux Annuaire.<br />
                Contact : contact@annuaire-hopitaux-casa.ma
              </p>

              <h4 className="mt-4">2. Hébergement</h4>
              <p>
                Le site est hébergé sur des infrastructures cloud sécurisées conformes aux normes d&apos;intégrité et de haute disponibilité.
              </p>

              <h4 className="mt-4">3. Propriété intellectuelle</h4>
              <p>
                Le design visuel intègre les composants du template Sparker d&apos;Ansonika. Les marques citées (Mubawab, Avito, etc.) appartiennent à leurs propriétaires respectifs et ne sont utilisées qu&apos;à titre de liens indicatifs.
              </p>

              <h4 className="mt-4">4. Avertissement médical impératif</h4>
              <div className="alert alert-warning">
                <strong>Attention :</strong> Ce site ne remplace en aucun cas une consultation médicale et ne vérifie pas les diplômes ou autorisations d&apos;exercice des professionnels mentionnés. Les coordonnées sont indicatives. En cas d&apos;urgence, composez immédiatement le <strong>15</strong> (Protection civile) ou le <strong>141</strong> (SAMU).
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

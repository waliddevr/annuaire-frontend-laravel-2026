// src/app/recherche-ice/page.tsx
// Recherche d'entreprise par ICE (Identifiant Commun de l'Entreprise à 15 chiffres)

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';

interface Props {
  searchParams: Promise<{ ice?: string }>;
}

export const metadata: Metadata = {
  title: 'Recherche par ICE Maroc – Vérification Fiscale & Juridique des Entreprises',
  description:
    'Consultez la fiche légale d\'une entreprise marocaine grâce à son ICE (Identifiant Commun de l\'Entreprise à 15 chiffres) : RC, forme juridique et coordonnées.',
};

export default async function RechercheIcePage({ searchParams }: Props) {
  const { ice } = await searchParams;
  const rawIce = (ice || '').trim();
  const cleanIce = rawIce.replace(/\D/g, '');

  let listing: any = null;
  let errorMsg = '';

  if (cleanIce) {
    if (cleanIce.length !== 15 && rawIce.length > 0) {
      errorMsg = "L'ICE marocain doit comporter exactement 15 chiffres.";
    }

    listing = await prisma.listing.findFirst({
      where: {
        statut: 'PUBLIE',
        ice: cleanIce,
      },
      include: {
        categorie: true,
        reviews: { where: { statut: 'APPROUVE' } },
      },
    });
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-primary text-white text-uppercase fw-bold px-3 py-1 mb-2">
            Référentiel Légal Maroc
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Recherche par ICE (Identifiant Commun de l&apos;Entreprise)</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Vérifiez l&apos;authenticité juridique, la raison sociale et les données certifiées d&apos;une entreprise immatriculée au Royaume du Maroc.
          </p>
        </div>

        {/* FORMULAIRE ICE */}
        <div className="card border-0 shadow-sm p-4 rounded-3 max-w-2xl mx-auto mb-5 bg-white">
          <form method="get" action="/recherche-ice">
            <label className="form-label fw-bold text-dark small text-uppercase">
              Identifiant Commun de l&apos;Entreprise (15 chiffres)
            </label>
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-white">📋</span>
              <input
                type="text"
                name="ice"
                maxLength={15}
                defaultValue={rawIce}
                placeholder="Ex: 001524896000045"
                className="form-control font-monospace"
                required
              />
              <button type="submit" className="btn btn-warning fw-bold text-dark px-4">
                Vérifier l&apos;ICE
              </button>
            </div>
            {errorMsg ? (
              <span className="text-danger small mt-2 d-block fw-semibold">{errorMsg}</span>
            ) : (
              <span className="form-text small text-muted mt-2 d-block">
                L&apos;ICE est l&apos;identifiant officiel obligatoire délivré par l&apos;administration fiscale marocaine.
              </span>
            )}
          </form>
        </div>

        {/* RÉSULTAT */}
        {cleanIce && (
          <div className="max-w-3xl mx-auto mb-5">
            {listing ? (
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                <div className="bg-primary text-white p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-warning text-dark fw-bold">FICHE LÉGALE AUDITÉE</span>
                    <span className="small opacity-75 font-monospace">ICE : {listing.ice}</span>
                  </div>
                  <h2 className="fw-bold fs-3 mb-1">{listing.nom}</h2>
                  <p className="mb-0 opacity-90 small">
                    {listing.formeJuridique || 'Entreprise'} • Secteur : {listing.categorie.nom}
                  </p>
                </div>

                <div className="p-4">
                  <div className="row g-3 mb-4">
                    <div className="col-sm-6">
                      <div className="p-3 bg-light rounded border">
                        <small className="text-muted d-block mb-1">Identifiant Commun (ICE)</small>
                        <strong className="font-monospace fs-6 text-dark">{listing.ice}</strong>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="p-3 bg-light rounded border">
                        <small className="text-muted d-block mb-1">Registre de Commerce (RC)</small>
                        <strong className="font-monospace fs-6 text-dark">{listing.rc || 'En cours de publication'}</strong>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="p-3 bg-light rounded border">
                        <small className="text-muted d-block mb-1">Forme Juridique</small>
                        <strong className="text-dark">{listing.formeJuridique || 'Société'}</strong>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="p-3 bg-light rounded border">
                        <small className="text-muted d-block mb-1">Siège & Ville</small>
                        <strong className="text-dark">{listing.ville || 'Casablanca'}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="fw-bold mb-2">Adresse légale</h5>
                    <p className="text-secondary small mb-0">📍 {listing.adresse}</p>
                    <p className="text-secondary small mb-0">📞 Téléphone : {listing.telephone}</p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 pt-3 border-top">
                    <Link href={`/fiche/${listing.slug}`} className="btn btn-primary fw-bold">
                      Voir la fiche détaillée →
                    </Link>
                    {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
                    <Link href={`/demande-de-devis?societe=${encodeURIComponent(listing.nom)}`} className="btn btn-outline-warning text-dark fw-semibold">
                      Demander un devis
                    </Link>
                    */}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-5 rounded-3 border text-center shadow-sm">
                <div className="fs-1 mb-3">🔍</div>
                <h4 className="fw-bold">Aucune entreprise trouvée pour l&apos;ICE {cleanIce}</h4>
                <p className="text-secondary max-w-md mx-auto mb-4">
                  L&apos;ICE saisi n&apos;est pas encore lié à une fiche publique répertoriée. Vous pouvez certifier et enregistrer votre entreprise dès maintenant.
                </p>
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20enregistrer%20mon%20entreprise%20sur%20l'annuaire."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary fw-bold px-4 py-2"
                >
                  Enregistrer cette entreprise avec son ICE
                </a>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

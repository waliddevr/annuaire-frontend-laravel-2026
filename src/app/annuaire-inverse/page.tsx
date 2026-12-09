// src/app/annuaire-inverse/page.tsx
// Annuaire Inversé – Recherche de professionnel par numéro de téléphone marocain

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { ListingCard } from '@/components/listings/ListingCard';

interface Props {
  searchParams: Promise<{ tel?: string }>;
}

export const metadata: Metadata = {
  title: {
    absolute: 'Annuaire Inversé Maroc & Casablanca — Qui vous appelle ?',
  },
  description:
    'Identifiez gratuitement un numéro de téléphone fixe ou mobile à Casablanca et au Quartier des Hôpitaux grâce à notre annuaire inversé professionnel.',
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/annuaire-inverse',
  },
};

export default async function AnnuaireInversePage({ searchParams }: Props) {
  const { tel } = await searchParams;
  const rawTel = (tel || '').trim();

  // Nettoyage du numéro : retirer espaces, tirets, points
  const cleanTel = rawTel.replace(/[\s\.\-\/\(\)]/g, '');
  
  // Variantes possibles de recherche
  let listings: any[] = [];

  if (cleanTel.length >= 4) {
    // Créer des variantes avec espaces (ex: 05 22 48 49 49 ou 0522 48 49 49)
    const spacedTel2 = cleanTel.replace(/(\d{2})(?=\d)/g, '$1 ');
    const spacedTel4 = cleanTel.replace(/(\d{4})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');

    listings = await prisma.listing.findMany({
      where: {
        statut: 'PUBLIE',
        OR: [
          { telephone: { contains: cleanTel } },
          { telephone: { contains: rawTel } },
          { telephone: { contains: spacedTel2 } },
          { telephone: { contains: spacedTel4 } },
          { whatsapp: { contains: cleanTel } },
          { whatsapp: { contains: spacedTel2 } },
        ],
      },
      include: {
        categorie: true,
        photos: { where: { estCover: true }, take: 1 },
        reviews: { where: { statut: 'APPROUVE' }, select: { note: true } },
      },
      take: 10,
    });
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark text-uppercase fw-bold px-3 py-1 mb-2">
            Service Annuaire Inversé Maroc
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">À qui appartient ce numéro de téléphone ?</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Identifiez instantanément l&apos;entreprise, le médecin, la clinique ou le professionnel associé à un numéro fixe ou mobile marocain.
          </p>
        </div>

        {/* CADRE DE RECHERCHE */}
        <div className="card border-0 shadow-sm p-4 rounded-3 max-w-2xl mx-auto mb-5 bg-white">
          <form method="get" action="/annuaire-inverse">
            <label className="form-label fw-bold text-dark small text-uppercase">
              Numéro de téléphone à rechercher (Fixe ou Mobile)
            </label>
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-white">📞</span>
              <input
                type="text"
                name="tel"
                defaultValue={rawTel}
                placeholder="Ex: 0522 48 49 49 ou 0661 12 34 56"
                className="form-control"
                required
              />
              <button type="submit" className="btn btn-primary fw-bold px-4">
                Identifier
              </button>
            </div>
            <span className="form-text small text-muted mt-2 d-block">
              Format supporté : 05XXXXXXXX, 06XXXXXXXX, 07XXXXXXXX ou international +212.
            </span>
          </form>
        </div>

        {/* RÉSULTATS */}
        {rawTel && (
          <div className="mb-5">
            <h2 className="fw-bold fs-4 mb-3">
              Résultats pour le numéro <span className="text-primary font-monospace">{rawTel}</span>
            </h2>

            {listings.length > 0 ? (
              <div className="row g-4">
                {listings.map((item) => (
                  <div key={item.id} className="col-lg-6">
                    <div className="card h-100 border shadow-sm p-4 rounded-3">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <span className="badge bg-primary-subtle text-primary fw-bold">{item.categorie.nom}</span>
                        {item.verified && (
                          <span className="badge bg-success-subtle text-success border">✓ Vérifié ICE</span>
                        )}
                      </div>
                      <h3 className="fw-bold fs-5 mb-2">
                        <Link href={`/fiche/${item.slug}`} className="text-dark text-decoration-none hover-primary">
                          {item.nom}
                        </Link>
                      </h3>
                      <p className="text-secondary small mb-3">📍 {item.adresse}, {item.ville || 'Casablanca'}</p>
                      <div className="p-3 bg-light rounded border d-flex align-items-center justify-content-between mb-3">
                        <span className="fw-bold text-dark font-monospace fs-6">
                          📞 {item.telephone}
                        </span>
                        <a href={`tel:${item.telephone}`} className="btn btn-sm btn-success fw-bold">
                          Appeler
                        </a>
                      </div>
                      <div className="d-flex gap-2">
                        <Link href={`/fiche/${item.slug}`} className="btn btn-outline-primary btn-sm flex-grow-1">
                          Consulter la fiche complète →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-5 rounded-3 border text-center shadow-sm">
                <div className="fs-1 mb-3">📵</div>
                <h4 className="fw-bold">Aucun professionnel trouvé pour ce numéro</h4>
                <p className="text-secondary max-w-md mx-auto mb-4">
                  Ce numéro n&apos;est pas encore rattaché à une fiche publique. Si ce numéro vous appartient, vous pouvez inscrire votre établissement.
                </p>
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20inscrire%20une%20entreprise%20sur%20l'annuaire."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-warning fw-bold text-dark px-4 py-2"
                >
                  Inscrire cette entreprise
                </a>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

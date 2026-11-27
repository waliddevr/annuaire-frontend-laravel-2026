// src/app/pharmacies-de-garde/page.tsx
// Répertoire officiel des Pharmacies de Garde – Quartier des Hôpitaux, Casablanca

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { SITE, SHOW_DEMO_DATA } from '@/config/site';
import { Pill, Phone, MapPin, Clock, ShieldAlert, ArrowRight } from 'lucide-react';

export const revalidate = 900;

export const metadata: Metadata = {
  title: `Pharmacies de Garde – Quartier des Hôpitaux, Casablanca | ${SITE.name}`,
  description:
    'Consultez la liste des pharmacies de garde ouvertes de nuit, les dimanches et jours fériés au Quartier des Hôpitaux, Casablanca. Coordonnées vérifiées.',
};

export default async function PharmaciesDeGardeIndexPage() {
  // Filtrage des gardes : Quartier des Hôpitaux uniquement
  const whereGardes: any = {
    actif: true,
    pharmacie: {
      ville: 'Casablanca',
      quartier: 'Quartier des Hôpitaux',
      ...(SHOW_DEMO_DATA ? {} : { isDemo: false }),
    },
  };

  const gardes = await prisma.pharmacieDeGarde.findMany({
    where: whereGardes,
    include: {
      pharmacie: {
        include: {
          categorie: true,
        },
      },
    },
    orderBy: { dateDebut: 'asc' },
  });

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="qh-container">
        
        {/* EN-TÊTE D'URGENCE LOCALE */}
        <div className="text-center mb-5">
          <span
            className="badge fw-bold px-3 py-2 mb-2 d-inline-flex align-items-center gap-1 text-white shadow-sm"
            style={{ backgroundColor: 'var(--qh-red)', fontSize: '0.82rem' }}
          >
            <ShieldAlert size={14} />
            <span>Service de Garde 24/7 – Quartier des Hôpitaux</span>
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Pharmacies de Garde au Quartier des Hôpitaux, Casablanca</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Trouvez les officines de garde ouvertes la nuit, le dimanche et les jours fériés au Quartier des Hôpitaux. Vérifiez toujours par téléphone avant de vous déplacer.
          </p>
        </div>

        {/* BANDEAU RAPPEL PÉRIMÈTRE */}
        <div className="bg-white p-3 rounded-3 shadow-sm border mb-4 d-flex align-items-center justify-content-between" style={{ borderColor: 'var(--qh-border)' }}>
          <div className="d-flex align-items-center gap-2">
            <MapPin size={18} style={{ color: 'var(--qh-blue)' }} />
            <span className="fw-semibold text-dark small">
              Périmètre d&apos;intervention : <span className="text-primary">Quartier des Hôpitaux (Casablanca)</span>
            </span>
          </div>
          <span className="badge text-white fw-bold" style={{ backgroundColor: 'var(--qh-green)' }}>
            Garde active
          </span>
        </div>

        {/* LISTE DES PHARMACIES DE GARDE */}
        {gardes.length > 0 ? (
          <div className="row g-4 mb-5">
            {gardes.map((g) => (
              <div key={g.id} className="col-lg-6">
                <div
                  className="card h-100 border shadow-sm p-4 rounded-3 bg-white"
                  style={{
                    borderColor: 'var(--qh-border)',
                    borderLeft: '5px solid var(--qh-green)',
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span
                      className="badge fw-bold d-inline-flex align-items-center gap-1"
                      style={{ backgroundColor: 'var(--qh-blue-light)', color: 'var(--qh-blue)' }}
                    >
                      <Clock size={12} />
                      <span>{g.type === 'NUIT' ? 'Garde de Nuit' : 'Garde de Jour & Dimanche'}</span>
                    </span>
                    <span
                      className="badge text-white fw-bold d-inline-flex align-items-center gap-1"
                      style={{ backgroundColor: 'var(--qh-green)' }}
                    >
                      <Pill size={12} />
                      <span>Ouverte</span>
                    </span>
                  </div>

                  <h3 className="fw-bold fs-5 text-dark mb-1">
                    <Link href={`/fiche/${g.pharmacie.slug}`} className="text-dark text-decoration-none hover-primary">
                      {g.pharmacie.nom}
                    </Link>
                  </h3>
                  <p className="text-secondary small mb-3 d-flex align-items-center gap-1">
                    <MapPin size={14} className="flex-shrink-0 text-secondary" />
                    <span>{g.pharmacie.adresse}, Quartier des Hôpitaux, Casablanca</span>
                  </p>

                  <div className="p-3 bg-light rounded border d-flex flex-wrap justify-content-between align-items-center gap-2 mt-auto">
                    <span className="fw-bold font-monospace fs-6 text-dark d-inline-flex align-items-center gap-1">
                      <Phone size={14} className="text-secondary" />
                      <span>{g.pharmacie.telephone || '05 22 XX XX XX'}</span>
                    </span>
                    <div className="d-flex gap-2">
                      {g.pharmacie.telephone && (
                        <a
                          href={`tel:${g.pharmacie.telephone}`}
                          className="btn btn-sm fw-bold text-white"
                          style={{ backgroundColor: 'var(--qh-green)', borderRadius: 'var(--qh-radius)' }}
                        >
                          Appeler
                        </a>
                      )}
                      <Link
                        href={`/fiche/${g.pharmacie.slug}`}
                        className="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-1"
                        style={{ borderRadius: 'var(--qh-radius)' }}
                      >
                        <span>Fiche</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-5 rounded-3 border text-center shadow-sm mb-5" style={{ borderColor: 'var(--qh-border)' }}>
            <div className="mb-3" style={{ color: 'var(--qh-green)' }}>
              <Pill size={48} className="mx-auto" />
            </div>
            <h4 className="fw-bold text-dark">Aucune garde de nuit déclarée pour aujourd&apos;hui</h4>
            <p className="text-secondary max-w-md mx-auto mb-4">
              Pour une urgence médicale immédiate au Quartier des Hôpitaux, contactez les services d&apos;urgence hospitalière du CHU Ibn Rochd ou composez le 15 / 141.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <a href="tel:15" className="btn btn-danger fw-bold px-4 py-2">
                Protection Civile (15)
              </a>
              <Link href="/annuaire/pharmacies" className="btn btn-outline-secondary fw-semibold px-4 py-2">
                Toutes les pharmacies
              </Link>
            </div>
          </div>
        )}

        {/* AVERTISSEMENT MÉDICAL LÉGAL */}
        <div className="p-4 bg-white rounded-3 border shadow-sm" style={{ borderColor: 'var(--qh-border)' }}>
          <h4 className="fw-bold fs-6 text-dark mb-2">Informations importantes sur les gardes</h4>
          <p className="text-secondary small mb-2" style={{ lineHeight: '1.6' }}>
            Les rotations de gardes pharmaceutiques au Quartier des Hôpitaux sont établies selon les tableaux de service officiels de l&apos;Ordre des Pharmaciens de Casablanca.
          </p>
          <p className="text-secondary small mb-0 fw-semibold" style={{ color: 'var(--qh-red)' }}>
            ⚠️ Recommandation : Les plannings pouvant exceptionnellement faire l&apos;objet de remplacements, il est impératif de contacter l&apos;officine par téléphone avant tout déplacement nocturne.
          </p>
        </div>

      </div>
    </div>
  );
}

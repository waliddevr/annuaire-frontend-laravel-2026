// src/app/a-propos/page.tsx
// À propos 100% Yelp pour le Quartier des Hôpitaux

import type { Metadata } from 'next';
import Link from 'next/link';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'À propos de l’Annuaire – Quartier des Hôpitaux Casablanca',
  description: 'Présentation de l’annuaire citoyen et local du Quartier des Hôpitaux à Casablanca.',
};

export default function AProposPage() {
  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item active" aria-current="page">À propos</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                À propos de l&apos;Annuaire du Quartier des Hôpitaux
              </h1>
              <p className="text-muted small mb-0">
                La plateforme locale de référence pour les résidents, patients et professionnels de Casablanca
              </p>
            </div>
            <Link href="/contact" className="btn btn-yelp btn-sm fw-bold">
              ✉️ Nous contacter
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-5 align-items-start">
          <div className="col-lg-7">
            <h3 className="fw-bold mb-3">Le carrefour médical et urbain historique de Casablanca</h3>
            <p className="lead text-secondary" style={{ lineHeight: '1.7' }}>
              Le <strong>Quartier des Hôpitaux</strong> constitue le cœur historique et d&apos;excellence du système de santé au Maroc. Il regroupe le Centre Hospitalier Universitaire Ibn Rochd, l&apos;Hôpital 20 Août 1953, l&apos;Hôpital d&apos;Enfants Abderrahim Harouchi, les facultés de médecine et de chirurgie dentaire, ainsi qu&apos;une concentration inégalée de cliniques privées, cabinets de consultation et laboratoires.
            </p>
            <p className="text-secondary" style={{ lineHeight: '1.7' }}>
              Notre objectif est d&apos;offrir aux citoyens, familles et visiteurs une cartographie fiable, des coordonnées directes sans intermédiaire, et un espace d&apos;évaluation basé sur des avis vérifiés :
            </p>
            <ul className="list-unstyled d-flex flex-column gap-2 text-secondary">
              <li className="d-flex align-items-center gap-2">
                <span className="text-success fs-5">✓</span>
                <span>Répertoire exhaustif des médecins par spécialité et des cliniques.</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success fs-5">✓</span>
                <span>Suivi rigoureux des pharmacies de garde de nuit, dimanches et jours fériés.</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success fs-5">✓</span>
                <span>Commerces de proximité, services juridiques, banques, restaurants et vie pratique.</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success fs-5">✓</span>
                <span>Respect strict de la vie privée conforme à la loi marocaine 09-08 (CNDP).</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-5">
            <div className="card border p-4 rounded-3 shadow-sm bg-white mb-4">
              <h5 className="fw-bold mb-3 text-danger">⚠️ Avertissement Légal & Médical</h5>
              <p className="text-muted small mb-3" style={{ lineHeight: '1.6' }}>
                Cet annuaire est un service d&apos;information et de mise en relation de proximité. Il ne constitue en aucun cas un service médical d&apos;urgence, ne délivre aucun diagnostic ou ordonnance, et ne certifie pas les compétences cliniques des praticiens.
              </p>
              <p className="text-muted small mb-4">
                Pour toute urgence vitale, contactez immédiatement la <strong>Protection Civile (15)</strong> ou le <strong>SAMU (141)</strong>.
              </p>
              <Link href="/sante/pharmacies-de-garde" className="btn btn-yelp w-100 py-2 fw-bold">
                🚨 Pharmacies de garde en temps réel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

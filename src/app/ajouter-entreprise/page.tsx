// src/app/ajouter-entreprise/page.tsx
// Page d'information : Ajout d'établissement gratuit sur demande (administrateur unique)

import type { Metadata } from 'next';
import Link from 'next/link';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Ajouter mon Établissement — Fiche Gratuite sur Demande | Quartier des Hôpitaux',
  description:
    'Référencez gratuitement votre cabinet, clinique ou commerce sur l\'annuaire du Quartier des Hôpitaux Casablanca. Ajout 100% gratuit sur simple demande.',
};

export default function AjouterEntreprisePage() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl" style={{ maxWidth: '960px' }}>
        
        {/* FIL D'ARIANE */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb small mb-0">
            <li className="breadcrumb-item">
              <Link href="/" className="text-decoration-none text-muted">
                Accueil
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link href="/offres-professionnels" className="text-decoration-none text-muted">
                Offres Professionnels
              </Link>
            </li>
            <li className="breadcrumb-item active text-dark fw-semibold" aria-current="page">
              Ajouter mon établissement
            </li>
          </ol>
        </nav>

        {/* CARTE PRINCIPALE */}
        <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4">
          
          <div className="text-center mb-4">
            <div className="d-inline-flex align-items-center gap-2 mb-2">
              <span className="badge bg-success-subtle text-success fw-bold px-3 py-1">
                100% GRATUIT À VIE
              </span>
              <span className="badge bg-warning text-dark fw-bold px-3 py-1">
                AJOUT SUR DEMANDE
              </span>
            </div>
            <h1 className="fw-bold fs-2 text-dark mb-2">
              Référencer votre établissement sur l&apos;annuaire
            </h1>
            <p className="text-secondary fs-6 max-w-2xl mx-auto" style={{ maxWidth: '640px' }}>
              L&apos;annuaire du <strong>Quartier des Hôpitaux</strong> est géré manuellement pour garantir 
              l&apos;exactitude des coordonnées. Aucun formulaire complexe ni mot de passe : l&apos;ajout de votre 
              fiche est <strong>gratuit et réalisé sur simple demande</strong>.
            </p>
          </div>

          {/* 3 ÉTAPES SIMPLES */}
          <div className="row g-3 mb-5 mt-2">
            <div className="col-md-4">
              <div className="p-3 rounded-3 h-100 border border-light-subtle bg-light">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-dark text-white rounded-circle" style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
                  <h4 className="fw-bold fs-6 mb-0 text-dark">Vos informations</h4>
                </div>
                <p className="small text-muted mb-0">
                  Transmettez le nom, l&apos;activité, l&apos;adresse dans le quartier, le téléphone direct et vos horaires.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 rounded-3 h-100 border border-light-subtle bg-light">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-dark text-white rounded-circle" style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
                  <h4 className="fw-bold fs-6 mb-0 text-dark">Validation locale</h4>
                </div>
                <p className="small text-muted mb-0">
                  Notre administrateur vérifie l&apos;adresse dans le périmètre du Quartier des Hôpitaux (Casablanca).
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 rounded-3 h-100 border border-light-subtle bg-light">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-success text-white rounded-circle" style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</span>
                  <h4 className="fw-bold fs-6 mb-0 text-dark">Mise en ligne 24h</h4>
                </div>
                <p className="small text-muted mb-0">
                  Votre fiche est publiée gratuitement et indexée sur l&apos;annuaire avec votre géolocalisation.
                </p>
              </div>
            </div>
          </div>

          {/* CE QUI EST INCLUS DANS LA FICHE GRATUITE */}
          <div className="p-4 rounded-3 border border-2 border-warning-subtle bg-warning-subtle bg-opacity-25 mb-4">
            <h3 className="fw-bold fs-5 text-dark mb-3">
              Ce que comprend la fiche gratuite (Pack Référencement) :
            </h3>
            <div className="row g-2">
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-2 small text-dark">
                  <span className="text-success fw-bold">✓</span> Nom de l&apos;établissement & spécialité
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-2 small text-dark">
                  <span className="text-success fw-bold">✓</span> Adresse dans le Quartier des Hôpitaux
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-2 small text-dark">
                  <span className="text-success fw-bold">✓</span> Numéro de téléphone direct
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-2 small text-dark">
                  <span className="text-success fw-bold">✓</span> Horaires d&apos;ouverture hebdomadaires
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-2 small text-dark">
                  <span className="text-success fw-bold">✓</span> Repère sur la carte interactive Leaflet
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center gap-2 small text-dark">
                  <span className="text-success fw-bold">✓</span> 0 DH / an — 100% Gratuit à vie
                </div>
              </div>
            </div>
          </div>

          {/* CALL TO ACTION WHATSAPP */}
          <div className="text-center py-3">
            <a
              href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20demander%20l'ajout%20gratuit%20de%20mon%20%C3%A9tablissement%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-lg px-4 py-3 fw-bold shadow-sm d-inline-flex align-items-center gap-2"
              style={{ background: '#25d366', borderColor: '#25d366' }}
            >
              <svg width="24" height="24" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                <path d="M16.004 0C7.175 0 .002 7.173.002 16.002c0 2.822.736 5.573 2.137 7.998L.009 32l8.188-2.147A15.95 15.95 0 0 0 16.004 32C24.833 32 32 24.827 32 15.998 32 7.173 24.833 0 16.004 0zm0 29.39a13.37 13.37 0 0 1-7.237-2.108l-.52-.308-5.384 1.414 1.44-5.263-.338-.537A13.33 13.33 0 0 1 2.613 16C2.613 8.608 8.612 2.61 16.004 2.61c7.388 0 13.39 6 13.39 13.39 0 7.396-6.002 13.39-13.39 13.39zm7.35-10.023c-.403-.201-2.384-1.176-2.753-1.31-.37-.134-.639-.201-.908.201-.268.403-1.04 1.31-1.276 1.578-.235.268-.47.302-.873.1-.403-.2-1.702-.627-3.242-2-.199-.177-1.672-1.567-1.86-2.168-.187-.404-.02-.622.142-.823.145-.18.322-.469.483-.704.161-.235.215-.403.322-.671.108-.268.054-.503-.027-.704-.08-.201-.908-2.188-1.244-2.995-.327-.786-.66-.68-.908-.692-.235-.012-.503-.014-.772-.014-.268 0-.704.1-1.073.503-.37.402-1.412 1.38-1.412 3.366 0 1.986 1.446 3.904 1.648 4.172.201.268 2.845 4.342 6.893 6.088.963.416 1.714.664 2.3.85.966.308 1.846.264 2.54.16.775-.115 2.384-.975 2.72-1.916.335-.94.335-1.746.235-1.916-.1-.168-.37-.268-.773-.469z" />
              </svg>
              <span>Demander l&apos;ajout gratuit sur WhatsApp</span>
            </a>
            <p className="small text-muted mt-2 mb-0">
              Ou par téléphone direct : <strong>+212 661 93 45 24</strong> (Admin Quartier des Hôpitaux)
            </p>
          </div>

        </div>

        {/* LIEN VERS OFFRES DE VISIBILITÉ PRO */}
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white text-center">
          <h3 className="fw-bold fs-5 text-dark mb-1">
            Besoin d&apos;une visibilité prioritaire ?
          </h3>
          <p className="text-muted small mb-3">
            Découvrez nos formules Pack Visibilité Pro et Pack Leader pour figurer en tête des recherches et valoriser vos services.
          </p>
          <div>
            <Link href="/offres-professionnels" className="btn btn-outline-warning text-dark fw-bold px-4 py-2">
              Consulter nos offres de visibilité professionnelle →
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

/*
// =========================================================================
// CODE DU FORMULAIRE INITIAL COMPLET (DÉSACTIVÉ)
// Pour réactiver ultérieurement le formulaire public en self-service :
// Restaurer ImageUploader, validation Zod et soumission API POST /api/listings
// =========================================================================
*/

// src/app/offres-professionnels/page.tsx
// Grille tarifaire et formules de visibilité pour les professionnels au Maroc – Style Telecontact

import type { Metadata } from 'next';
import Link from 'next/link';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Offres & Visibilité Professionnelle – Telecontact Style',
  description:
    'Découvrez nos solutions de référencement, acquisition de devis et visibilité digitale pour booster votre chiffre d\'affaires au Maroc.',
};

export default function OffresProfessionnelsPage() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark text-uppercase fw-bold px-3 py-1 mb-2">
            Solutions pour Entreprises Marocaines
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">Boostez votre visibilité sur le 1er annuaire du Maroc</h1>
          <p className="text-secondary fs-6 max-w-2xl mx-auto">
            Touchez chaque jour des milliers de donneurs d&apos;ordres et de particuliers recherchant des prestataires de confiance qualifiés.
          </p>
        </div>

        {/* 3 FORMULES TARIFAIRES */}
        <div className="row g-4 mb-5 align-items-stretch" id="tarifs">
          
          {/* OFFRE 1 : GRATUITE (SUR DEMANDE) */}
          <div className="col-lg-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white d-flex flex-column">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="badge bg-secondary-subtle text-secondary fw-bold">
                  PRÉSENCE ESSENTIELLE
                </span>
                <span className="badge bg-warning text-dark fw-bold px-2 py-1" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
                  SUR DEMANDE
                </span>
              </div>
              <h3 className="fw-bold fs-4 text-dark mb-1">Pack Référencement</h3>
              <p className="text-muted small mb-4">Pour référencer gratuitement votre établissement sur l&apos;annuaire du quartier.</p>

              <div className="mb-4">
                <span className="display-5 fw-bold text-dark">0</span>
                <span className="fs-5 text-muted fw-semibold"> DH / an</span>
                <small className="d-block text-success fw-bold">100% Gratuit — Ajout sur demande</small>
              </div>

              <ul className="list-unstyled small d-flex flex-column gap-3 mb-5">
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success">✓</span> Fiche entreprise avec nom, adresse et téléphone
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success">✓</span> Indexation par quartier et par activité
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success">✓</span> Horaires d&apos;ouverture hebdomadaires
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success">✓</span> <strong>Ajout sur demande par l&apos;administrateur</strong>
                </li>
                <li className="d-flex align-items-center gap-2 text-muted">
                  <span>✕</span> Pas de certification ICE & RC prioritaire
                </li>
                <li className="d-flex align-items-center gap-2 text-muted">
                  <span>✕</span> Pas d&apos;accès direct aux devis qualifiés
                </li>
              </ul>

              <div className="mt-auto d-flex flex-column gap-2">
                <Link
                  href="/ajouter-entreprise"
                  className="btn btn-outline-dark w-100 fw-bold py-2"
                >
                  Ajouter ma fiche (Sur demande)
                </Link>
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20demander%20l'ajout%20gratuit%20de%20mon%20%C3%A9tablissement%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-success w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-1"
                >
                  <span>💬 Demander sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* OFFRE 2 : VISIBILITÉ PRO (POPULAIRE) */}
          <div className="col-lg-4" id="visibilite">
            <div className="card h-100 border-primary border-2 shadow rounded-4 p-4 p-md-5 bg-white d-flex flex-column position-relative">
              <span className="badge bg-warning text-dark fw-bold position-absolute top-0 end-0 m-3 px-3 py-1">
                LE PLUS POPULAIRE
              </span>
              <span className="badge bg-primary fw-bold align-self-start mb-3">
                CERTIFIÉ ICE
              </span>
              <h3 className="fw-bold fs-4 text-dark mb-1">Pack Visibilité Pro</h3>
              <p className="text-muted small mb-4">Pour générer des contacts et renforcer votre crédibilité.</p>

              <div className="mb-4">
                <span className="display-5 fw-bold text-primary">1 900</span>
                <span className="fs-5 text-muted fw-semibold"> DH / an</span>
                <small className="d-block text-muted">Facturation annuelle HT</small>
              </div>

              <ul className="list-unstyled small d-flex flex-column gap-3 mb-5">
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> <strong>Badge officiel « Vérifié ICE & RC »</strong>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> <strong>Bouton WhatsApp direct</strong> sur votre fiche
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> <strong>Réception des demandes de devis</strong> de votre ville
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> Mosaïque photos et lien vers votre site web
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> Statistiques complètes de consultation et clics
                </li>
              </ul>

              <div className="mt-auto">
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20souscrire%20au%20Pack%20Pro%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-warning w-100 fw-bold text-dark py-2 shadow-sm"
                >
                  Souscrire via WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* OFFRE 3 : LEADER MAROC */}
          <div className="col-lg-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white d-flex flex-column">
              <span className="badge bg-dark text-white fw-bold align-self-start mb-3">
                PREMIUM 360°
              </span>
              <h3 className="fw-bold fs-4 text-dark mb-1">Pack Leader National</h3>
              <p className="text-muted small mb-4">Pour dominer votre secteur d&apos;activité dans tout le Royaume.</p>

              <div className="mb-4">
                <span className="display-5 fw-bold text-dark">4 500</span>
                <span className="fs-5 text-muted fw-semibold"> DH / an</span>
                <small className="d-block text-muted">Facturation annuelle HT</small>
              </div>

              <ul className="list-unstyled small d-flex flex-column gap-3 mb-5">
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> <strong>Tout le Pack Pro inclus</strong>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> <strong>Positionnement en tête de liste</strong> sur votre métier
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> Multi-villes & présence régionale étendue
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> Déclaration jusqu&apos;à 10 marques distribuées
                </li>
                <li className="d-flex align-items-center gap-2">
                  <span className="text-success fw-bold">✓</span> Conseiller dédié et optimisation SEO Google
                </li>
              </ul>

              <div className="mt-auto">
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20des%20informations%20sur%20le%20Pack%20Leader%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark w-100 fw-bold py-2"
                >
                  Contacter un conseiller sur WhatsApp
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

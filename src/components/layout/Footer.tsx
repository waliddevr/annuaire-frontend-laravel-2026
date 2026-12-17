'use client';
// src/components/layout/Footer.tsx
// Footer officiel (2 Niveaux) adapté au Quartier des Hôpitaux
// 4 colonnes strictes : Services & Recherches / Quartier des Hôpitaux / Activités clés / Informations & Légal
// Avertissement médical (15 et 141) & Mention CNDP / Loi 09-08 depuis config

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { CNDP } from '@/config/site';

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  // Accordéons sur mobile pour les 4 colonnes
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({
    services: false,
    quartier: false,
    activites: false,
    legal: false,
  });

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <footer className="yp-footer" aria-label="Pied de page officiel">
      
      {/* ── PARTIE SUPÉRIEURE (FOND GRIS CLAIR #f4f6f8, 4 COLONNES DESKTOP) ── */}
      <div className="yp-footer-top">
        <div className="yp-footer-container">
          
          {/* Logo officiel & baseline */}
          <div className="mb-4 pb-3 border-bottom d-flex align-items-center justify-content-between flex-wrap gap-3">
            <Link href="/" aria-label="Accueil Quartier des Hôpitaux" className="d-inline-flex align-items-center">
              <Image
                src="/img/logo-quartier-des-hopitaux.svg"
                alt="Quartier des Hôpitaux – Annuaire"
                title="Quartier des Hôpitaux – Annuaire"
                width={185}
                height={36}
                loading="lazy"
                style={{ height: '36px', width: 'auto', maxWidth: '185px', objectFit: 'contain' }}
              />
            </Link>
            <p className="text-muted small mb-0">
              L&apos;annuaire de référence des professionnels et établissements du Quartier des Hôpitaux, Casablanca.
            </p>
          </div>

          {/* Version Desktop (> 768px) - 4 colonnes */}
          <div className="d-none d-md-grid yp-footer-grid-4">
            
            {/* Colonne 1 : Services & Recherches */}
            <div>
              <h4 className="yp-footer-col-title">Services & Recherches</h4>
              <ul className="yp-footer-list">
                <li><Link href="/annuaire" className="yp-footer-link">Recherche de praticiens & soins</Link></li>
                <li><Link href="/pharmacies-de-garde" className="yp-footer-link fw-semibold">Pharmacies de garde (24h/24)</Link></li>
                <li><Link href="/sante/urgences" className="yp-footer-link text-danger fw-semibold">Urgences Médicales 24/7</Link></li>
                <li><Link href="/annuaire-inverse" className="yp-footer-link">Annuaire Inversé (Téléphone)</Link></li>
                <li><Link href="/recherche-ice" className="yp-footer-link">Recherche par numéro ICE</Link></li>
                <li><Link href="/quartier-des-hopitaux/hotels" className="yp-footer-link">Hébergement patients & familles</Link></li>
              </ul>
            </div>

            {/* Colonne 2 : Quartier des Hôpitaux */}
            <div>
              <h4 className="yp-footer-col-title">Quartier des Hôpitaux</h4>
              <ul className="yp-footer-list">
                <li><Link href="/quartier-des-hopitaux/sante-medical" className="yp-footer-link fw-semibold">Pôle Santé &amp; Médical</Link></li>
                <li><Link href="/quartier-des-hopitaux/avocats-juridique" className="yp-footer-link">Avocats &amp; Juridique</Link></li>
                <li><Link href="/quartier-des-hopitaux/entreprises-b2b" className="yp-footer-link">Entreprises &amp; B2B</Link></li>
                <li><Link href="/quartier-des-hopitaux/hebergement" className="yp-footer-link">Hébergement &amp; Hôtels</Link></li>
                <li><Link href="/quartier-des-hopitaux/restauration" className="yp-footer-link">Restaurants &amp; Cafés</Link></li>
                <li><Link href="/a-propos" className="yp-footer-link">À propos du pôle médical</Link></li>
              </ul>
            </div>

            {/* Colonne 3 : Activités clés */}
            <div>
              <h4 className="yp-footer-col-title">Activités clés</h4>
              <ul className="yp-footer-list">
                <li><Link href="/quartier-des-hopitaux/medecins" className="yp-footer-link">Médecins spécialistes</Link></li>
                <li><Link href="/quartier-des-hopitaux/dentistes" className="yp-footer-link">Chirurgie dentaire & Orthodontie</Link></li>
                <li><Link href="/quartier-des-hopitaux/opticiens" className="yp-footer-link">Opticiens & Audition</Link></li>
                <li><Link href="/quartier-des-hopitaux/restaurants" className="yp-footer-link">Restaurants & Cafés</Link></li>
                <li><Link href="/quartier-des-hopitaux/ambulances" className="yp-footer-link">Ambulances & Transport sanitaire</Link></li>
                <li><Link href="/annuaire" className="yp-footer-link fw-semibold">Tous les professionnels A-Z →</Link></li>
              </ul>
            </div>

            {/* Colonne 4 : Informations & Légal */}
            <div>
              <h4 className="yp-footer-col-title">Informations & Légal</h4>
              <ul className="yp-footer-list">
                <li>
                  <a
                    href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20r%C3%A9f%C3%A9rencer%20mon%20%C3%A9tablissement%20sur%20l'annuaire."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yp-footer-link fw-semibold"
                  >
                    Référencer mon établissement
                  </a>
                </li>
                <li><Link href="/offres-professionnels" className="yp-footer-link">Offres de visibilité locale</Link></li>
                <li><Link href="/blog" className="yp-footer-link fw-semibold">Blog &amp; Guides pratiques</Link></li>
                {/* DÉSACTIVÉ — pas d'ajout public de fiche
                <li><Link href="/ajouter-entreprise" className="yp-footer-link fw-semibold">Référencer mon établissement</Link></li>
                */}
                {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
                <li><Link href="/demande-de-devis" className="yp-footer-link">Demande de devis</Link></li>
                */}
                {/* DÉSACTIVÉ — pas de connexion/espace pro public
                <li><Link href="/tableau-de-bord" className="yp-footer-link">Espace client / Tableau de bord</Link></li>
                */}
                <li><Link href="/agenda" className="yp-footer-link">Agenda & Colloques médicaux</Link></li>
                <li><Link href="/actualites" className="yp-footer-link">Actualités du quartier</Link></li>
                <li><Link href="/quartier-des-hopitaux/appartements-a-louer" className="yp-footer-link">Appartements à louer aux Hôpitaux</Link></li>
                <li><Link href="/heure-maroc" className="yp-footer-link">🕐 Heure au Maroc</Link></li>
                <li><Link href="/meteo" className="yp-footer-link">🌤️ Météo Casablanca</Link></li>
                <li><Link href="/horaires-prieres" className="yp-footer-link">🕌 Horaires de prières</Link></li>
                <li><Link href="/bourse-de-casablanca" className="yp-footer-link">📈 Bourse de Casablanca</Link></li>
                <li><Link href="/contact" className="yp-footer-link">Contact & Assistance</Link></li>
                <li><Link href="/suppression-fiche" className="yp-footer-link">Signaler / Supprimer ma fiche</Link></li>
                <li>
                  <a
                    href="https://wa.me/212661934524?text=Bonjour,%20j%27ai%20une%20question%20concernant%20l%27annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yp-footer-link fw-semibold"
                    style={{ color: '#25D366' }}
                  >
                    💬 Contact WhatsApp direct
                  </a>
                </li>
              </ul>

              <div className="mt-4">
                <span className="small fw-bold text-dark d-block mb-2">Suivez le quartier :</span>
                <div className="yp-footer-socials">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="Facebook">
                    <FacebookIcon />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="X (Twitter)">
                    <TwitterIcon />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="Instagram">
                    <InstagramIcon />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="LinkedIn">
                    <LinkedinIcon />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="YouTube">
                    <YoutubeIcon />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Version Mobile (< 768px) - 4 Accordéons */}
          <div className="d-block d-md-none">
            
            {/* Accordéon 1 : Services & Recherches */}
            <div>
              <button
                type="button"
                className="yp-footer-accordion-btn"
                onClick={() => toggleAccordion('services')}
                aria-expanded={openAccordions.services}
              >
                <span>Services & Recherches</span>
                {openAccordions.services ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {openAccordions.services && (
                <div className="yp-footer-accordion-panel">
                  <ul className="yp-footer-list">
                    <li><Link href="/annuaire" className="yp-footer-link">Recherche de praticiens</Link></li>
                    <li><Link href="/pharmacies-de-garde" className="yp-footer-link fw-semibold">Pharmacies de garde (24h/24)</Link></li>
                    <li><Link href="/sante/urgences" className="yp-footer-link text-danger fw-semibold">Urgences Médicales 24/7</Link></li>
                    <li><Link href="/annuaire-inverse" className="yp-footer-link">Annuaire Inversé</Link></li>
                    <li><Link href="/recherche-ice" className="yp-footer-link">Recherche par ICE</Link></li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordéon 2 : Quartier des Hôpitaux */}
            <div>
              <button
                type="button"
                className="yp-footer-accordion-btn"
                onClick={() => toggleAccordion('quartier')}
                aria-expanded={openAccordions.quartier}
              >
                <span>Quartier des Hôpitaux</span>
                {openAccordions.quartier ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {openAccordions.quartier && (
                <div className="yp-footer-accordion-panel">
                  <ul className="yp-footer-list">
                    <li><Link href="/quartier-des-hopitaux/sante-medical" className="yp-footer-link fw-semibold">Pôle Santé &amp; Médical</Link></li>
                    <li><Link href="/quartier-des-hopitaux/avocats-juridique" className="yp-footer-link">Avocats &amp; Juridique</Link></li>
                    <li><Link href="/quartier-des-hopitaux/entreprises-b2b" className="yp-footer-link">Entreprises &amp; B2B</Link></li>
                    <li><Link href="/quartier-des-hopitaux/hebergement" className="yp-footer-link">Hébergement &amp; Hôtels</Link></li>
                    <li><Link href="/quartier-des-hopitaux/restauration" className="yp-footer-link">Restaurants &amp; Cafés</Link></li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordéon 3 : Activités clés */}
            <div>
              <button
                type="button"
                className="yp-footer-accordion-btn"
                onClick={() => toggleAccordion('activites')}
                aria-expanded={openAccordions.activites}
              >
                <span>Activités clés</span>
                {openAccordions.activites ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {openAccordions.activites && (
                <div className="yp-footer-accordion-panel">
                  <ul className="yp-footer-list">
                    <li><Link href="/quartier-des-hopitaux/medecins" className="yp-footer-link">Médecins spécialistes</Link></li>
                    <li><Link href="/quartier-des-hopitaux/dentistes" className="yp-footer-link">Dentistes & Orthodontie</Link></li>
                    <li><Link href="/quartier-des-hopitaux/opticiens" className="yp-footer-link">Opticiens</Link></li>
                    <li><Link href="/quartier-des-hopitaux/restaurants" className="yp-footer-link">Restaurants & Cafés</Link></li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordéon 4 : Informations & Légal */}
            <div>
              <button
                type="button"
                className="yp-footer-accordion-btn"
                onClick={() => toggleAccordion('legal')}
                aria-expanded={openAccordions.legal}
              >
                <span>Informations & Légal</span>
                {openAccordions.legal ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {openAccordions.legal && (
                <div className="yp-footer-accordion-panel">
                  <ul className="yp-footer-list">
                    <li>
                      <a
                        href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20r%C3%A9f%C3%A9rencer%20mon%20%C3%A9tablissement%20sur%20l'annuaire."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="yp-footer-link fw-semibold"
                      >
                        Référencer mon établissement
                      </a>
                    </li>
                    <li><Link href="/offres-professionnels" className="yp-footer-link">Offres de visibilité</Link></li>
                    <li><Link href="/blog" className="yp-footer-link fw-semibold">Blog &amp; Guides pratiques</Link></li>
                    {/* DÉSACTIVÉ — pas d'ajout public de fiche
                    <li><Link href="/ajouter-entreprise" className="yp-footer-link fw-semibold">Référencer mon activité</Link></li>
                    */}
                    {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
                    <li><Link href="/demande-de-devis" className="yp-footer-link">Demande de devis</Link></li>
                    */}
                    {/* DÉSACTIVÉ — pas de connexion/espace pro public
                    <li><Link href="/tableau-de-bord" className="yp-footer-link">Tableau de bord Pro</Link></li>
                    */}
                    <li><Link href="/contact" className="yp-footer-link">Contact & Support</Link></li>
                  </ul>
                  <div className="yp-footer-socials mt-3">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="Facebook">
                      <FacebookIcon />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="X (Twitter)">
                      <TwitterIcon />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="Instagram">
                      <InstagramIcon />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="yp-footer-social-link" aria-label="LinkedIn">
                      <LinkedinIcon />
                    </a>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* ── AVERTISSEMENT MÉDICAL ── */}
          <div className="yp-footer-medical-warning mt-4 p-3 rounded-2 border">
            <p className="mb-0 small text-dark">
              <strong>Avertissement médical :</strong> Les informations diffusées sur cet annuaire sont présentées à titre pratique et informatif au Quartier des Hôpitaux, Casablanca. Pour toute urgence vitale, contactez sans délai les services d&apos;urgence officiels : <strong>Protection Civile au 15</strong> ou <strong>SAMU au 141</strong>.
            </p>
          </div>

        </div>
      </div>

      {/* ── PARTIE INFÉRIEURE (BARRE NOIRE 60px #000000, MENTION CNDP LOI 09-08) ── */}
      <div className="yp-footer-bottom">
        <div className="yp-footer-bottom-inner">
          <div className="yp-footer-legal-links">
            <Link href="/mentions-legales" prefetch={false} className="yp-footer-legal-link">
              Mentions légales
            </Link>
            <Link href="/confidentialite" prefetch={false} className="yp-footer-legal-link">
              Politique de confidentialité
            </Link>
            <Link href="/conditions-utilisation" prefetch={false} className="yp-footer-legal-link">
              Conditions d&apos;utilisation
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('qh-reset-cookies'))}
              className="yp-footer-legal-link bg-transparent border-0 p-0"
              style={{ cursor: 'pointer' }}
            >
              Gérer les cookies
            </button>
            <Link href="/contact" prefetch={false} className="yp-footer-legal-link">
              Contact
            </Link>
          </div>

          <div className="yp-footer-legal-info text-md-end">
            <p className="yp-footer-copy mb-1">
              © {currentYear} Quartier des Hôpitaux – Annuaire. Tous droits réservés.
            </p>
            <p className="yp-footer-cndp small mb-0" style={{ color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.75rem' }}>
              Données personnelles : {CNDP.loi} — Déclaration CNDP n° {CNDP.declarationNumber}
            </p>
          </div>
        </div>
      </div>

    </footer>
  );
}

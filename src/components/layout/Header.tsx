'use client';
// src/components/layout/Header.tsx
// Header officiel – Quartier des Hôpitaux, Casablanca
// Source unique : docs/style-reference.md (.top-bar, fond #ffce00, hauteur 60px, logo 88x32)

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { URGENCE_NUMBERS } from '@/config/urgences';
import { HeaderCompactSearch } from '@/components/layout/HeaderCompactSearch';
import {
  PhoneCall,
  Menu,
  X,
  User,
} from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Détection du scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Fermer le menu lors de la navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Fermer au clic extérieur ou touche Échap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`yp-header-root ${isScrolled ? 'yp-scrolled' : ''}`}
      style={{ position: 'sticky', top: 0, zIndex: 5000, width: '100%' }}
    >
      {/* ── 1. BANDEAU OFFICIEL URGENCES (CONSERVÉ TEL QUEL) ── */}
      <div
        className="emergency-strip"
        style={{
          background: 'linear-gradient(90deg, #083567 0%, #0c4891 100%)',
          color: '#ffffff',
          fontSize: '0.82rem',
          padding: '4px 0',
          borderBottom: '1px solid rgba(0,0,0,0.1)',
        }}
        role="complementary"
        aria-label="Numéros d'urgence officiels"
      >
        <div className="top-bar-container d-flex justify-content-between align-items-center">
          
          {/* Desktop : Tous les numéros */}
          <div className="d-none d-md-flex align-items-center gap-3">
            <span className="d-inline-flex align-items-center gap-1 fw-bold text-white">
              <PhoneCall size={14} style={{ color: '#e73230' }} />
              <span>Urgences :</span>
            </span>
            {URGENCE_NUMBERS.map((u, i) => (
              <span key={u.number} className="d-inline-flex align-items-center gap-2">
                <a
                  href={u.href}
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.95 }}
                >
                  {u.label} : <strong style={{ color: '#ffce00' }}>{u.number}</strong>
                </a>
                {i < URGENCE_NUMBERS.length - 1 && (
                  <span style={{ opacity: 0.35 }}>|</span>
                )}
              </span>
            ))}
          </div>

          {/* Mobile (< 768px) : Défilement compact */}
          <div
            className="d-flex d-md-none align-items-center overflow-x-auto text-nowrap py-1 pe-2"
            style={{ maxWidth: '100%' }}
          >
            <span className="d-inline-flex align-items-center gap-1 fw-bold text-white me-2">
              <PhoneCall size={13} style={{ color: '#e73230' }} />
              <span>Urgences :</span>
            </span>
            <a href="tel:15" className="text-white text-decoration-none me-2">15</a>
            <span className="text-white-50 me-2">·</span>
            <a href="tel:19" className="text-white text-decoration-none me-2">19</a>
            <span className="text-white-50 me-2">·</span>
            <a href="tel:177" className="text-white text-decoration-none me-2">177</a>
            <span className="text-white-50 me-2">·</span>
            <a href="tel:141" className="text-white text-decoration-none">141</a>
          </div>

          {/* Côté droit : Pharmacies de garde avec pastille verte */}
          <div className="d-none d-sm-flex align-items-center">
            <Link
              href="/pharmacies-de-garde"
              className="text-white text-decoration-none d-inline-flex align-items-center gap-2"
              style={{ fontSize: '0.82rem', fontWeight: 600 }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#86bc2f',
                  boxShadow: '0 0 6px #86bc2f',
                }}
              ></span>
              <span>Pharmacies de garde</span>
            </Link>
          </div>

        </div>
      </div>

      {/* ── 2. HEADER TOP-BAR (60px, FOND #ffce00) ── */}
      <div className="top-bar" role="banner">
        <div className="top-bar-container">
          
          {/* Logo officiel Quartier des Hôpitaux à GAUCHE */}
          <Link
            href="/"
            className="yp-logo-link flex-shrink-0"
            aria-label="Accueil Quartier des Hôpitaux"
            prefetch={true}
          >
            <Image
              src="/img/logo-quartier-des-hopitaux.svg"
              alt="Quartier des Hôpitaux – Annuaire"
              title="Quartier des Hôpitaux – Annuaire"
              className="yp-logo-img"
              width={180}
              height={36}
              priority
            />
          </Link>

          {/* Champ de recherche compact Telecontact (centré) */}
          {(pathname !== '/' || isScrolled) && (
            <div className="mx-2 mx-lg-3 flex-grow-1 d-flex justify-content-center" style={{ maxWidth: '480px' }}>
              <HeaderCompactSearch />
            </div>
          )}

          {/* Navigation groupée à DROITE */}
          <div className="d-flex align-items-center gap-2 gap-xl-3 ms-auto">
            {/* Desktop Navigation (≥ 992px) */}
            <nav className="d-none d-lg-flex align-items-center gap-3 gap-xl-4" aria-label="Navigation principale">
              <Link href="/annuaire" className="yp-nav-link">
                Annuaire
              </Link>
              <span className="yp-nav-sep" aria-hidden="true">|</span>
              <Link href="/pharmacies-de-garde" className="yp-nav-link">
                Pharmacies de garde
              </Link>
              <span className="yp-nav-sep" aria-hidden="true">|</span>
              <Link href="/offres-professionnels" className="yp-nav-link">
                Offres de visibilité
              </Link>
              <span className="yp-nav-sep" aria-hidden="true">|</span>
              <Link href="/blog" className="yp-nav-link">
                Blog
              </Link>

              {/* DÉSACTIVÉ — pas d'ajout public de fiche
              <Link href="/ajouter-entreprise" className="yp-nav-link">
                Référencer mon activité
              </Link>
              */}

              {/* DÉSACTIVÉ — pas de connexion/espace pro public
              <Link href="/tableau-de-bord" className="yp-nav-link d-inline-flex align-items-center gap-1">
                <User size={15} />
                <span>Espace Pro</span>
              </Link>
              <Link href="/auth/connexion" className="yp-nav-link">
                Connexion
              </Link>
              */}

              {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
              <Link href="/demande-de-devis" className="yp-btn-devis ms-1">
                Demande de devis
              </Link>
              */}

              {/* DÉSACTIVÉ — Bouton WhatsApp retiré du header
              <a
                href="https://wa.me/212661934524?text=Bonjour,%20j'ai%20une%20question%20concernant%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm text-dark fw-bold px-3 py-1 d-inline-flex align-items-center gap-1 ms-1 shadow-sm"
                style={{ backgroundColor: '#25d366', color: '#fff', borderRadius: '6px' }}
              >
                <span>WhatsApp</span>
              </a>
              */}
            </nav>

            {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
            <div className="d-lg-none">
              <Link
                href="/demande-de-devis"
                className="yp-btn-devis"
                style={{ padding: '6px 12px', fontSize: '13px' }}
              >
                Devis
              </Link>
            </div>
            */}

            {/* Burger Menu Button (Noir, à DROITE après les liens/bouton) */}
            <button
              type="button"
              className="yp-burger-btn d-lg-none ms-1"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>
      </div>

      {/* ── 3. MENU LATÉRAL MOBILE (DRAWER) ── */}
      {mobileMenuOpen && (
        <div
          className="yp-drawer-overlay"
          onClick={() => setMobileMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          <div className="yp-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="yp-drawer-header">
              <Image
                src="/img/logo-quartier-des-hopitaux.svg"
                alt="Quartier des Hôpitaux – Annuaire"
                title="Quartier des Hôpitaux – Annuaire"
                className="yp-logo-img"
                width={160}
                height={32}
                loading="lazy"
              />
              <button
                type="button"
                className="yp-burger-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fermer le menu"
              >
                <X size={24} />
              </button>
            </div>
            <div className="yp-drawer-body">
              <Link href="/" className="yp-drawer-link" onClick={() => setMobileMenuOpen(false)}>
                Accueil
              </Link>
              <Link href="/annuaire" className="yp-drawer-link" onClick={() => setMobileMenuOpen(false)}>
                Annuaire des professionnels
              </Link>
              <Link href="/pharmacies-de-garde" className="yp-drawer-link" onClick={() => setMobileMenuOpen(false)}>
                Pharmacies de garde 24h
              </Link>
              <Link href="/offres-professionnels" className="yp-drawer-link" onClick={() => setMobileMenuOpen(false)}>
                Offres de visibilité
              </Link>
              <Link href="/blog" className="yp-drawer-link" onClick={() => setMobileMenuOpen(false)}>
                Blog &amp; Guides
              </Link>

              {/* DÉSACTIVÉ — pas d'ajout public de fiche
              <Link href="/ajouter-entreprise" className="yp-drawer-link">
                Référencer mon activité
              </Link>
              */}

              {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
              <Link href="/demande-de-devis" className="yp-drawer-link">
                Demande de devis
              </Link>
              */}

              {/* DÉSACTIVÉ — pas de connexion/espace pro public
              <Link href="/tableau-de-bord" className="yp-drawer-link">
                Espace Pro
              </Link>
              <Link href="/auth/connexion" className="yp-drawer-link">
                Connexion
              </Link>
              */}

              {/* DÉSACTIVÉ — Bouton WhatsApp retiré du drawer mobile
              <div className="pt-3">
                <a
                  href="https://wa.me/212661934524?text=Bonjour,%20j'ai%20une%20question%20concernant%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success w-100 justify-content-center py-2 fw-bold"
                  style={{ textAlign: 'center', backgroundColor: '#25d366', borderColor: '#25d366' }}
                >
                  Contactez-nous sur WhatsApp
                </a>
              </div>
              */}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

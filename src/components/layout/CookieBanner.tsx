'use client';
// src/components/layout/CookieBanner.tsx
// Bannière de consentement cookies (conformité loi 09-08 CNDP Maroc)

import { useState, useEffect } from 'react';
import Link from 'next/link';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookies-accepted');
    if (!accepted) setVisible(true);

    const handleReset = () => {
      localStorage.removeItem('cookies-accepted');
      setVisible(true);
    };
    window.addEventListener('qh-reset-cookies', handleReset);
    return () => window.removeEventListener('qh-reset-cookies', handleReset);
  }, []);

  function accept() {
    localStorage.setItem('cookies-accepted', 'true');
    setVisible(false);
  }

  function decline() {
    localStorage.setItem('cookies-accepted', 'false');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-label="Consentement cookies">
      <div className="cookie-banner-inner">
        <p className="cookie-banner-text">
          Ce site utilise des cookies techniques essentiels à son fonctionnement.
          Conformément à la <strong>loi marocaine 09-08 (CNDP)</strong>, nous vous informons
          de l&apos;utilisation de ces données.{' '}
          <Link href="/confidentialite" className="cookie-banner-link">
            En savoir plus
          </Link>
        </p>
        <div className="cookie-banner-actions">
          <button
            type="button"
            className="cookie-btn-decline"
            onClick={decline}
            aria-label="Refuser tous les cookies non essentiels"
          >
            Refuser tout
          </button>
          <button
            type="button"
            className="cookie-btn-accept"
            onClick={accept}
            aria-label="Accepter tous les cookies essentiels"
          >
            Accepter tout
          </button>
        </div>
      </div>
    </div>
  );
}

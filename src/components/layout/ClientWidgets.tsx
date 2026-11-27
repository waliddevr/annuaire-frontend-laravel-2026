'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

const WhatsAppFloat = dynamic(
  () => import('@/components/ui/WhatsAppFloat').then((m) => m.WhatsAppFloat),
  { ssr: false }
);

const CookieBanner = dynamic(
  () => import('@/components/layout/CookieBanner').then((m) => m.CookieBanner),
  { ssr: false }
);

export function ClientWidgets() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Remonter en haut de page"
          className="d-none d-md-flex align-items-center justify-content-center"
          style={{
            position: 'fixed',
            right: '25px',
            bottom: '92px',
            zIndex: 999,
            width: '44px',
            height: '44px',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            color: '#fff',
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <ChevronUp size={22} />
        </button>
      )}
      <CookieBanner />
      <WhatsAppFloat />
    </>
  );
}

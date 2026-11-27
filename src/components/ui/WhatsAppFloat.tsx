'use client';
// src/components/ui/WhatsAppFloat.tsx
// Bouton WhatsApp Flottant Global — Style Yellow Pages

import React from 'react';
import { usePathname } from 'next/navigation';

export function WhatsAppFloat() {
  const pathname = usePathname();
  const hasMobileStickyBar = pathname?.startsWith('/fiche/') || pathname?.startsWith('/entreprise/');

  return (
    <a
      href="https://wa.me/212661934524?text=Bonjour%2C%20je%20cherche%20un%20professionnel%20au%20Quartier%20des%20H%C3%B4pitaux."
      className={`whatsappFloat${hasMobileStickyBar ? ' d-none d-md-flex' : ''}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactez l'annuaire du Quartier des Hôpitaux sur WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        aria-hidden="true"
      >
        <path
          fill="#fff"
          d="M16.004 0C7.175 0 .002 7.173.002 16.002c0 2.822.736 5.573 2.137 7.998L.009 32l8.188-2.147A15.95 15.95 0 0 0 16.004 32C24.833 32 32 24.827 32 15.998 32 7.173 24.833 0 16.004 0zm0 29.39a13.37 13.37 0 0 1-7.237-2.108l-.52-.308-5.384 1.414 1.44-5.263-.338-.537A13.33 13.33 0 0 1 2.613 16C2.613 8.608 8.612 2.61 16.004 2.61c7.388 0 13.39 6 13.39 13.39 0 7.396-6.002 13.39-13.39 13.39zm7.35-10.023c-.403-.201-2.384-1.176-2.753-1.31-.37-.134-.639-.201-.908.201-.268.403-1.04 1.31-1.276 1.578-.235.268-.47.302-.873.1-.403-.2-1.702-.627-3.242-2-.199-.177-1.672-1.567-1.86-2.168-.187-.404-.02-.622.142-.823.145-.18.322-.469.483-.704.161-.235.215-.403.322-.671.108-.268.054-.503-.027-.704-.08-.201-.908-2.188-1.244-2.995-.327-.786-.66-.68-.908-.692-.235-.012-.503-.014-.772-.014-.268 0-.704.1-1.073.503-.37.402-1.412 1.38-1.412 3.366 0 1.986 1.446 3.904 1.648 4.172.201.268 2.845 4.342 6.893 6.088.963.416 1.714.664 2.3.85.966.308 1.846.264 2.54.16.775-.115 2.384-.975 2.72-1.916.335-.94.335-1.746.235-1.916-.1-.168-.37-.268-.773-.469z"
        />
      </svg>
    </a>
  );
}

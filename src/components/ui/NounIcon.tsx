'use client';
// src/components/ui/NounIcon.tsx
// Composant React réutilisable pour afficher n'importe quelle icône The Noun Project avec support complet des couleurs et de l'attribution

import React, { useState } from 'react';
import type { NounIconProps } from '@/types/nounProject';

export function NounIcon({
  iconId,
  name = 'Icon',
  thumbnailUrl,
  size = 24,
  color = '#0c4891',
  className = '',
  showAttribution = false,
  attribution,
  style = {},
  onClick,
}: NounIconProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  // Déduire l'URL de l'icône si seulement l'iconId est fourni
  const resolvedUrl =
    thumbnailUrl ||
    (iconId ? `https://static.thenounproject.com/png/${iconId}-200.png` : '/img/logo.png');

  const dimension = typeof size === 'number' ? `${size}px` : size;

  // Rendu vectoriel colorisable via masque CSS moderne
  const maskStyle: React.CSSProperties = {
    display: 'inline-block',
    width: dimension,
    height: dimension,
    backgroundColor: color === 'currentColor' ? 'currentColor' : color,
    maskImage: `url("${resolvedUrl}")`,
    WebkitMaskImage: `url("${resolvedUrl}")`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
    verticalAlign: 'middle',
    flexShrink: 0,
    transition: 'all 0.2s ease',
    ...style,
  };

  const attributionText = attribution || (name ? `${name} from Noun Project` : 'Noun Project Icon');

  return (
    <span
      className={`noun-icon-wrapper ${className}`}
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={onClick}
      role="img"
      aria-label={name}
      title={attributionText}
    >
      <span style={maskStyle} aria-hidden="true" />

      {/* TOOLTIP D'ATTRIBUTION RÉGLEMENTAIRE (SI ACTIVÉ OU SURVOL) */}
      {showAttribution && showTooltip && (
        <span
          className="noun-attribution-tooltip"
          style={{
            position: 'absolute',
            bottom: '120%',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#1e293b',
            color: '#ffffff',
            fontSize: '11px',
            padding: '4px 8px',
            borderRadius: '4px',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            zIndex: 1000,
            pointerEvents: 'none',
          }}
        >
          {attributionText}
        </span>
      )}
    </span>
  );
}

export default NounIcon;

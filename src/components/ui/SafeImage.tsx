'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { resolveMediaUrl } from '@/lib/listingMedia';

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PC9zdmc+';

interface SafeImageProps {
  src?: string | null;
  fallbackSrc?: string | null;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  title?: string;
}

export function SafeImage({
  src,
  fallbackSrc = null,
  alt,
  width = 800,
  height = 500,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  className,
  style,
  id,
  title,
}: SafeImageProps) {
  const resolvedPrimary = resolveMediaUrl(src);
  const resolvedFallback = resolveMediaUrl(fallbackSrc);
  const [currentSrc, setCurrentSrc] = useState<string | null>(resolvedPrimary || resolvedFallback);
  const [triedFallback, setTriedFallback] = useState(false);

  useEffect(() => {
    setCurrentSrc(resolvedPrimary || resolvedFallback);
    setTriedFallback(false);
  }, [resolvedPrimary, resolvedFallback]);

  if (!currentSrc) {
    return null;
  }

  const isSvgOrData =
    currentSrc.endsWith('.svg') || currentSrc.startsWith('data:');

  return (
    <Image
      id={id}
      title={title}
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      placeholder={isSvgOrData ? undefined : 'blur'}
      blurDataURL={isSvgOrData ? undefined : BLUR_DATA_URL}
      unoptimized={currentSrc.startsWith('data:')}
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      onError={() => {
        if (!triedFallback && resolvedFallback && currentSrc !== resolvedFallback) {
          setTriedFallback(true);
          setCurrentSrc(resolvedFallback);
        } else {
          setCurrentSrc(null);
        }
      }}
    />
  );
}

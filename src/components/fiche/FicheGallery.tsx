'use client';
// src/components/fiche/FicheGallery.tsx
import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ImageOff } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/listingMedia';
import styles from './FicheGallery.module.css';

export interface GalleryImageItem {
  url: string;
  alt?: string | null;
}

interface FicheGalleryProps {
  images?: string | string[] | GalleryImageItem[] | null;
  establishmentName?: string;
}

function parseGalleryImages(
  images?: string | string[] | GalleryImageItem[] | null,
  establishmentName?: string
): GalleryImageItem[] {
  if (!images) return [];

  let rawArray: unknown = images;
  if (typeof images === 'string') {
    try {
      rawArray = JSON.parse(images);
    } catch {
      return [];
    }
  }

  if (!Array.isArray(rawArray)) return [];

  const result: GalleryImageItem[] = [];
  rawArray.forEach((item, idx) => {
    const rawUrl =
      typeof item === 'string'
        ? item.trim()
        : item && typeof item === 'object' && typeof (item as any).url === 'string'
        ? (item as any).url.trim()
        : '';
    const resolved = resolveMediaUrl(rawUrl);
    if (!resolved) return;

    result.push({
      url: resolved,
      alt:
        (item && typeof item === 'object' && (item as any).alt) ||
        (establishmentName
          ? `${establishmentName} - Photo ${idx + 1}`
          : `Photo de l'établissement ${idx + 1}`),
    });
  });

  return result;
}

export function FicheGallery({ images, establishmentName }: FicheGalleryProps) {
  const items = parseGalleryImages(images, establishmentName);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenIndices, setBrokenIndices] = useState<Record<number, boolean>>({});

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section id="photos-etablissement" className={styles.gallerySection} aria-label="Photos de l'établissement">
      <h2 className={styles.galleryTitle}>Photos de l&apos;établissement</h2>

      <div className={styles.galleryGrid}>
        {items.map((item, idx) => {
          const isBroken = !!brokenIndices[idx];
          return (
            <div
              key={`${item.url}-${idx}`}
              className={styles.galleryItem}
              onClick={() => !isBroken && setLightboxIndex(idx)}
              role="button"
              tabIndex={isBroken ? -1 : 0}
              aria-label={`Agrandir la photo ${idx + 1}`}
              onKeyDown={(e) => {
                if (!isBroken && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
            >
              {isBroken ? (
                <div className={styles.galleryPlaceholder}>
                  <ImageOff size={32} />
                  <span>Image indisponible</span>
                </div>
              ) : (
                <Image
                  src={item.url}
                  alt={item.alt || `Photo ${idx + 1}`}
                  width={400}
                  height={220}
                  className={styles.galleryImage}
                  unoptimized={item.url.startsWith('http')}
                  onError={() =>
                    setBrokenIndices((prev) => ({
                      ...prev,
                      [idx]: true,
                    }))
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox rendue dans document.body pour passer au-dessus du header sticky */}
      {lightboxIndex !== null && items[lightboxIndex] && typeof document !== 'undefined' && createPortal(
        <div
          className={styles.lightbox}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse de photos"
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Fermer la visionneuse"
          >
            <X size={26} />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Photo précédente"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={items[lightboxIndex].url}
              alt={items[lightboxIndex].alt || `Photo ${lightboxIndex + 1}`}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 95vw, 85vw"
              className={styles.lightboxImage}
              style={{ width: 'auto', height: 'auto', maxWidth: '90vw', maxHeight: '85vh' }}
            />
            <div className={styles.lightboxCounter}>
              {lightboxIndex + 1} / {items.length}
            </div>
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className={`${styles.lightboxNav} ${styles.lightboxNext}`}
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Photo suivante"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>,
        document.body
      )}
    </section>
  );
}

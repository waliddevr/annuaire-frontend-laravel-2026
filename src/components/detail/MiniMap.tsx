'use client';
// src/components/detail/MiniMap.tsx
// Mini carte Leaflet interactive avec pin aux couleurs de la charte
// Sans popup ouvert par défaut pour ne jamais masquer les contrôles de zoom

import { useEffect, useRef } from 'react';
import { getGoogleMapsUrl } from '@/utils/maps';

interface Props {
  lat: number;
  lng: number;
  nom: string;
  adresse: string;
  googleMapsUrl?: string | null;
  googlePlaceId?: string | null;
  isMedical?: boolean;
}

export function MiniMap({ lat, lng, nom, adresse, googleMapsUrl, googlePlaceId, isMedical = false }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    let isMounted = true;
    let resizeObserver: ResizeObserver | null = null;

    import('leaflet').then((L) => {
      if (!isMounted || !mapRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      if ((mapRef.current as any)._leaflet_id) {
        delete (mapRef.current as any)._leaflet_id;
      }

      const innerShape = isMedical
        ? '<path d="M16 11H20V16H25V20H20V25H16V20H11V16H16V11Z" fill="#e73230"/>'
        : '<circle cx="18" cy="18" r="6" fill="#0c4891"/>';

      const brandIcon = L.divIcon({
        className: 'brand-marker-pin',
        html: `
          <div style="
            position: relative;
            width: 36px;
            height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 3px 6px rgba(12, 72, 145, 0.4));
          ">
            <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 0C8.05888 0 0 8.05888 0 18C0 29.5 18 44 18 44C18 44 36 29.5 36 18C36 8.05888 27.9411 0 18 0Z" fill="#0c4891"/>
              <circle cx="18" cy="18" r="14" fill="#ffffff"/>
              ${innerShape}
            </svg>
          </div>
        `,
        iconSize: [36, 44],
        iconAnchor: [18, 44],
        popupAnchor: [0, -46],
      });

      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([lat, lng], 16);

      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(map);

      const escHtml = (s: string) =>
        s
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');

      const mapsUrl = getGoogleMapsUrl({ lat, lng, address: adresse, name: nom, googleMapsUrl, googlePlaceId });

      const marker = L.marker([lat, lng], { icon: brandIcon }).addTo(map);

      marker.bindPopup(
        `<div style="font-family: 'Poppins', sans-serif; max-width: 210px; box-sizing: border-box; padding: 2px;">
          <strong style="color: #0c4891; font-size: 13px; font-weight: 700; display: block; margin-bottom: 4px; line-height: 1.35; word-wrap: break-word;">${escHtml(nom)}</strong>
          <span style="font-size: 11.5px; color: #475569; line-height: 1.4; display: block;">${escHtml(adresse)}</span>
          <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid #e2e8f0;">
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" style="font-size: 11.5px; font-weight: 600; color: #0c4891; text-decoration: none;">
              Itinéraire Google Maps ↗
            </a>
          </div>
        </div>`,
        {
          maxWidth: 220,
          closeButton: true,
          autoPan: true,
          autoPanPadding: [24, 24],
        }
      );

      requestAnimationFrame(() => map.invalidateSize());
      setTimeout(() => mapInstanceRef.current?.invalidateSize(), 150);

      if (typeof ResizeObserver !== 'undefined' && mapRef.current) {
        resizeObserver = new ResizeObserver(() => {
          mapInstanceRef.current?.invalidateSize();
        });
        resizeObserver.observe(mapRef.current);
      }
    });

    return () => {
      isMounted = false;
      resizeObserver?.disconnect();
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, nom, adresse, googleMapsUrl, googlePlaceId, isMedical]);

  return (
    <div
      style={{
        height: '280px',
        width: '100%',
        borderRadius: 'var(--qh-radius, 12px)',
        border: '1px solid var(--qh-border, #dde4ee)',
        boxShadow: '0 2px 8px rgba(12, 72, 145, 0.06)',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#e2e8f0',
      }}
    >
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
    </div>
  );
}

'use client';
// src/components/listings/ListingMap.tsx
// Carte plein écran / colonne pour l'annuaire avec marqueurs personnalisés

import { useEffect, useRef } from 'react';
import { getGoogleMapsUrl } from '@/utils/maps';
import type { ListingCard as ListingCardType } from '@/types';

interface Props {
  listings: (ListingCardType & { lat?: number | null; lng?: number | null })[];
}

export function ListingMap({ listings }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    let isMounted = true;

    import('leaflet').then((L) => {
      if (!isMounted || !mapRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      if ((mapRef.current as any)._leaflet_id) {
        delete (mapRef.current as any)._leaflet_id;
      }

      const brandIcon = L.divIcon({
        className: 'brand-marker-pin',
        html: `
          <div style="
            position: relative;
            width: 32px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 2px 5px rgba(12, 72, 145, 0.4));
          ">
            <svg width="32" height="40" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 0C8.05888 0 0 8.05888 0 18C0 29.5 18 44 18 44C18 44 36 29.5 36 18C36 8.05888 27.9411 0 18 0Z" fill="#0c4891"/>
              <circle cx="18" cy="18" r="14" fill="#ffffff"/>
              <path d="M16 11H20V16H25V20H20V25H16V20H11V16H16V11Z" fill="#e73230"/>
            </svg>
          </div>
        `,
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        popupAnchor: [0, -38],
      });

      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
      }).setView([33.5744, -7.6189], 15);

      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(map);

      const markers: any[] = [];
      listings.forEach((item) => {
        if (item.lat && item.lng) {
          const mapsUrl = getGoogleMapsUrl(item);

          const marker = L.marker([item.lat, item.lng], { icon: brandIcon })
            .addTo(map)
            .bindPopup(`
              <div style="font-family: Poppins, sans-serif; min-width: 180px;">
                <h6 style="margin: 0 0 4px 0; font-weight: 700;">
                  <a href="/fiche/${item.slug}" style="color: #0c4891; text-decoration: none;">${item.nom}</a>
                </h6>
                <p style="margin: 0; font-size: 0.75rem; color: #64748b;">📍 ${item.adresse}</p>
                ${item.telephone ? `<p style="margin: 4px 0 0; font-size: 0.75rem;"><a href="tel:${item.telephone}" style="color: #86bc2f; font-weight: 600; text-decoration: none;">📞 ${item.telephone}</a></p>` : ''}
                <div style="margin-top: 6px; padding-top: 4px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center;">
                  <a href="/fiche/${item.slug}" style="font-size: 0.75rem; color: #0c4891; text-decoration: underline;">Voir la fiche →</a>
                  <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" style="font-size: 0.75rem; color: #4285f4; font-weight: 600; text-decoration: none;">Itinéraire Google Maps ↗</a>
                </div>
              </div>
            `);
          markers.push(marker);
        }
      });

      if (markers.length > 0) {
        const group = L.featureGroup(markers);
        map.fitBounds(group.getBounds().pad(0.12));
      }

      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 250);
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [listings]);

  return (
    <div
      style={{
        height: '600px',
        width: '100%',
        borderRadius: '8px',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
    </div>
  );
}

'use client';
// src/components/listings/ListingSidebar.tsx
// Colonne latérale droite (300px, sticky top: 80px) style Telecontact
// Blocs 100% internes : Référencer mon établissement, Valoriser ma fiche, Devis gratuit, Mini-carte Leaflet

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { PlusCircle, TrendingUp, FileText, MapPin, Navigation, ExternalLink } from 'lucide-react';
import { SITE } from '@/config/site';
import { getMapsLink } from '@/lib/maps';

interface Props {
  categorySlug?: string;
  categoryLabel?: string;
  listings?: Array<{
    id: string;
    nom: string;
    adresse: string;
    lat?: number | null;
    lng?: number | null;
    slug: string;
    googleMapsUrl?: string | null;
  }>;
}

export function ListingSidebar({ categorySlug = '', categoryLabel = '', listings = [] }: Props) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Filtrer les fiches qui ont des coordonnées GPS valides
  const validPins = listings.filter(
    (l) => l.lat != null && l.lng != null && !isNaN(l.lat) && !isNaN(l.lng)
  );

  useEffect(() => {
    if (!mapContainerRef.current || validPins.length === 0) return;

    let isMounted = true;

    import('leaflet').then((L) => {
      if (!isMounted || !mapContainerRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      if ((mapContainerRef.current as any)._leaflet_id) {
        delete (mapContainerRef.current as any)._leaflet_id;
      }

      // Initialiser la carte centrée sur le CHU Ibn Rochd ou le premier pin
      const firstPin = validPins[0];
      const initialLat = firstPin ? firstPin.lat! : SITE.lat;
      const initialLng = firstPin ? firstPin.lng! : SITE.lng;

      const map = L.map(mapContainerRef.current, {
        center: [initialLat, initialLng],
        zoom: 15,
        zoomControl: true,
        scrollWheelZoom: false,
      });
      mapInstanceRef.current = map;

      // Fond de carte OpenStreetMap officiel avec attribution
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      // Icône personnalisée de la charte
      const customPin = L.divIcon({
        className: 'tlc-map-pin',
        html: `
          <div style="
            width: 26px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
          ">
            <svg width="26" height="32" viewBox="0 0 26 32" fill="none">
              <path d="M13 0C5.82 0 0 5.82 0 13C0 22 13 32 13 32C13 32 26 22 26 13C26 5.82 20.18 0 13 0Z" fill="#083567"/>
              <circle cx="13" cy="12" r="6" fill="#ffce00"/>
            </svg>
          </div>
        `,
        iconSize: [26, 32],
        iconAnchor: [13, 32],
        popupAnchor: [0, -34],
      });

      const bounds = L.latLngBounds([]);

      validPins.forEach((item) => {
        const marker = L.marker([item.lat!, item.lng!], { icon: customPin }).addTo(map);
        bounds.extend([item.lat!, item.lng!]);

        const mapsLink = getMapsLink(item);
        const popupContent = `
          <div style="font-family: inherit; font-size: 13px; max-width: 200px;">
            <strong style="color: #083567; display: block; margin-bottom: 2px;">${item.nom}</strong>
            <span style="color: #555; display: block; font-size: 11px; margin-bottom: 6px;">${item.adresse}</span>
            <div style="display: flex; gap: 8px;">
              <a href="/fiche/${item.slug}" style="color: #0073bb; text-decoration: none; font-weight: 600; font-size: 11px;">Voir fiche →</a>
              <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" style="color: #15803d; text-decoration: none; font-weight: 600; font-size: 11px;">Google Maps</a>
            </div>
          </div>
        `;
        marker.bindPopup(popupContent);
      });

      if (validPins.length > 1) {
        map.fitBounds(bounds, { padding: [20, 20] });
      }

      setMapLoaded(true);
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [validPins.length]);

  return (
    <aside className="tlc-sidebar" aria-label="Services et actions du quartier">
      
      {/* ── BLOC 1 : RÉFÉRENCER MON ÉTABLISSEMENT ── */}
      <div className="tlc-sidebar-block tlc-sidebar-block-highlight">
        <div className="tlc-sidebar-icon-wrap" style={{ background: '#fef3c7', color: '#b45309' }}>
          <PlusCircle size={22} aria-hidden="true" />
        </div>
        <h3 className="tlc-sidebar-title">Vous êtes professionnel ?</h3>
        <p className="tlc-sidebar-desc">
          Inscrivez votre cabinet, clinique ou commerce au Quartier des Hôpitaux pour être visible des patients et résidents.
        </p>
        <a
          href="https://wa.me/212661934524?text=Bonjour,%20je%20souhaite%20r%C3%A9f%C3%A9rencer%20mon%20%C3%A9tablissement%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
          target="_blank"
          rel="noopener noreferrer"
          className="tlc-sidebar-btn tlc-sidebar-btn-yellow"
        >
          Référencer mon établissement
        </a>
      </div>

      {/* ── BLOC 2 : VALORISER MA FICHE / OFFRES DE VISIBILITÉ ── */}
      <div className="tlc-sidebar-block">
        <div className="tlc-sidebar-icon-wrap" style={{ background: '#e0f2fe', color: '#0369a1' }}>
          <TrendingUp size={22} aria-hidden="true" />
        </div>
        <h3 className="tlc-sidebar-title">Valoriser ma fiche</h3>
        <p className="tlc-sidebar-desc">
          Passez en statut Recommandé, bénéficiez de la mise en avant en tête de liste et multipliez vos prises de contact.
        </p>
        <Link href="/offres-professionnels" className="tlc-sidebar-btn tlc-sidebar-btn-blue">
          Offres de visibilité Pro
        </Link>
      </div>

      {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
      <div className="tlc-sidebar-block">
        <div className="tlc-sidebar-icon-wrap" style={{ background: '#dcfce7', color: '#15803d' }}>
          <FileText size={22} aria-hidden="true" />
        </div>
        <h3 className="tlc-sidebar-title">Demande de devis & RDV</h3>
        <p className="tlc-sidebar-desc">
          Besoin d’un tarif ou d’un créneau rapide pour {categoryLabel ? `« ${categoryLabel} »` : 'un service'} ? Transmettez votre besoin gratuitement.
        </p>
        <Link
          href={`/demande-de-devis${categorySlug ? `?categorie=${encodeURIComponent(categorySlug)}` : ''}`}
          className="tlc-sidebar-btn tlc-sidebar-btn-outline tlc-devis-banner"
        >
          Demande de devis gratuite
        </Link>
      </div>
      */}

      {/* ── BLOC 4 : MINI-CARTE DES RÉSULTATS LEAFLET ── */}
      {validPins.length > 0 && (
        <div className="tlc-sidebar-block tlc-sidebar-map-block">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <div className="d-flex align-items-center gap-1 fw-bold text-dark" style={{ fontSize: '14px' }}>
              <MapPin size={16} className="text-danger" aria-hidden="true" />
              <span>Carte des résultats</span>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                categoryLabel
                  ? `${categoryLabel}, Quartier des Hôpitaux, Casablanca`
                  : 'Quartier des Hôpitaux, Casablanca'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none small text-primary d-inline-flex align-items-center gap-1"
              title="Ouvrir dans Google Maps"
            >
              <span>Google Maps</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div
            ref={mapContainerRef}
            className="tlc-sidebar-map"
            style={{ width: '100%', height: '220px', borderRadius: '6px', overflow: 'hidden' }}
            aria-label="Carte interactive des établissements"
          />
          <div className="small text-muted mt-2" style={{ fontSize: '11px' }}>
            <span>Périmètre : 1,5 km autour du CHU Ibn Rochd (Quartier des Hôpitaux).</span>
          </div>
        </div>
      )}

    </aside>
  );
}

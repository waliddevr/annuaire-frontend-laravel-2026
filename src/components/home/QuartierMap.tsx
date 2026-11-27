'use client';
// src/components/home/QuartierMap.tsx
// Carte interactive officielle du Quartier des Hôpitaux avec filtres rapides et infobulles

import { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import { SITE } from '@/config/site';
import { getGoogleMapsUrl } from '@/utils/maps';

interface MapListing {
  id: string;
  slug: string;
  nom: string;
  lat: number | null;
  lng: number | null;
  googleMapsUrl?: string | null;
  googlePlaceId?: string | null;
  categorie?: { nom: string; rubrique?: string | null };
  specialite?: string | null;
  adresse?: string;
  telephone?: string | null;
}

interface QuartierMapProps {
  listings?: MapListing[];
}

function isPharmaListing(l: MapListing): boolean {
  const catNom = (l.categorie?.nom || '').toLowerCase();
  const spec = (l.specialite || '').toLowerCase();
  const nom = (l.nom || '').toLowerCase();
  return catNom.includes('pharmacie') || spec.includes('pharmacie') || nom.includes('pharmacie');
}

function isSanteListing(l: MapListing): boolean {
  const catNom = (l.categorie?.nom || '').toLowerCase();
  const catRubrique = (l.categorie?.rubrique || '').toLowerCase();
  const spec = (l.specialite || '').toLowerCase();
  const nom = (l.nom || '').toLowerCase();
  return (
    catRubrique.includes('santé') ||
    catRubrique.includes('sante') ||
    catNom.includes('médecin') ||
    catNom.includes('medecin') ||
    catNom.includes('clinique') ||
    catNom.includes('laboratoire') ||
    catNom.includes('dentiste') ||
    catNom.includes('radiologie') ||
    catNom.includes('opti') ||
    catNom.includes('kine') ||
    catNom.includes('infirm') ||
    catNom.includes('psycho') ||
    catNom.includes('ambulance') ||
    catNom.includes('veterinaire') ||
    catNom.includes('facult') ||
    nom.includes('dr.') ||
    nom.includes('pr.') ||
    isPharmaListing(l)
  );
}

function isArtisanListing(l: MapListing): boolean {
  const catNom = (l.categorie?.nom || '').toLowerCase();
  const catRubrique = (l.categorie?.rubrique || '').toLowerCase();
  const spec = (l.specialite || '').toLowerCase();
  return (
    catRubrique.includes('artisan') ||
    catRubrique.includes('btp') ||
    ['plomb', 'electr', 'climat', 'peint', 'menuis', 'carrel', 'maçon', 'macon', 'serrur', 'vitri', 'soudeur', 'platr', 'etanch'].some(
      (k) => catNom.includes(k) || spec.includes(k)
    )
  );
}

function isServiceListing(l: MapListing): boolean {
  return !isSanteListing(l) && !isArtisanListing(l);
}

export function QuartierMap({ listings = [] }: QuartierMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const [filter, setFilter] = useState<'all' | 'sante' | 'pharmacie' | 'artisans' | 'services'>('all');

  const center: [number, number] = SITE.mapCenter ? [SITE.mapCenter.lat, SITE.mapCenter.lng] : [33.578, -7.628];
  const zoom = SITE.mapZoom || 15;

  // Filtrage des listings valides ayant lat et lng
  const validListings = useMemo(
    () => listings.filter((l) => typeof l.lat === 'number' && typeof l.lng === 'number'),
    [listings]
  );

  const countAll = validListings.length;
  const countSante = useMemo(() => validListings.filter(isSanteListing).length, [validListings]);
  const countPharma = useMemo(() => validListings.filter(isPharmaListing).length, [validListings]);
  const countArtisans = useMemo(() => validListings.filter(isArtisanListing).length, [validListings]);
  const countServices = useMemo(() => validListings.filter(isServiceListing).length, [validListings]);

  const filteredListings = useMemo(() => {
    if (filter === 'pharmacie') return validListings.filter(isPharmaListing);
    if (filter === 'sante') return validListings.filter(isSanteListing);
    if (filter === 'artisans') return validListings.filter(isArtisanListing);
    if (filter === 'services') return validListings.filter(isServiceListing);
    return validListings;
  }, [validListings, filter]);

  useEffect(() => {
    if (!mapRef.current) return;
    let isMounted = true;

    import('leaflet').then((L) => {
      if (!isMounted || !mapRef.current) return;

      if (!mapInstanceRef.current) {
        if ((mapRef.current as any)._leaflet_id) {
          delete (mapRef.current as any)._leaflet_id;
        }

        const map = L.map(mapRef.current, {
          scrollWheelZoom: false,
        }).setView(center, zoom);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map);

        mapInstanceRef.current = map;
        markersLayerRef.current = L.layerGroup().addTo(map);

        // Repère central : CHU Ibn Rochd / Cœur du quartier
        const mainCenterIcon = L.divIcon({
          className: 'main-center-pin',
          html: `
            <div style="
              width: 38px;
              height: 46px;
              display: flex;
              align-items: center;
              justify-content: center;
              filter: drop-shadow(0 3px 6px rgba(12, 72, 145, 0.4));
            ">
              <svg width="38" height="46" viewBox="0 0 36 44" fill="none">
                <path d="M18 0C8.05888 0 0 8.05888 0 18C0 29.5 18 44 18 44C18 44 36 29.5 36 18C36 8.05888 27.9411 0 18 0Z" fill="#0c4891"/>
                <circle cx="18" cy="18" r="14" fill="#ffffff"/>
                <path d="M16 11H20V16H25V20H20V25H16V20H11V16H16V11Z" fill="#e73230"/>
              </svg>
            </div>
          `,
          iconSize: [38, 46],
          iconAnchor: [19, 46],
          popupAnchor: [0, -42],
        });

        L.marker(center, { icon: mainCenterIcon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: Poppins, sans-serif; text-align: center; padding: 6px;">
              <strong style="color: #0c4891; font-size: 14px; display: block; margin-bottom: 2px;">
                Cœur du Quartier des Hôpitaux
              </strong>
              <span style="font-size: 12px; color: #5b6878;">
                CHU Ibn Rochd • Facultés de Médecine & Dentaire • Casablanca
              </span>
            </div>
          `);
      }

      // Mise à jour des marqueurs selon le filtre actif
      if (markersLayerRef.current) {
        markersLayerRef.current.clearLayers();

        const listingIcon = L.divIcon({
          className: 'listing-map-pin',
          html: `
            <div style="
              width: 30px;
              height: 38px;
              display: flex;
              align-items: center;
              justify-content: center;
              filter: drop-shadow(0 2px 5px rgba(0,0,0,0.25));
            ">
              <svg width="30" height="38" viewBox="0 0 36 44" fill="none">
                <path d="M18 0C8.05888 0 0 8.05888 0 18C0 29.5 18 44 18 44C18 44 36 29.5 36 18C36 8.05888 27.9411 0 18 0Z" fill="#86bc2f"/>
                <circle cx="18" cy="18" r="12" fill="#ffffff"/>
                <circle cx="18" cy="18" r="6" fill="#0c4891"/>
              </svg>
            </div>
          `,
          iconSize: [30, 38],
          iconAnchor: [15, 38],
          popupAnchor: [0, -36],
        });

        filteredListings.forEach((item) => {
          if (item.lat && item.lng) {
            const directionsUrl = getGoogleMapsUrl(item);

            const popupContent = `
              <div style="font-family: Poppins, sans-serif; min-width: 190px; padding: 4px;">
                <span style="font-size: 11px; font-weight: 700; color: #86bc2f; text-transform: uppercase;">
                  ${item.categorie?.nom || 'Santé'}
                </span>
                <strong style="display: block; font-size: 13px; color: #0c4891; margin: 2px 0 4px 0;">
                  ${item.nom}
                </strong>
                ${item.specialite ? `<div style="font-size: 11px; color: #5b6878; margin-bottom: 4px;">${item.specialite}</div>` : ''}
                ${item.adresse ? `<div style="font-size: 11px; color: #5b6878; margin-bottom: 6px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e73230" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -1px; margin-right: 3px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${item.adresse}</div>` : ''}
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 6px; padding-top: 5px; border-top: 1px solid #e2e8f0; gap: 8px;">
                  <a href="/fiche/${item.slug}" style="
                    font-size: 11px;
                    font-weight: 600;
                    color: #0c4891;
                    text-decoration: underline;
                  ">
                    Voir la fiche →
                  </a>
                  <a href="${directionsUrl}" target="_blank" rel="noopener noreferrer" style="
                    font-size: 11px;
                    font-weight: 600;
                    color: #4285f4;
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 2px;
                  ">
                    Itinéraire Google Maps ↗
                  </a>
                </div>
              </div>
            `;

            L.marker([item.lat, item.lng], { icon: listingIcon })
              .addTo(markersLayerRef.current)
              .bindPopup(popupContent);
          }
        });
      }

      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 300);
    });

    return () => {
      isMounted = false;
    };
  }, [center, zoom, filter, filteredListings]);

  if (!SITE.mapCenter) {
    return null;
  }

  return (
    <div className="qh-map-section bg-white rounded-3 border shadow-sm p-3 p-md-4 mb-5" style={{ borderColor: 'var(--qh-border)' }}>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div>
          <h2 className="fw-bold fs-4 text-dark mb-1">
            Le Quartier des Hôpitaux sur la carte
          </h2>
          <p className="text-secondary small mb-0">
            Localisez les cliniques, médecins spécialistes, pharmacies et services médicaux au Quartier des Hôpitaux, Casablanca.
          </p>
        </div>

        {/* FILTRES RAPIDES */}
        <div className="d-flex flex-wrap align-items-center gap-2">
          <button
            type="button"
            className={`btn btn-sm ${filter === 'all' ? 'text-white' : 'btn-outline-secondary'}`}
            style={filter === 'all' ? { backgroundColor: 'var(--qh-blue)' } : {}}
            onClick={() => setFilter('all')}
          >
            Tous ({countAll})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'sante' ? 'text-white' : 'btn-outline-secondary'}`}
            style={filter === 'sante' ? { backgroundColor: 'var(--qh-blue)' } : {}}
            onClick={() => setFilter('sante')}
          >
            Santé & Cliniques ({countSante})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'pharmacie' ? 'text-white' : 'btn-outline-secondary'}`}
            style={filter === 'pharmacie' ? { backgroundColor: 'var(--qh-green)' } : {}}
            onClick={() => setFilter('pharmacie')}
          >
            Pharmacies ({countPharma})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'artisans' ? 'text-white' : 'btn-outline-secondary'}`}
            style={filter === 'artisans' ? { backgroundColor: '#d97706' } : {}}
            onClick={() => setFilter('artisans')}
          >
            Artisans & Dépannage ({countArtisans})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'services' ? 'text-white' : 'btn-outline-secondary'}`}
            style={filter === 'services' ? { backgroundColor: 'var(--qh-blue)' } : {}}
            onClick={() => setFilter('services')}
          >
            Services ({countServices})
          </button>
          <Link
            href="/recherche"
            className="small text-decoration-none fw-semibold ms-md-2"
            style={{ color: 'var(--qh-blue)' }}
          >
            Recherche avancée →
          </Link>
        </div>
      </div>

      {/* CONTENEUR DE LA CARTE LEAFLET */}
      <div
        ref={mapRef}
        className="w-100 rounded-3 border"
        style={{
          height: '420px',
          minHeight: '320px',
          zIndex: 1,
          borderColor: 'var(--qh-border)',
        }}
      />
    </div>
  );
}

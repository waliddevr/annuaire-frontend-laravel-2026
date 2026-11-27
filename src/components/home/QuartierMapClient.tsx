'use client';
// src/components/home/QuartierMapClient.tsx
// Wrapper client pour chargement dynamique de la carte Leaflet avec ssr: false

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(
  () => import('./QuartierMap').then((mod) => mod.QuartierMap),
  {
    ssr: false,
    loading: () => (
      <div
        style={{ height: '420px', background: 'var(--qh-blue-light)', borderRadius: '12px' }}
        className="d-flex align-items-center justify-content-center text-secondary small"
      >
        Chargement de la carte interactive du Quartier des Hôpitaux...
      </div>
    ),
  }
);

export function QuartierMapClient(props: any) {
  return <DynamicMap {...props} />;
}

// src/app/pharmacies-de-garde/page.tsx
// Pharmacies de Garde – Quartier des Hôpitaux, Casablanca (données depuis l'API Laravel)

import type { Metadata } from 'next';
import Link from 'next/link';
import { getPharmaciesGarde, type PharmacieGardeDTO } from '@/lib/api';
import { SITE } from '@/config/site';
import { Pill, Phone, MapPin, Clock, ShieldAlert, ArrowRight, AlertTriangle } from 'lucide-react';

export const revalidate = 180;

export const metadata: Metadata = {
  title: {
    absolute: 'Pharmacies de Garde Casablanca — Quartier des Hôpitaux',
  },
  description:
    'Pharmacies de garde ouvertes de nuit, dimanches et jours fériés au Quartier des Hôpitaux à Casablanca. Adresses, téléphones et itinéraires.',
  alternates: { canonical: 'https://quartierdeshopitaux.ma/pharmacies-de-garde' },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function isCurrentlyActive(g: PharmacieGardeDTO) {
  const now = Date.now();
  return new Date(g.date_debut).getTime() <= now && new Date(g.date_fin).getTime() >= now;
}

export default async function PharmaciesDeGardeIndexPage() {
  const all = await getPharmaciesGarde();
  const gardes = all.filter(isCurrentlyActive);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://quartierdeshopitaux.ma/' },
          { '@type': 'ListItem', position: 2, name: 'Pharmacies de garde', item: 'https://quartierdeshopitaux.ma/pharmacies-de-garde' },
        ],
      },
      ...gardes.map((g) => ({
        '@type': 'Pharmacy',
        name: g.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: g.address,
          addressLocality: g.city || 'Casablanca',
          addressCountry: 'MA',
        },
        ...(g.phone ? { telephone: g.phone } : {}),
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          validFrom: g.date_debut.slice(0, 10),
          validThrough: g.date_fin.slice(0, 10),
          opens: '20:00',
          closes: '08:00',
        },
      })),
    ],
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="container-xl" style={{ maxWidth: 960 }}>

        {/* EN-TÊTE */}
        <div className="text-center mb-5">
          <span
            className="badge fw-bold px-3 py-2 mb-2 d-inline-flex align-items-center gap-1 text-white shadow-sm"
            style={{ backgroundColor: '#dc2626', fontSize: '0.82rem' }}
          >
            <ShieldAlert size={14} />
            <span>Service de Garde – Casablanca</span>
          </span>
          <h1 className="fw-bold fs-2 text-dark mb-2">
            Pharmacies de Garde à Casablanca &amp; Quartier des Hôpitaux
          </h1>
          <p className="text-secondary fs-6 mx-auto" style={{ maxWidth: 640 }}>
            Trouvez toutes les officines de garde ouvertes de jour, de nuit, le dimanche et les jours fériés à Casablanca.
            Vérifiez toujours par téléphone avant de vous déplacer.
          </p>
        </div>

        {/* BANDEAU PÉRIMÈTRE */}
        <div className="bg-white p-3 rounded-3 shadow-sm border mb-4 d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <MapPin size={18} className="text-primary" />
            <span className="fw-semibold text-dark small">
              Périmètre : <Link href="/quartier-des-hopitaux" className="text-primary text-decoration-none">Casablanca &amp; Quartier des Hôpitaux</Link>
            </span>
          </div>
          {gardes.length > 0 && (
            <span className="badge text-white fw-bold" style={{ backgroundColor: '#16a34a' }}>
              {gardes.length} garde{gardes.length > 1 ? 's' : ''} active{gardes.length > 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* LISTE DES PHARMACIES DE GARDE */}
        {gardes.length > 0 ? (
          <div className="row g-4 mb-5">
            {gardes.map((g) => (
              <div key={g.id} className="col-lg-6">
                <div
                  className="card h-100 border shadow-sm p-4 rounded-3 bg-white"
                  style={{ borderLeft: '5px solid #16a34a' }}
                >
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span
                      className="badge fw-bold d-inline-flex align-items-center gap-1"
                      style={{ backgroundColor: '#dbeafe', color: '#1d4ed8' }}
                    >
                      <Clock size={12} />
                      <span>Garde de Nuit</span>
                    </span>
                    <span
                      className="badge text-white fw-bold d-inline-flex align-items-center gap-1"
                      style={{ backgroundColor: '#16a34a' }}
                    >
                      <Pill size={12} />
                      <span>Ouverte</span>
                    </span>
                  </div>

                  <h3 className="fw-bold fs-5 text-dark mb-1">{g.name}</h3>
                  <p className="text-secondary small mb-1 d-flex align-items-start gap-1">
                    <MapPin size={14} className="flex-shrink-0 mt-1 text-secondary" />
                    <span>{g.address}, {g.city || 'Casablanca'}</span>
                  </p>
                  <p className="text-muted small mb-3">
                    Du {formatDate(g.date_debut)} au {formatDate(g.date_fin)}
                  </p>

                  <div className="p-3 bg-light rounded border d-flex flex-wrap justify-content-between align-items-center gap-2 mt-auto">
                    <span className="fw-bold font-monospace fs-6 text-dark d-inline-flex align-items-center gap-1">
                      <Phone size={14} className="text-secondary" />
                      <span>{g.phone || 'Non communiqué'}</span>
                    </span>
                    <div className="d-flex gap-2">
                      {g.phone && (
                        <a
                          href={`tel:${g.phone.replace(/\s/g, '')}`}
                          className="btn btn-sm fw-bold text-white"
                          style={{ backgroundColor: '#16a34a', borderRadius: 8 }}
                        >
                          Appeler
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-5 rounded-3 border text-center shadow-sm mb-5">
            <div className="mb-3" style={{ color: '#16a34a' }}>
              <Pill size={48} className="mx-auto" />
            </div>
            <h4 className="fw-bold text-dark">Aucune garde déclarée pour le moment</h4>
            <p className="text-secondary mx-auto mb-4" style={{ maxWidth: 480 }}>
              Pour une urgence médicale immédiate au Quartier des Hôpitaux, contactez les services
              d&apos;urgence hospitalière du CHU Ibn Rochd ou composez le 15 / 141.
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <a href="tel:15" className="btn btn-danger fw-bold px-4 py-2">Protection Civile (15)</a>
              <Link href="/annuaire/pharmacies" className="btn btn-outline-secondary fw-semibold px-4 py-2">
                Toutes les pharmacies
              </Link>
            </div>
          </div>
        )}

        {/* SOURCE & AVERTISSEMENT */}
        <div className="p-4 bg-white rounded-3 border shadow-sm">
          <div className="d-flex align-items-start gap-2 mb-2">
            <AlertTriangle size={18} className="text-warning flex-shrink-0 mt-1" />
            <h4 className="fw-bold fs-6 text-dark mb-0">Informations importantes sur les gardes</h4>
          </div>
          <p className="text-secondary small mb-2" style={{ lineHeight: '1.6' }}>
            Les données sont mises à jour automatiquement. Les plannings de garde sont publiés quotidiennement par la presse officielle marocaine.
          </p>
          <p className="text-danger small mb-0 fw-semibold">
            ⚠️ Les plannings pouvant exceptionnellement changer, il est impératif de contacter l&apos;officine par téléphone avant tout déplacement nocturne.
          </p>
        </div>

      </div>
    </div>
  );
}

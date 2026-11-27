// src/app/quartier-des-hopitaux/[categorie]/page.tsx
// Page d'activité locale canonique : Quartier des Hôpitaux, Casablanca
// Refonte complète Telecontact.ma + Stratégie SEO Stricte (Anti-cannibalisation 1 intention = 1 page)

import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import { ListingResults } from '@/components/listings/ListingResults';
import { SITE } from '@/config/site';
import { getMapsLink } from '@/lib/maps';
import { safeDecode, slugify, unslugToLabel } from '@/lib/slug';
import { searchListings } from '@/lib/listingSearch';
import { isOpenNow } from '@/lib/isOpenNow';
import { getSeoCategory, CANONICAL_DOMAIN } from '@/config/seoCategories';
import { getCategoryIntroDescription } from '@/config/categoryDescriptions';
import { prisma } from '@/lib/db';
import { Layers, MapPin, CheckCircle2 } from 'lucide-react';

export const revalidate = 1800;

interface Props {
  params: Promise<{ categorie: string }>;
  searchParams: Promise<{
    tri?: string;
    verifie?: string;
    ouvert?: string;
    whatsapp?: string;
    pmr?: string;
    carte?: string;
    page?: string;
  }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { categorie } = await params;
  const { page } = await searchParams;
  const decoded = safeDecode(categorie);
  const normalizedSlug = slugify(decoded);

  const seoCat = getSeoCategory(normalizedSlug);
  const pageNum = parseInt(page || '1', 10);

  if (seoCat) {
    const canonicalUrl = `${CANONICAL_DOMAIN}/quartier-des-hopitaux/${seoCat.slug}${
      pageNum > 1 ? `?page=${pageNum}` : ''
    }`;

    return {
      title: {
        absolute: seoCat.title,
      },
      description: seoCat.metaDescription,
      keywords: [seoCat.motClePrincipal, ...seoCat.motsClesSecondaires, 'Quartier des Hôpitaux', 'Casablanca'],
      alternates: {
        canonical: canonicalUrl,
      },
      robots: { index: false, follow: false },
    };
  }

  const searchResult = await searchListings({
    slug: normalizedSlug,
    limit: 1,
  });

  const titre = searchResult.matchedLabel || unslugToLabel(normalizedSlug);
  const canonicalUrl = `${CANONICAL_DOMAIN}/quartier-des-hopitaux/${normalizedSlug}${
    pageNum > 1 ? `?page=${pageNum}` : ''
  }`;

  return {
    title: {
      absolute: `${titre} au Quartier des Hôpitaux Casablanca | Annuaire`,
    },
    description: `Trouvez les meilleurs professionnels et praticiens pour ${titre.toLowerCase()} au Quartier des Hôpitaux, Casablanca : adresses certifiées, horaires et numéros directs.`,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: { index: false, follow: false },
  };
}

export default async function QuartierCategoriePage({ params, searchParams }: Props) {
  const { categorie: rawCategorie } = await params;
  const { tri, verifie, ouvert, whatsapp, pmr, carte, page } = await searchParams;

  // 1. Décodage sécurisé et normalisation du slug
  const decoded = safeDecode(rawCategorie);
  const normalizedSlug = slugify(decoded);
  const seoCat = getSeoCategory(normalizedSlug);

  // Helper de reconstruction de querystring pour redirections
  function buildQueryString(): string {
    const queryParts: string[] = [];
    if (tri) queryParts.push(`tri=${encodeURIComponent(tri)}`);
    if (verifie) queryParts.push(`verifie=${encodeURIComponent(verifie)}`);
    if (ouvert) queryParts.push(`ouvert=${encodeURIComponent(ouvert)}`);
    if (whatsapp) queryParts.push(`whatsapp=${encodeURIComponent(whatsapp)}`);
    if (pmr) queryParts.push(`pmr=${encodeURIComponent(pmr)}`);
    if (carte) queryParts.push(`carte=${encodeURIComponent(carte)}`);
    if (page) queryParts.push(`page=${encodeURIComponent(page)}`);
    return queryParts.length > 0 ? `?${queryParts.join('&')}` : '';
  }

  // 2. Si c'est un alias d'une des 12 catégories principales, redirection 308 vers l'URL canonique
  if (seoCat && normalizedSlug !== seoCat.slug) {
    permanentRedirect(`/quartier-des-hopitaux/${seoCat.slug}${buildQueryString()}`);
  }

  // 3. Si l'URL demandée contient des accents, majuscules ou %C3, redirection 308 vers l'URL canonique
  if (rawCategorie !== normalizedSlug) {
    permanentRedirect(`/quartier-des-hopitaux/${normalizedSlug}${buildQueryString()}`);
  }

  const currentPage = Math.max(1, parseInt(page || '1', 10));
  const pageSize = 10; // 10 fiches par page comme Telecontact

  // 4. Recherche unifiée avec filtrage in-zone
  const searchResult = await searchListings({
    slug: seoCat ? seoCat.slug : normalizedSlug,
    tri,
    verifieOnly: verifie === '1' || verifie === 'true',
    limit: 100, // Récupérer les candidats pour filtrage fin
  });

  let rawList = searchResult.listings;

  // Filtrage additionnel côté serveur selon les puces actives
  if (ouvert === '1') {
    rawList = rawList.filter((l) => isOpenNow(l.horaires) === true);
  }
  if (whatsapp === '1') {
    rawList = rawList.filter((l) => Boolean(l.whatsapp));
  }
  if (pmr === '1') {
    rawList = rawList.filter((l) => {
      const combined = `${l.description || ''} ${l.produitsServices || ''}`.toLowerCase();
      return combined.includes('pmr') || combined.includes('handicap') || combined.includes('mobilité');
    });
  }
  if (carte === '1') {
    rawList = rawList.filter((l) => {
      const combined = `${l.description || ''} ${l.produitsServices || ''}`.toLowerCase();
      return combined.includes('carte') || combined.includes('cmi') || combined.includes('paiement');
    });
  }

  const totalFiltered = rawList.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const paginatedListings = rawList.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const targetSlug = seoCat ? seoCat.slug : normalizedSlug;
  const dbCategory = await prisma.category.findUnique({ where: { slug: targetSlug } });

  const nomAffiche = seoCat?.nomAffiche || dbCategory?.nom || searchResult.matchedLabel || unslugToLabel(normalizedSlug);
  const h1Title = seoCat?.h1 || `${nomAffiche} — Quartier des Hôpitaux, Casablanca`;
  const introDescription = getCategoryIntroDescription(targetSlug, nomAffiche, dbCategory?.description);

  // 5. Données structurées JSON-LD ItemList
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: paginatedListings.map((item, index) => ({
      '@type': 'ListItem',
      position: (currentPage - 1) * pageSize + index + 1,
      item: {
        '@type': item.categorie?.rubrique?.toLowerCase().includes('santé') ? 'Physician' : 'LocalBusiness',
        name: item.nom,
        hasMap: getMapsLink(item),
        address: {
          '@type': 'PostalAddress',
          streetAddress: item.adresse,
          addressLocality: 'Casablanca',
          addressRegion: 'Casablanca-Settat',
          addressCountry: 'MA',
        },
        areaServed: 'Quartier des Hôpitaux, Casablanca',
        telephone: item.telephone,
        url: `${CANONICAL_DOMAIN}/fiche/${item.slug}`,
      },
    })),
  };

  // 6. Bloc d'introduction SEO unique (exactement 600 caractères pour chaque catégorie/sous-catégorie)
  const topIntroElement = seoCat ? (
    <div>
      <div className="d-flex align-items-center gap-2 mb-2 text-primary">
        <MapPin size={18} style={{ color: '#0c4891' }} />
        <span className="fw-semibold small text-uppercase tracking-wider" style={{ color: '#0c4891' }}>
          Guide Local & Annuaire Officiel
        </span>
      </div>
      <p
        className="text-secondary mb-3"
        data-seo-intro="true"
        style={{ lineHeight: '1.75', fontSize: '0.95rem' }}
      >
        {introDescription}
      </p>
      {seoCat.subCategories && seoCat.subCategories.length > 0 && (
        <div className="pt-2 border-top">
          <div className="d-flex align-items-center gap-2 mb-2">
            <Layers size={15} className="text-muted" />
            <span className="small fw-bold text-dark">
              Spécialités et sous-activités disponibles au quartier :
            </span>
          </div>
          <div className="d-flex flex-wrap gap-2">
            {seoCat.subCategories.map((sub, i) => (
              <span
                key={i}
                className="badge bg-light text-dark border px-2 py-1 fw-normal"
                style={{ fontSize: '0.8rem', borderColor: '#e2e8f0' }}
              >
                <CheckCircle2 size={12} className="text-success me-1 d-inline" />
                {sub}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  ) : (
    <div>
      <div className="d-flex align-items-center gap-2 mb-2 text-primary">
        <MapPin size={18} style={{ color: '#0c4891' }} />
        <span className="fw-semibold small text-uppercase tracking-wider" style={{ color: '#0c4891' }}>
          Guide Local & Annuaire Officiel
        </span>
      </div>
      <p
        className="text-secondary mb-0"
        data-seo-intro="true"
        style={{ lineHeight: '1.75', fontSize: '0.95rem' }}
      >
        {introDescription}
      </p>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ListingResults
        activiteLabel={nomAffiche}
        totalCount={totalFiltered}
        listings={paginatedListings}
        categorySlug={seoCat ? seoCat.slug : normalizedSlug}
        currentPage={currentPage}
        totalPages={totalPages}
        customH1={h1Title}
        topIntro={topIntroElement}
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Quartier des Hôpitaux', href: '/annuaire' },
          { label: nomAffiche },
        ]}
        seoText={
          <div>
            <h3 className="fw-bold fs-5 mb-2 text-dark">
              Pourquoi choisir un professionnel au Quartier des Hôpitaux, Casablanca ?
            </h3>
            <p className="text-secondary small line-height-lg mb-2">
              Le Quartier des Hôpitaux constitue un centre névralgique de Casablanca, réputé pour sa haute concentration en cliniques spécialisées, cabinets médicaux d&apos;excellence, offices notariaux, études d&apos;avocats et services aux entreprises. Sa proximité avec les facultés et le réseau de tramway garantit une accessibilité optimale pour l&apos;ensemble des résidents du Grand Casablanca.
            </p>
            <p className="text-secondary small line-height-lg mb-0">
              Notre annuaire met un point d&apos;honneur à ne référencer que des établissements implantés dans le périmètre réel du quartier (rayon de 1,5 km autour du CHU Ibn Rochd), vous assurant des renseignements géolocalisés précis et actualisés.
            </p>
          </div>
        }
      />
    </>
  );
}

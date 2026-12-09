// src/app/recherche/page.tsx
// Résultats de recherche unifiés avec searchListings et ListingResults (style Telecontact.ma)

import type { Metadata } from 'next';
import { ListingResults } from '@/components/listings/ListingResults';
import { sanitizeSearchParam } from '@/lib/slug';
import { searchListings } from '@/lib/listingSearch';
import { isOpenNow } from '@/lib/isOpenNow';
import { getMapsLink } from '@/lib/maps';

export const metadata: Metadata = {
  title: 'Résultats de recherche – Quartier des Hôpitaux Casablanca',
  description: 'Recherchez un professionnel, médecin, artisan ou commerce au Quartier des Hôpitaux à Casablanca.',
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/recherche',
  },
  robots: {
    index: false,
    follow: true,
  },
};

interface Props {
  searchParams: Promise<{
    q?: string;
    categorie?: string;
    tri?: string;
    page?: string;
    verifie?: string;
    ouvert?: string;
    whatsapp?: string;
    pmr?: string;
    carte?: string;
  }>;
}

export default async function RecherchePage({ searchParams }: Props) {
  const params = await searchParams;
  const q = sanitizeSearchParam(params.q, 200);
  const categorieSlug = sanitizeSearchParam(params.categorie, 120);
  const tri = params.tri || 'pertinence';
  const verifie = params.verifie === '1' || params.verifie === 'true';
  const ouvert = params.ouvert === '1';
  const whatsapp = params.whatsapp === '1';
  const pmr = params.pmr === '1';
  const carte = params.carte === '1';

  const currentPage = Math.max(1, parseInt(params.page || '1', 10));
  const pageSize = 10;

  // Utiliser le moteur unifié de recherche
  const searchResult = await searchListings({
    query: q,
    slug: categorieSlug || undefined,
    tri,
    verifieOnly: verifie,
    limit: 100,
  });

  let rawList = searchResult.listings;

  // Filtres actifs
  if (ouvert) {
    rawList = rawList.filter((l) => isOpenNow(l.horaires) === true);
  }
  if (whatsapp) {
    rawList = rawList.filter((l) => Boolean(l.whatsapp));
  }
  if (pmr) {
    rawList = rawList.filter((l) => {
      const combined = `${l.description || ''} ${l.produitsServices || ''}`.toLowerCase();
      return combined.includes('pmr') || combined.includes('handicap') || combined.includes('mobilité');
    });
  }
  if (carte) {
    rawList = rawList.filter((l) => {
      const combined = `${l.description || ''} ${l.produitsServices || ''}`.toLowerCase();
      return combined.includes('carte') || combined.includes('cmi') || combined.includes('paiement');
    });
  }

  const totalFiltered = rawList.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const paginatedListings = rawList.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const activiteLabel = q || searchResult.matchedLabel || 'Professionnels & Services';

  // JSON-LD ItemList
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
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://quartierdeshopitaux.ma'}/fiche/${item.slug}`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ListingResults
        activiteLabel={activiteLabel}
        totalCount={totalFiltered}
        listings={paginatedListings}
        categorySlug={categorieSlug}
        currentPage={currentPage}
        totalPages={totalPages}
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Recherche' },
        ]}
      />
    </>
  );
}

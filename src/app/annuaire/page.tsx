// src/app/annuaire/page.tsx
// Annuaire complet de A à Z : Quartier des Hôpitaux, Casablanca
// Composant central unifié ListingResults (10 fiches/page, 3 niveaux A/B/C, sidebar sticky)

import type { Metadata } from 'next';
import { ListingResults } from '@/components/listings/ListingResults';
import { searchListings } from '@/lib/listingSearch';
import { isOpenNow } from '@/lib/isOpenNow';
import { getMapsLink } from '@/lib/maps';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Annuaire complet de A à Z – Quartier des Hôpitaux Casablanca',
  description: 'Consultez la liste intégrale des professionnels, médecins, artisans et commerces du Quartier des Hôpitaux à Casablanca.',
  alternates: {
    canonical: 'https://quartierdeshopitaux.ma/annuaire',
  },
};

interface Props {
  searchParams: Promise<{
    categorie?: string;
    specialite?: string;
    ouvert?: string;
    verifie?: string;
    whatsapp?: string;
    pmr?: string;
    carte?: string;
    tri?: string;
    page?: string;
    lettre?: string;
  }>;
}

export default async function AnnuairePage({ searchParams }: Props) {
  const params = await searchParams;
  const categorieSlug = params.categorie;
  const tri = params.tri || 'pertinence';
  const verifie = params.verifie === '1' || params.verifie === 'true';
  const ouvert = params.ouvert === '1';
  const whatsapp = params.whatsapp === '1';
  const pmr = params.pmr === '1';
  const carte = params.carte === '1';
  const currentPage = Math.max(1, parseInt(params.page || '1', 10));
  const pageSize = 10;

  const searchResult = await searchListings({
    slug: categorieSlug || undefined,
    tri,
    verifieOnly: verifie,
    limit: 250,
  });

  let rawList = searchResult.listings;

  // Filtrage lettre si demandé
  if (params.lettre) {
    const lUpper = params.lettre.toUpperCase();
    rawList = rawList.filter((l) => l.nom.toUpperCase().startsWith(lUpper));
  }

  // Filtres puces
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

  const activiteLabel = searchResult.matchedLabel || 'Tous les professionnels';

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
          { label: 'Annuaire de A à Z' },
        ]}
      />
    </>
  );
}

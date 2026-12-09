// src/components/ui/SchemaOrg.tsx
// Données structurées schema.org (JSON-LD)
// Supporte LocalBusiness, Pharmacy, Physician, Article

interface LocalBusinessProps {
  type:
    | 'LocalBusiness'
    | 'Pharmacy'
    | 'Physician'
    | 'Dentist'
    | 'AutoRental'
    | 'HomeAndConstructionBusiness'
    | 'RealEstateAgent'
    | 'HVACBusiness'
    | 'Notary'
    | 'LegalService'
    | 'Attorney'
    | 'Plumber'
    | 'Electrician'
    | 'HousePainter'
    | 'Locksmith'
    | 'Restaurant'
    | 'Store'
    | 'HealthAndBeautyBusiness'
    | (string & {});
  name: string;
  description?: string;
  url: string;
  telephone?: string;
  email?: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
    postalCode?: string;
  };
  geo?: {
    latitude: number;
    longitude: number;
  };
  openingHours?: string[]; // Format: ["Mo-Fr 09:00-18:00"]
  image?: string;
  priceRange?: string;
  hasMap?: string;
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
  };
}

interface ArticleSchemaProps {
  type: 'Article' | 'NewsArticle';
  headline: string;
  description?: string;
  image?: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  url: string;
}

type SchemaProps = 
  | ({ schemaType: 'business' } & LocalBusinessProps)
  | ({ schemaType: 'article' } & ArticleSchemaProps);

export function SchemaOrg(props: SchemaProps) {
  let schema: Record<string, unknown>;

  if (props.schemaType === 'business') {
    schema = {
      '@context': 'https://schema.org',
      '@type': props.type,
      name: props.name,
      description: props.description,
      url: props.url,
      telephone: props.telephone,
      email: props.email,
      areaServed: 'Quartier des Hôpitaux, Casablanca',
      address: {
        '@type': 'PostalAddress',
        streetAddress: props.address.streetAddress,
        addressLocality: props.address.addressLocality,
        addressCountry: props.address.addressCountry,
        postalCode: props.address.postalCode,
      },
      ...(props.geo && {
        geo: {
          '@type': 'GeoCoordinates',
          latitude: props.geo.latitude,
          longitude: props.geo.longitude,
        },
      }),
      ...(props.openingHours && { openingHours: props.openingHours }),
      ...(props.image && { image: props.image }),
      ...(props.priceRange && { priceRange: props.priceRange }),
      ...(props.hasMap && { hasMap: props.hasMap }),
      ...(props.aggregateRating && {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: props.aggregateRating.ratingValue,
          reviewCount: props.aggregateRating.reviewCount,
        },
      }),
    };
  } else {
    schema = {
      '@context': 'https://schema.org',
      '@type': props.type,
      headline: props.headline,
      description: props.description,
      image: props.image,
      author: {
        '@type': 'Person',
        name: props.author,
      },
      datePublished: props.datePublished,
      dateModified: props.dateModified ?? props.datePublished,
      url: props.url,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}

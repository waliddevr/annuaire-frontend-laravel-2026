// src/app/quartier-des-hopitaux/appartements-a-louer/page.tsx
// Page catégorie & guide local : Appartements à louer aux Hôpitaux, Casablanca
// Utilise exactement le composant unifié ListingResults (style Telecontact / Pages Jaunes du site)

import type { Metadata } from 'next';
import Link from 'next/link';
import { ListingResults } from '@/components/listings/ListingResults';
import { searchListings } from '@/lib/listingSearch';
import { isOpenNow } from '@/lib/isOpenNow';
import { getMapsLink } from '@/lib/maps';
import { CANONICAL_DOMAIN } from '@/config/seoCategories';
import { MapPin, Layers, CheckCircle2, ExternalLink } from 'lucide-react';

export const revalidate = 1800;

const PAGE_URL = `${CANONICAL_DOMAIN}/quartier-des-hopitaux/appartements-a-louer`;

export const metadata: Metadata = {
  title: {
    absolute: 'Appartements à louer aux Hôpitaux, Casablanca : loyers 2026',
  },
  description:
    'Loyers observés aux Hôpitaux (studio, 1 à 3 chambres), agences du quartier et conseils avant de louer près du CHU Ibn Rochd. Mis à jour le 16/12/2026.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: PAGE_URL,
    title: 'Appartements à louer aux Hôpitaux, Casablanca : loyers 2026',
    description:
      'Loyers observés aux Hôpitaux, agences immobilières du quartier et conseils avant de louer près du CHU Ibn Rochd à Casablanca.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Appartements à louer aux Hôpitaux, Casablanca : loyers 2026',
    description:
      'Guide local des loyers, agences immobilières et conseils avant de louer aux Hôpitaux à Casablanca.',
  },
};

const RENT_RANGES = [
  { type: 'Studio', surface: '30 – 55 m²', range: '5 500 – 8 500 DH/mois', source: 'Housing.place, Trovit, Marocgest, FeelHome' },
  { type: '1 chambre', surface: '50 – 75 m²', range: '7 000 – 7 500 DH/mois', source: 'FeenWay, AlerteImmo, Sakanly' },
  { type: '2 chambres', surface: '75 – 110 m²', range: '6 700 – 8 000 DH/mois', source: 'Alaqar, Marocgest, Neximo' },
  { type: '3 chambres et +', surface: '110 – 160 m²', range: '10 500 – 13 500 DH/mois', source: 'Alaqar, Sakanly, annonces locales' },
];

const PORTALS = [
  { name: 'Mubawab', url: 'https://www.mubawab.ma/fr/sc/appartements-a-louer-casablanca-les-hopitaux' },
  { name: 'Avito', url: 'https://www.avito.ma/fr/casablanca/appartements-%C3%A0_louer' },
  { name: 'Yakeey', url: 'https://yakeey.com/fr-ma/location/casablanca' },
  { name: 'FeenWay', url: 'https://www.feenway.com/fr/location-appartement-les-hopitaux-casablanca' },
  { name: 'Sarouty', url: 'https://www.sarouty.ma/fr/a-louer/appartements/casablanca/' },
];

const FAQ_ITEMS = [
  {
    q: "Quel est le loyer moyen d'un appartement aux Hôpitaux à Casablanca ?",
    a: "Les portails immobiliers affichent un loyer médian observé de 7 400 à 8 000 DH par mois pour un appartement aux Hôpitaux (relevé du 16 décembre 2026 sur FeenWay et AlerteImmo). Selon la surface et l'étage, les loyers s'échelonnent d'environ 5 500 DH pour un studio à plus de 10 500 DH pour un trois-chambres.",
  },
  {
    q: 'Combien coûte un studio à louer aux Hôpitaux ?',
    a: "Un studio à louer aux Hôpitaux démarre autour de 5 500 DH par mois pour les surfaces simples non meublées et peut atteindre 8 500 DH pour un studio meublé récent. La proximité de la Faculté de Médecine (FMPC) et du CHU maintient une forte demande toute l'année.",
  },
  {
    q: "Les Hôpitaux et le 2 Mars, est-ce le même quartier ?",
    a: "Les deux secteurs sont contigus et souvent regroupés dans les annonces sous l'appellation « Les Hôpitaux » ou « 2 Mars – Les Hôpitaux ». Le cœur du Quartier des Hôpitaux entoure le CHU Ibn Rochd et le boulevard Abdelmoumen, tandis que le 2 Mars s'étend immédiatement au sud-est.",
  },
  {
    q: 'Meublé ou non meublé : quelle différence de loyer ?',
    a: "Un appartement meublé coûte généralement 15 % à 30 % plus cher qu'un logement vide comparable aux Hôpitaux, car il inclut l'électroménager, la literie et parfois le Wi-Fi. Pour un séjour médical ou universitaire de quelques mois, consultez nos fiches dédiées aux appartements meublés.",
  },
  {
    q: 'Peut-on louer un appartement aux Hôpitaux sans agence ?',
    a: "Oui, certains propriétaires publient directement sur Avito, Facebook Marketplace ou via le bouche-à-oreille auprès des gardiens d'immeubles (concierges) rue Lavoisier ou autour du boulevard Abdelmoumen. Passer en direct évite les honoraires d'agence, mais exige une vigilance accrue sur le contrat.",
  },
  {
    q: 'Quels documents faut-il préparer pour louer à Casablanca ?',
    a: "Un dossier locatif classique comprend une copie de la CIN (ou passeport et carte de séjour), un justificatif de revenus ou d'activité (attestation de travail, derniers bulletins de paie, ou attestation d'inscription pour un étudiant avec garant) et le dépôt de garantie convenu au bail.",
  },
  {
    q: 'Y a-t-il des frais de syndic en plus du loyer ?',
    a: "Oui, dans la majorité des résidences et immeubles avec ascenseur ou gardiennage du quartier, des frais mensuels de syndic s'ajoutent ou sont inclus selon l'accord écrit dans le bail. Demandez systématiquement le montant exact avant de verser la caution.",
  },
  {
    q: 'Peut-on louer un appartement meublé pour un séjour médical près du CHU Ibn Rochd ?',
    a: "Oui, plusieurs résidences et appartements meublés du secteur proposent des locations de courte ou moyenne durée adaptées aux patients et à leurs familles. Vérifiez l'accès ascenseur, la distance réelle jusqu'au CHU et les conditions d'annulation avant de réserver.",
  },
];

interface Props {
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

export default async function AppartementsALouerCategoryPage({ searchParams }: Props) {
  const params = await searchParams;
  const tri = params.tri || 'pertinence';
  const verifie = params.verifie === '1' || params.verifie === 'true';
  const currentPage = Math.max(1, parseInt(params.page || '1', 10));
  const pageSize = 10;

  const [agencesRes, meublesRes] = await Promise.all([
    searchListings({ slug: 'agences-immobilieres', tri, verifieOnly: verifie, limit: 100 }),
    searchListings({ slug: 'appartements-meubles', tri, verifieOnly: verifie, limit: 100 }),
  ]);

  const seenIds = new Set<string>();
  let rawList = [...agencesRes.listings, ...meublesRes.listings].filter((item) => {
    const id = String(item.id);
    if (seenIds.has(id)) return false;
    seenIds.add(id);
    return true;
  });

  if (params.ouvert === '1') rawList = rawList.filter((l) => isOpenNow(l.horaires) === true);
  if (params.whatsapp === '1') rawList = rawList.filter((l) => Boolean(l.whatsapp));
  if (params.pmr === '1') {
    rawList = rawList.filter((l) => `${l.description || ''} ${l.produitsServices || ''}`.toLowerCase().includes('pmr'));
  }
  if (params.carte === '1') {
    rawList = rawList.filter((l) => `${l.description || ''} ${l.produitsServices || ''}`.toLowerCase().includes('carte'));
  }

  const totalFiltered = rawList.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const paginatedListings = rawList.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Appartements à louer aux Hôpitaux, Casablanca : loyers 2026',
        description:
          'Loyers observés aux Hôpitaux (studio, 1 à 3 chambres), agences du quartier et conseils avant de louer près du CHU Ibn Rochd.',
        inLanguage: 'fr-MA',
        dateModified: '2026-12-16',
        isPartOf: { '@id': `${CANONICAL_DOMAIN}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: CANONICAL_DOMAIN },
          { '@type': 'ListItem', position: 2, name: 'Quartier des Hôpitaux', item: `${CANONICAL_DOMAIN}/annuaire` },
          { '@type': 'ListItem', position: 3, name: 'Appartements à louer', item: PAGE_URL },
        ],
      },
      ...(paginatedListings.length > 0
        ? [
            {
              '@type': 'ItemList',
              itemListElement: paginatedListings.map((item, index) => ({
                '@type': 'ListItem',
                position: (currentPage - 1) * pageSize + index + 1,
                item: {
                  '@type': 'RealEstateAgent',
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
                  ...(item.telephone ? { telephone: item.telephone } : {}),
                  url: `${CANONICAL_DOMAIN}/fiche/${item.slug}`,
                },
              })),
            },
          ]
        : []),
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  const topIntroElement = (
    <div>
      <div className="d-flex align-items-center gap-2 mb-2 text-primary">
        <MapPin size={18} style={{ color: '#0c4891' }} />
        <span className="fw-semibold small text-uppercase tracking-wider" style={{ color: '#0c4891' }}>
          Guide Local &amp; Annuaire Officiel · Mis à jour le 16 décembre 2026
        </span>
      </div>
      <p className="text-secondary mb-3" data-seo-intro="true" style={{ lineHeight: '1.75', fontSize: '0.95rem' }}>
        Aux Hôpitaux, un appartement à louer coûte en général entre <strong>7 000 et 8 000 DH par mois</strong> :
        FeenWay et AlerteImmo affichent un loyer médian de 7 400 à 8 000 DH (décembre 2026). Un studio démarre vers
        5 500 DH ; un trois-chambres dépasse souvent 10 000 DH. Cette page ne publie pas d&apos;annonces directes : elle
        rassemble les repères de loyers, les agences immobilières du quartier et les liens vers les portails.
      </p>

      <div className="pt-2 border-top mb-3">
        <div className="d-flex align-items-center gap-2 mb-2">
          <Layers size={15} className="text-muted" />
          <span className="small fw-bold text-dark">Types de biens &amp; loyers observés au quartier :</span>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {RENT_RANGES.map((r) => (
            <span
              key={r.type}
              className="badge bg-light text-dark border px-2 py-1 fw-normal"
              style={{ fontSize: '0.8rem', borderColor: '#e2e8f0' }}
            >
              <CheckCircle2 size={12} className="text-success me-1 d-inline" />
              {r.type} : {r.range}
            </span>
          ))}
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 align-items-center">
        <span className="small fw-semibold text-dark">Comparer les annonces :</span>
        {PORTALS.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
            style={{ fontSize: '0.78rem' }}
          >
            {p.name} <ExternalLink size={12} />
          </a>
        ))}
      </div>
    </div>
  );

  const seoBottomBlock = (
    <div className="d-flex flex-column gap-4">
      <div>
        <h2 className="fw-bold fs-5 mb-2 text-dark">Quel est le loyer d&apos;un appartement aux Hôpitaux ?</h2>
        <div className="table-responsive">
          <table className="table table-sm table-bordered align-middle mb-1">
            <thead className="table-light">
              <tr>
                <th>Type de bien</th>
                <th>Surface</th>
                <th>Fourchette observée (16/12/2026)</th>
                <th>Sources</th>
              </tr>
            </thead>
            <tbody>
              {RENT_RANGES.map((row) => (
                <tr key={row.type}>
                  <td className="fw-semibold text-dark">{row.type}</td>
                  <td className="text-secondary small">{row.surface}</td>
                  <td className="fw-bold text-success small">{row.range}</td>
                  <td className="text-muted small">{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="fw-bold fs-5 mb-2 text-dark">Que recouvre « Les Hôpitaux » ? Rues et repères</h2>
        <p className="text-secondary small line-height-lg mb-2">
          Dans les annonces immobilières à Casablanca, <strong>« Les Hôpitaux »</strong> ou{' '}
          <strong>« Quartier des Hôpitaux »</strong> désigne la zone centrale autour du CHU Ibn Rochd et de la
          Faculté de Médecine (FMPC) : rue Lavoisier, rue Mouaffak Eddine, rue d&apos;Alger, boulevard Abdelmoumen et
          boulevard du 2 Mars.
        </p>
        <p className="text-secondary small line-height-lg mb-0">
          Liens utiles du quartier :{' '}
          <Link href="/quartier-des-hopitaux/agences-immobilieres" className="text-decoration-none fw-semibold">
            Agences immobilières
          </Link>{' '}
          ·{' '}
          <Link href="/quartier-des-hopitaux/appartements-meubles" className="text-decoration-none fw-semibold">
            Appartements meublés
          </Link>{' '}
          ·{' '}
          <Link href="/pharmacies-de-garde" className="text-decoration-none fw-semibold">
            Pharmacies de garde
          </Link>{' '}
          ·{' '}
          <Link href="/immobilier" className="text-decoration-none fw-semibold">
            Hub Immobilier
          </Link>
          .
        </p>
      </div>

      <div>
        <h2 className="fw-bold fs-5 mb-2 text-dark">5 vérifications avant de louer un appartement</h2>
        <ol className="text-secondary small ps-3 mb-0 d-flex flex-column gap-1">
          <li><strong>Visite physique :</strong> testez la pression d&apos;eau, l&apos;isolation phonique et l&apos;ascenseur.</li>
          <li><strong>Charges et syndic :</strong> vérifiez par écrit si le syndic mensuel est inclus dans le loyer.</li>
          <li><strong>État des lieux :</strong> rédigez un constat daté avec photos et relevés des compteurs.</li>
          <li><strong>Contrat et caution :</strong> exigez un bail écrit légalisé précisant durée et préavis.</li>
          <li><strong>Quittances :</strong> réglez par virement ou demandez une quittance signée à chaque paiement.</li>
        </ol>
      </div>

      <div>
        <h2 className="fw-bold fs-5 mb-3 text-dark">Questions fréquentes sur la location aux Hôpitaux</h2>
        <div className="d-flex flex-column gap-3">
          {FAQ_ITEMS.map((item) => (
            <div key={item.q} className="border-bottom pb-2">
              <h3 className="fs-6 fw-bold text-dark mb-1">{item.q}</h3>
              <p className="text-secondary small mb-0">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-muted small mb-0">
        <strong>Sources et méthode :</strong> loyers observés le 16/12/2026 sur FeenWay, AlerteImmo, Alaqar, Sakanly,
        Marocgest, Housing.place, Trovit et Neximo. Données indicatives à confirmer auprès du bailleur ou de
        l&apos;agence.
      </p>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ListingResults
        activiteLabel="Appartements à louer"
        totalCount={totalFiltered}
        listings={paginatedListings}
        categorySlug="agences-immobilieres"
        currentPage={currentPage}
        totalPages={totalPages}
        customH1="Appartements à louer aux Hôpitaux, Casablanca"
        topIntro={topIntroElement}
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Quartier des Hôpitaux', href: '/annuaire' },
          { label: 'Appartements à louer' },
        ]}
        promoBanner={{
          titre: 'Vous êtes agence immobilière ou propriétaire aux Hôpitaux ?',
          sousTitre: 'Référencez votre agence dans notre annuaire local autour du CHU Ibn Rochd.',
          lien: '/offres-professionnels',
          boutonTexte: 'Valoriser ma fiche Pro',
          visible: true,
        }}
        seoText={seoBottomBlock}
      />
    </>
  );
}

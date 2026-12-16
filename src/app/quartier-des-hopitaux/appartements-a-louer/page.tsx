import type { Metadata } from 'next';
import Link from 'next/link';
import { getFiches } from '@/lib/api';
import { CANONICAL_DOMAIN } from '@/config/seoCategories';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import {
  MapPin,
  Building2,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  HelpCircle,
  BookOpen,
  Compass,
  FileCheck2,
  Stethoscope,
} from 'lucide-react';

export const revalidate = 3600;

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
    type: 'article',
    locale: 'fr_MA',
    url: PAGE_URL,
    title: 'Appartements à louer aux Hôpitaux, Casablanca : loyers 2026',
    description:
      'Loyers observés aux Hôpitaux, agences immobilières du quartier et checklist locataire près du CHU Ibn Rochd à Casablanca.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Appartements à louer aux Hôpitaux, Casablanca : loyers 2026',
    description:
      'Guide local des loyers, agences immobilières et conseils avant de louer aux Hôpitaux à Casablanca.',
  },
};

const RENT_RANGES = [
  {
    type: 'Studio',
    surface: '30 – 55 m²',
    range: '5 500 – 8 500 DH/mois',
    source: 'Housing.place, Trovit, Marocgest, FeelHome',
    date: '16/12/2026',
  },
  {
    type: 'Appartement 1 chambre',
    surface: '50 – 75 m²',
    range: '7 000 – 7 500 DH/mois',
    source: 'FeenWay, AlerteImmo, Sakanly',
    date: '16/12/2026',
  },
  {
    type: 'Appartement 2 chambres',
    surface: '75 – 110 m²',
    range: '6 700 – 8 000 DH/mois',
    source: 'Alaqar, Marocgest, Neximo',
    date: '16/12/2026',
  },
  {
    type: 'Appartement 3 chambres et +',
    surface: '110 – 160 m²',
    range: '10 500 – 13 500 DH/mois',
    source: 'Alaqar, Sakanly, annonces locales',
    date: '16/12/2026',
  },
];

const PORTALS = [
  {
    name: 'Mubawab',
    desc: 'Portail national avec filtres par quartier (Les Hôpitaux / 2 Mars) et surface.',
    url: 'https://www.mubawab.ma/fr/sc/appartements-a-louer-casablanca-les-hopitaux',
  },
  {
    name: 'Avito',
    desc: 'Annonces d’agences et de particuliers à particulier sur Casablanca.',
    url: 'https://www.avito.ma/fr/casablanca/appartements-%C3%A0_louer',
  },
  {
    name: 'Yakeey',
    desc: 'Annonces accompagnées par des conseillers immobiliers à Casablanca.',
    url: 'https://yakeey.com/fr-ma/location/casablanca',
  },
  {
    name: 'FeenWay',
    desc: 'Estimation et loyer médian observé à 7 400 – 7 500 DH sur Les Hôpitaux.',
    url: 'https://www.feenway.com/fr/location-appartement-les-hopitaux-casablanca',
  },
  {
    name: 'Sarouty',
    desc: 'Sélection d’appartements vides et meublés autour du boulevard Abdelmoumen.',
    url: 'https://www.sarouty.ma/fr/a-louer/appartements/casablanca/',
  },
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

export default async function AppartementsALouerPage() {
  const agenciesRes = await getFiches({ category: 'agences-immobilieres', per_page: '12' });
  const agencies = agenciesRes?.data || [];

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
          { '@type': 'ListItem', position: 2, name: 'Immobilier', item: `${CANONICAL_DOMAIN}/immobilier` },
          { '@type': 'ListItem', position: 3, name: 'Appartements à louer aux Hôpitaux', item: PAGE_URL },
        ],
      },
      ...(agencies.length > 0
        ? [
            {
              '@type': 'ItemList',
              name: 'Agences immobilières au Quartier des Hôpitaux',
              itemListElement: agencies.map((a, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'RealEstateAgent',
                  name: a.name,
                  url: `${CANONICAL_DOMAIN}/fiche/${a.slug}`,
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: a.address,
                    addressLocality: 'Casablanca',
                    addressCountry: 'MA',
                  },
                  ...(a.contact?.phone ? { telephone: a.contact.phone } : {}),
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
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="bg-light min-vh-100 py-4 py-md-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <div className="container" style={{ maxWidth: '1040px' }}>
        {/* Fil d'Ariane */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small mb-0">
            <li className="breadcrumb-item">
              <Link href="/" className="text-decoration-none">Accueil</Link>
            </li>
            <li className="breadcrumb-item">
              <Link href="/immobilier" className="text-decoration-none">Immobilier</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Appartements à louer aux Hôpitaux
            </li>
          </ol>
        </nav>

        {/* Section 1 : H1 + Réponse directe AEO + CTA */}
        <section className="card border-0 shadow-sm rounded-4 p-4 p-md-5 mb-4 bg-white">
          <span className="badge bg-warning text-dark fw-semibold align-self-start mb-3 px-3 py-2">
            Guide local · Mis à jour le 16 décembre 2026
          </span>
          <h1 className="fw-bold text-dark mb-2" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
            Appartements à louer aux Hôpitaux, Casablanca
          </h1>
          <p className="text-secondary mb-3">
            Loyers observés, agences du quartier et conseils avant de visiter, autour du CHU Ibn Rochd.
          </p>

          <div className="p-3 p-md-4 rounded-3 mb-4" style={{ background: '#fffbeb', borderLeft: '4px solid #ffce00' }}>
            <p className="mb-0 text-dark fw-medium" style={{ lineHeight: 1.65 }}>
              Aux Hôpitaux, un appartement à louer coûte en général entre <strong>7 000 et 8 000 DH par mois</strong> :
              FeenWay et AlerteImmo affichent un loyer médian de 7 400 à 8 000 DH (décembre 2026). Un studio démarre vers
              5 500 DH ; un trois-chambres dépasse souvent 10 000 DH.
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-3">
            <a href="#agences-quartier" className="btn btn-dark fw-semibold px-4 py-2">
              Voir les agences référencées aux Hôpitaux
            </a>
            <a href="#trouver-appartement" className="btn btn-warning fw-semibold px-4 py-2 text-dark">
              Comparer les annonces sur Mubawab, Avito et Yakeey
            </a>
            <a
              href={getWhatsAppUrl('Bonjour, je cherche un appartement à louer au Quartier des Hôpitaux à Casablanca.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-success fw-semibold px-4 py-2 d-inline-flex align-items-center gap-2"
            >
              <MessageCircle size={17} />
              Contacter sur WhatsApp
            </a>
          </div>

          <p className="small text-muted mb-0">
            Prix observés le 16/12/2026 sur 6 portails — sources listées en bas de page. Cette page ne publie pas
            d&apos;annonces directes : elle vous oriente vers les portails et les agences du quartier.
          </p>
        </section>

        {/* Section 2 : Tableau des loyers */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3">Quel est le loyer d&apos;un appartement aux Hôpitaux ?</h2>
          <p className="text-secondary mb-3">
            Les fourchettes ci-dessous reflètent les loyers affichés sur les portails immobiliers pour le secteur
            Les Hôpitaux / Quartier des Hôpitaux à Casablanca. Les montants varient selon l&apos;état du bien,
            l&apos;étage, la présence d&apos;un ascenseur, d&apos;un parking et l&apos;ameublement.
          </p>
          <div className="table-responsive">
            <table className="table table-bordered align-middle mb-2">
              <thead className="table-light">
                <tr>
                  <th>Type de bien</th>
                  <th>Surface indicative</th>
                  <th>Fourchette observée</th>
                  <th>Sources relevées</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {RENT_RANGES.map((row) => (
                  <tr key={row.type}>
                    <td className="fw-semibold text-dark">{row.type}</td>
                    <td className="text-secondary">{row.surface}</td>
                    <td className="fw-bold text-success">{row.range}</td>
                    <td className="small text-secondary">{row.source}</td>
                    <td className="small text-muted">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small text-muted mb-0">
            Note : les charges de syndic (souvent autour de 200 à 350 DH/mois selon les résidences avec ascenseur ou
            gardiennage) peuvent s&apos;ajouter au loyer mensuel.
          </p>
        </section>

        {/* Section 3 : Où trouver un appartement */}
        <section id="trouver-appartement" className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3">
            Où trouver un appartement à louer aux Hôpitaux près du CHU Ibn Rochd ?
          </h2>
          <p className="text-secondary mb-3">
            Pour trouver rapidement un logement disponible dans le quartier, trois voies complémentaires permettent de
            couvrir l&apos;ensemble du marché local :
          </p>
          <div className="row g-3 mb-3">
            {PORTALS.map((p) => (
              <div key={p.name} className="col-md-6">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="d-block p-3 border rounded-3 text-decoration-none bg-light h-100"
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-bold text-dark">{p.name}</span>
                    <ExternalLink size={15} className="text-secondary" />
                  </div>
                  <p className="small text-secondary mb-0">{p.desc}</p>
                </a>
              </div>
            ))}
          </div>
          <p className="small text-secondary mb-0">
            En complément des portails, les agences immobilières installées sur place et les contacts directs via les
            conciergeries d&apos;immeubles permettent souvent d&apos;accéder à des appartements qui viennent d&apos;être
            libérés avant leur mise en ligne.
          </p>
        </section>

        {/* Section 4 : Agences du quartier (données dynamiques API) */}
        {agencies.length > 0 && (
          <section id="agences-quartier" className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h2 className="fs-4 fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                <Building2 size={22} className="text-warning" />
                Agences immobilières du quartier des Hôpitaux
              </h2>
              <Link href="/quartier-des-hopitaux/agences-immobilieres" className="small fw-semibold text-decoration-none">
                Toutes les agences →
              </Link>
            </div>
            <p className="text-secondary small mb-3">
              Notre annuaire référence les agences immobilières du Quartier des Hôpitaux autour du CHU Ibn Rochd :
            </p>
            <div className="row g-3">
              {agencies.map((ag) => (
                <div key={ag.id} className="col-md-6">
                  <div className="border rounded-3 p-3 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <h3 className="fs-6 fw-bold text-dark mb-1">
                        <Link href={`/fiche/${ag.slug}`} className="text-dark text-decoration-none">
                          {ag.name}
                        </Link>
                      </h3>
                      <p className="small text-secondary mb-2 d-flex align-items-start gap-1">
                        <MapPin size={14} className="mt-1 flex-shrink-0 text-muted" />
                        <span>{ag.address}</span>
                      </p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                      <span className="small text-muted">{ag.quartier || 'Quartier des Hôpitaux'}</span>
                      <Link href={`/fiche/${ag.slug}`} className="btn btn-sm btn-warning fw-semibold text-dark">
                        Voir la fiche
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 5 : Studio, 1, 2 ou 3 chambres */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3">Studio, 1, 2 ou 3 chambres : quel appartement choisir ?</h2>
          <div className="row g-3">
            <div className="col-md-6">
              <h3 className="fs-6 fw-bold text-dark mb-2">Studio à louer aux Hôpitaux</h3>
              <p className="small text-secondary mb-0">
                Idéal pour les étudiants de la Faculté de Médecine et de Pharmacie (FMPC), les internes ou les jeunes
                actifs souhaitant rejoindre le tramway à pied. Les studios proches du boulevard Abdelmoumen partent vite
                entre septembre et novembre : prévoyez un dossier prêt le jour de la visite.
              </p>
            </div>
            <div className="col-md-6">
              <h3 className="fs-6 fw-bold text-dark mb-2">Appartement meublé ou vide ?</h3>
              <p className="small text-secondary mb-2">
                Un logement vide convient aux baux de longue durée (1 an et plus) et offre le meilleur rapport surface/loyer.
                Pour un séjour médical, un stage hospitalier ou une installation temporaire, privilégiez un logement équipé.
              </p>
              <Link href="/quartier-des-hopitaux/appartements-meubles" className="small fw-semibold text-decoration-none">
                Consulter les appartements meublés du quartier →
              </Link>
            </div>
          </div>
        </section>

        {/* Section 6 : Que recouvre Les Hôpitaux */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <Compass size={22} className="text-warning" />
            Que recouvre « Les Hôpitaux » ? Rues et repères
          </h2>
          <p className="text-secondary mb-2">
            Dans les annonces immobilières à Casablanca, l&apos;appellation <strong>« Les Hôpitaux »</strong> ou{' '}
            <strong>« Quartier des Hôpitaux »</strong> désigne la zone centrale située autour du CHU Ibn Rochd et de la
            Faculté de Médecine. Les rues les plus citées incluent la rue Lavoisier, la rue Mouaffak Eddine, la rue
            d&apos;Alger et les artères donnant sur le boulevard Abdelmoumen et le boulevard du 2 Mars.
          </p>
          <p className="text-secondary mb-0">
            Certaines plateformes regroupent les biens limitrophes sous « 2 Mars – Les Hôpitaux » ou « Derb Sultan » :
            vérifiez toujours la rue exacte sur la carte avant de vous déplacer pour une visite.
          </p>
        </section>

        {/* Section 7 : Vivre aux Hôpitaux */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <Stethoscope size={22} className="text-warning" />
            Vivre aux Hôpitaux : santé, études, transports
          </h2>
          <div className="row g-3">
            <div className="col-md-4">
              <h3 className="fs-6 fw-bold text-dark mb-1">Cliniques et pharmacies de garde</h3>
              <p className="small text-secondary mb-2">
                Le secteur concentre cliniques pluridisciplinaires, cabinets médicaux, laboratoires d&apos;analyses et
                officines de garde accessibles 24h/24.
              </p>
              <Link href="/pharmacies-de-garde" className="small fw-semibold text-decoration-none">
                Pharmacies de garde →
              </Link>
            </div>
            <div className="col-md-4">
              <h3 className="fs-6 fw-bold text-dark mb-1">Facultés et campus (FMPC)</h3>
              <p className="small text-secondary mb-2">
                La Faculté de Médecine et de Pharmacie de Casablanca (FMPC) et la Faculté de Médecine Dentaire attirent
                chaque année plusieurs milliers d&apos;étudiants et résidents.
              </p>
              <Link href="/fiche/faculte-de-medecine-et-de-pharmacie-de-casablanca-fmpc" className="small fw-semibold text-decoration-none">
                Fiche FMPC →
              </Link>
            </div>
            <div className="col-md-4">
              <h3 className="fs-6 fw-bold text-dark mb-1">Tramway et axes majeurs</h3>
              <p className="small text-secondary mb-0">
                Le quartier est desservi par le tramway (axe boulevard Abdelmoumen) et relié directement à Maârif,
                Gauthier et au centre-ville, tout en restant à quelques minutes des grands axes routiers.
              </p>
            </div>
          </div>
        </section>

        {/* Section 8 : 5 vérifications avant de louer */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <FileCheck2 size={22} className="text-warning" />
            5 vérifications avant de louer un appartement
          </h2>
          <div className="row g-3">
            <div className="col-md-6">
              <h3 className="fs-6 fw-bold text-dark mb-1">1. Visite physique et environnement</h3>
              <p className="small text-secondary mb-0">
                Testez la pression d&apos;eau, l&apos;isolation phonique (boulevards passants), la luminosité et le
                fonctionnement de l&apos;ascenseur aux heures de pointe.
              </p>
            </div>
            <div className="col-md-6">
              <h3 className="fs-6 fw-bold text-dark mb-1">2. Charges de copropriété et syndic</h3>
              <p className="small text-secondary mb-0">
                Confirmez par écrit si les frais mensuels de syndic, l&apos;eau et le gardiennage sont inclus dans le
                loyer ou facturés en supplément.
              </p>
            </div>
            <div className="col-md-6">
              <h3 className="fs-6 fw-bold text-dark mb-1">3. État des lieux détaillé</h3>
              <p className="small text-secondary mb-0">
                Rédigez un état des lieux daté et photographié à l&apos;entrée (peinture, menuiserie, sanitaires,
                compteurs d&apos;eau et d&apos;électricité) pour protéger votre caution à la sortie.
              </p>
            </div>
            <div className="col-md-6">
              <h3 className="fs-6 fw-bold text-dark mb-1">4. Contrat de bail et caution</h3>
              <p className="small text-secondary mb-0">
                Exigez un contrat écrit légalisé précisant l&apos;identité du bailleur, la durée, le montant du dépôt de
                garantie et les modalités de préavis avant tout versement.
              </p>
            </div>
            <div className="col-12">
              <h3 className="fs-6 fw-bold text-dark mb-1">5. Paiement traçable et quittances</h3>
              <p className="small text-secondary mb-0">
                Privilégiez un virement bancaire ou exigez systématiquement une quittance signée à chaque règlement de
                loyer et lors de la remise de la caution.
              </p>
            </div>
          </div>
        </section>

        {/* Section 9 : FAQ visible (alignée 100% avec FAQPage JSON-LD) */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
            <HelpCircle size={22} className="text-warning" />
            Questions fréquentes sur la location aux Hôpitaux
          </h2>
          <div className="d-flex flex-column gap-3">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="border-bottom pb-3">
                <h3 className="fs-6 fw-bold text-dark mb-1">{item.q}</h3>
                <p className="small text-secondary mb-0" style={{ lineHeight: 1.6 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 10 : Sources et méthode */}
        <section className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
          <h2 className="fs-5 fw-bold text-dark mb-2 d-flex align-items-center gap-2">
            <BookOpen size={20} className="text-warning" />
            Sources et méthode
          </h2>
          <p className="small text-secondary mb-0" style={{ lineHeight: 1.65 }}>
            Les fourchettes de loyers présentées sur cette page ont été relevées le <strong>16 décembre 2026</strong>{' '}
            à partir des annonces publiques et indices affichés sur FeenWay, AlerteImmo, Alaqar, Sakanly, Marocgest,
            Housing.place, Trovit et Neximo pour la zone Les Hôpitaux / Quartier des Hôpitaux (Casablanca). Elles
            constituent un repère indicatif et ne remplacent pas un devis ou un bail signé avec le propriétaire ou
            l&apos;agence.
          </p>
        </section>

        {/* Section 11 : CTA Pro */}
        <section className="card border-0 shadow-sm rounded-4 p-4 bg-dark text-white">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <h2 className="fs-5 fw-bold mb-1">Vous êtes agence ou propriétaire aux Hôpitaux ?</h2>
              <p className="small text-white-50 mb-0">
                Référencez votre agence immobilière ou vos services dans l&apos;annuaire du Quartier des Hôpitaux.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Link href="/espace-pro/annoncer" className="btn btn-warning fw-semibold text-dark">
                Annoncer sur l&apos;annuaire
              </Link>
              <Link href="/ajouter-fiche" className="btn btn-outline-light fw-semibold">
                Ajouter une fiche
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

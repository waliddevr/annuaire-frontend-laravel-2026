// src/components/home/CategoryGridYP.tsx
// Grille de 12 groupes de catégories — Style Yellow Pages Australia
// Cartes blanches bordées, icônes jaunes #ffce00, liens bleus #1976d2, fond section #f5f5f5

import Link from 'next/link';
import {
  Stethoscope,
  Building2,
  Pill,
  Activity,
  Smile,
  Heart,
  Scale,
  Briefcase,
  Utensils,
  ShoppingBag,
  Car,
  Hotel,
  ArrowRight,
} from 'lucide-react';

interface CategoryGroup {
  id: string;
  title: string;
  href: string;
  icon: React.ReactNode;
  subCategories: { name: string; href: string }[];
  countLabel: string;
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: 'sante-medical',
    title: 'Santé & Médical',
    href: '/quartier-des-hopitaux/sante-medical',
    icon: <Stethoscope size={22} className="text-warning" />,
    subCategories: [
      { name: 'Médecins spécialistes', href: '/quartier-des-hopitaux/medecins' },
      { name: 'Cardiologues', href: '/recherche?q=Cardiologue' },
      { name: 'Gynécologues & Obstétrique', href: '/quartier-des-hopitaux/gynecologie-obstetrique-fertilite' },
      { name: 'Pédiatres', href: '/recherche?q=Pédiatre' },
      { name: 'Dermatologues', href: '/recherche?q=Dermatologue' },
    ],
    countLabel: 'Voir tous les praticiens',
  },
  {
    id: 'cliniques',
    title: 'Cliniques & Centres Spécialisés',
    href: '/quartier-des-hopitaux/cliniques',
    icon: <Building2 size={22} className="text-warning" />,
    subCategories: [
      { name: 'Cliniques médico-chirurgicales', href: '/quartier-des-hopitaux/cliniques' },
      { name: 'Centres d’oncologie', href: '/quartier-des-hopitaux/oncologie' },
      { name: 'Maternités du quartier', href: '/quartier-des-hopitaux/maternites' },
      { name: 'Polycliniques 24h', href: '/quartier-des-hopitaux/cliniques' },
    ],
    countLabel: 'Voir toutes les cliniques',
  },
  {
    id: 'pharmacie-urgences',
    title: 'Pharmacie & Soins d’Urgence',
    href: '/pharmacies-de-garde',
    icon: <Pill size={22} className="text-warning" />,
    subCategories: [
      { name: 'Pharmacies de garde 24h/24', href: '/pharmacies-de-garde' },
      { name: 'Officines du quartier', href: '/quartier-des-hopitaux/pharmacies' },
      { name: 'Urgences médicales SAMU & 15', href: '/sante/urgences' },
      { name: 'Ambulances sanitaires', href: '/quartier-des-hopitaux/ambulances' },
    ],
    countLabel: 'Voir les pharmacies de garde',
  },
  {
    id: 'imagerie-diagnostic',
    title: 'Imagerie & Diagnostic',
    href: '/quartier-des-hopitaux/radiologie',
    icon: <Activity size={22} className="text-warning" />,
    subCategories: [
      { name: 'Centres de radiologie', href: '/quartier-des-hopitaux/radiologie' },
      { name: 'IRM & Scanner', href: '/recherche?q=Scanner+IRM' },
      { name: 'Laboratoires d’analyses médicales', href: '/quartier-des-hopitaux/laboratoires-analyses' },
      { name: 'Échographie & Mammographie', href: '/recherche?q=Échographie' },
    ],
    countLabel: 'Voir les centres d’imagerie',
  },
  {
    id: 'dentaire-optique',
    title: 'Soins Dentaires & Optique',
    href: '/quartier-des-hopitaux/dentistes',
    icon: <Smile size={22} className="text-warning" />,
    subCategories: [
      { name: 'Chirurgiens-dentistes', href: '/quartier-des-hopitaux/dentistes' },
      { name: 'Orthodontie & Blanchiment', href: '/recherche?q=Orthodontie' },
      { name: 'Opticiens & Lunetterie', href: '/quartier-des-hopitaux/opticiens' },
      { name: 'Centres d’audition', href: '/recherche?q=Audio' },
    ],
    countLabel: 'Voir les dentistes & opticiens',
  },
  {
    id: 'reeducation-bien-etre',
    title: 'Rééducation & Bien-Être',
    href: '/quartier-des-hopitaux/beaute-bien-etre',
    icon: <Heart size={22} className="text-warning" />,
    subCategories: [
      { name: 'Kinésithérapie & Physiothérapie', href: '/quartier-des-hopitaux/kinesitherapie' },
      { name: 'Ostéopathie', href: '/recherche?q=Ostéopathe' },
      { name: 'Centres de remise en forme', href: '/quartier-des-hopitaux/beaute-bien-etre' },
      { name: 'Spas & Soins relaxants', href: '/quartier-des-hopitaux/beaute-bien-etre' },
    ],
    countLabel: 'Voir rééducation & bien-être',
  },
  {
    id: 'juridique-comptable',
    title: 'Services Juridiques & Comptables',
    href: '/quartier-des-hopitaux/avocats-juridique',
    icon: <Scale size={22} className="text-warning" />,
    subCategories: [
      { name: 'Avocats au barreau de Casablanca', href: '/quartier-des-hopitaux/avocats-juridique' },
      { name: 'Cabinets de notaires', href: '/recherche?q=Notaire' },
      { name: 'Experts-comptables & Fiduciaires', href: '/quartier-des-hopitaux/avocats-juridique' },
      { name: 'Conseil fiscal & juridique', href: '/quartier-des-hopitaux/avocats-juridique' },
    ],
    countLabel: 'Voir les services juridiques',
  },
  {
    id: 'banques-immobilier',
    title: 'Banques, Assurances & Immobilier',
    href: '/quartier-des-hopitaux/entreprises-b2b',
    icon: <Briefcase size={22} className="text-warning" />,
    subCategories: [
      { name: 'Agences bancaires', href: '/recherche?q=Banque' },
      { name: 'Courtiers en assurances', href: '/recherche?q=Assurance' },
      { name: 'Agences immobilières', href: '/quartier-des-hopitaux/entreprises-b2b' },
      { name: 'Cabinets de gestion de patrimoine', href: '/quartier-des-hopitaux/entreprises-b2b' },
    ],
    countLabel: 'Voir banques & immobilier',
  },
  {
    id: 'restaurants-cafes',
    title: 'Restaurants & Cafés',
    href: '/quartier-des-hopitaux/restauration',
    icon: <Utensils size={22} className="text-warning" />,
    subCategories: [
      { name: 'Restaurants traditionnels & modernes', href: '/quartier-des-hopitaux/restauration' },
      { name: 'Cafés & Salons de thé', href: '/quartier-des-hopitaux/restauration' },
      { name: 'Snacks & Restauration rapide', href: '/quartier-des-hopitaux/restauration' },
      { name: 'Boulangeries & Pâtisseries', href: '/recherche?q=Boulangerie' },
    ],
    countLabel: 'Voir restaurants & cafés',
  },
  {
    id: 'commerces-alimentation',
    title: 'Commerces & Alimentation',
    href: '/quartier-des-hopitaux/commerces-shopping',
    icon: <ShoppingBag size={22} className="text-warning" />,
    subCategories: [
      { name: 'Supermarchés & Épiceries fines', href: '/quartier-des-hopitaux/commerces-shopping' },
      { name: 'Parapharmacies & Cosmétique', href: '/quartier-des-hopitaux/commerces-shopping' },
      { name: 'Boutiques de proximité', href: '/quartier-des-hopitaux/commerces-shopping' },
      { name: 'Pressings & Blanchisseries', href: '/recherche?q=Pressing' },
    ],
    countLabel: 'Voir commerces & shopping',
  },
  {
    id: 'automobile-transport',
    title: 'Automobile & Transport',
    href: '/quartier-des-hopitaux/auto-transport',
    icon: <Car size={22} className="text-warning" />,
    subCategories: [
      { name: 'Garages & Réparation automobile', href: '/quartier-des-hopitaux/auto-transport' },
      { name: 'Location de voitures', href: '/recherche?q=Location+voiture' },
      { name: 'Stations-service & Lavage', href: '/quartier-des-hopitaux/auto-transport' },
      { name: 'Parkings & Stationnement CHU', href: '/quartier-des-hopitaux/auto-transport' },
    ],
    countLabel: 'Voir auto & transports',
  },
  {
    id: 'hotellerie-hebergement',
    title: 'Hôtellerie & Hébergement',
    href: '/quartier-des-hopitaux/hebergement',
    icon: <Hotel size={22} className="text-warning" />,
    subCategories: [
      { name: 'Hôtels proches du CHU Ibn Rochd', href: '/quartier-des-hopitaux/hebergement' },
      { name: 'Appart-hôtels & Résidences', href: '/quartier-des-hopitaux/hebergement' },
      { name: 'Hébergements de convalescence', href: '/quartier-des-hopitaux/hebergement' },
      { name: 'Chambres d’hôtes & Séjours courts', href: '/quartier-des-hopitaux/hebergement' },
    ],
    countLabel: 'Voir hôtels & hébergements',
  },
];

export function CategoryGridYP() {
  return (
    <section
      className="yp-categories-section"
      style={{
        backgroundColor: '#f5f5f5',
        padding: '64px 0',
        width: '100%',
      }}
      aria-label="Catégories professionnelles du Quartier des Hôpitaux"
    >
      <div style={{ maxWidth: '1248px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h2
            style={{
              fontSize: '30px',
              fontWeight: 700,
              color: '#222222',
              marginBottom: '10px',
              fontFamily: 'helvetica, arial, sans-serif',
            }}
          >
            Explorez les professionnels par catégorie
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: '#555555',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.5,
            }}
          >
            Trouvez rapidement le praticien, la clinique, l&apos;officine ou le commerce adapté à votre besoin au Quartier des Hôpitaux, Casablanca.
          </p>
        </div>

        {/* Grille 12 catégories Style Yellow Pages Australia */}
        <div className="categoryGrid" style={{ margin: 0, padding: 0 }}>
          {CATEGORY_GROUPS.map((group) => (
            <div key={group.id} className="categoryCard">
              <h3>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    backgroundColor: '#fff7d1',
                    color: '#d4a000',
                  }}
                >
                  {group.icon}
                </span>
                <span>{group.title}</span>
              </h3>

              <ul>
                {group.subCategories.map((sub) => (
                  <li key={sub.name}>
                    <Link href={sub.href}>{sub.name}</Link>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
                <Link
                  href={group.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#1976d2',
                    fontWeight: 700,
                    fontSize: '13px',
                    textDecoration: 'none',
                  }}
                >
                  <span>{group.countLabel}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

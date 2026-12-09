# Agent SEO — quartierdeshopitaux.ma

## Projet
- **Repo** : `waliddevr/annuaire-frontend-laravel-2026`
- **Stack** : Next.js 16 App Router + API REST Laravel (annuaire-backoffice-laravel)
- **URL** : https://quartierdeshopitaux.ma
- **API** : configurée via `NEXT_PUBLIC_API_URL` dans `.env.local`
- **Type** : Annuaire local gratuit — Quartier des Hôpitaux, Casablanca
- **Catégories** : Santé (médecins, pharmacies, cliniques), artisans, commerces, restauration, hébergement
- **WhatsApp** : +212 661 934 524

## Source de vérité SEO
Lis `seo-data/latest.json` (Search Console + GA4).
Si le fichier a plus de 7 jours, relance :
```bash
node --env-file=.env.local scripts/seo-report.mjs
```

## Architecture du projet

```text
annuaire-frontend-laravel-2026/
├── src/
│   └── app/               ← Next.js App Router (pages, layout, metadata)
├── public/                ← assets statiques
├── data/                  ← données statiques
├── scripts/
│   └── seo-report.mjs     ← collecte GSC + GA4
├── seo-data/
│   └── latest.json        ← rapport SEO généré
├── .env.local             ← credentials (NE JAMAIS MODIFIER)
├── .env.example
├── AGENTS.md              ← ce fichier
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Pages clés
| Route | Description |
|-------|------------|
| `/` | Accueil |
| `/annuaire` | Annuaire des professionnels (données API Laravel) |
| `/pharmacies-de-garde` | Pharmacies de garde |
| `/offres-professionnels` | Offres de visibilité pour les pros |
| `/blog` | Articles |
| `/contact` | Contact |
| `/bourse-de-casablanca` | Données bourse |
| `/meteo` | Météo locale |
| `/horaires-prieres` | Horaires de prière |

## Ce que tu dois détecter

### Indexation (GSC)
1. Pages « Explorée, actuellement non indexée » ou « Détectée, non indexée »
2. Pages avec `noindex` involontaire (vérifier meta robots dans les layouts Next.js)
3. Pages dans le sitemap.xml qui ne retournent pas 200
4. Incohérence canonical / sitemap / og:url

### Performances (GSC)
5. Pages avec impressions élevées mais CTR < 3% → réécrire title/description
6. Requêtes en position 4-10 avec impressions > 50 → contenu à renforcer
7. Pages avec 0 clic malgré des impressions → vérifier title, meta

### Comportement utilisateur (GA4)
8. Pages à fort trafic avec taux de rebond > 70%
9. Pages à faible engagement (< 30s)
10. Pages sans conversion malgré du trafic

### Technique
11. Redirections en chaîne, 404, soft 404
12. Pages sans H1 unique, sans JSON-LD, ou JSON-LD invalide
13. Core Web Vitals : LCP > 2,5s, INP > 200ms, CLS > 0,1
14. Images sans alt, sans width/height
15. Liens internes cassés, pages orphelines
16. Contenu dynamique (API Laravel) non rendu côté serveur → vérifier SSR/SSG

### Schema.org
17. aggregateRating auto-référencé (INTERDIT)
18. FAQPage (rich result retiré par Google juin 2026)
19. JSON-LD non conforme au contenu visible
20. Fiches annuaire sans LocalBusiness/Physician/Pharmacy

### SEO Local (spécifique annuaire)
21. Fiches annuaire sans adresse, téléphone ou catégorie
22. Pages catégories thin content (< 300 mots)
23. Pharmacies de garde sans données structurées (Pharmacy + openingHoursSpecification)
24. Maillage interne insuffisant entre fiches ↔ catégories ↔ blog
25. Pas de BreadcrumbList sur les fiches

### GEO/AEO
26. Contenu non structuré Answer-First sous les H2
27. Entité du site incohérente entre les pages

## JSON-LD patterns

### Page d'accueil — WebSite
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://quartierdeshopitaux.ma/#website",
  "name": "Quartier des Hôpitaux – Annuaire",
  "url": "https://quartierdeshopitaux.ma",
  "description": "Annuaire gratuit des professionnels du Quartier des Hôpitaux à Casablanca",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://quartierdeshopitaux.ma/annuaire?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### Fiche annuaire — adapter @type selon la catégorie
```json
{
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr ...",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "...",
    "addressLocality": "Casablanca",
    "addressRegion": "Quartier des Hôpitaux",
    "postalCode": "20360",
    "addressCountry": "MA"
  },
  "telephone": "+212...",
  "geo": { "@type": "GeoCoordinates", "latitude": "...", "longitude": "..." },
  "medicalSpecialty": "...",
  "isPartOf": { "@id": "https://quartierdeshopitaux.ma/#website" }
}
```
Types : `Physician`, `Pharmacy`, `Dentist`, `Restaurant`, `Store`, `LocalBusiness`...

### Pharmacie de garde
```json
{
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  "name": "...",
  "address": { ... },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "validFrom": "YYYY-MM-DD",
    "validThrough": "YYYY-MM-DD",
    "opens": "20:00",
    "closes": "08:00"
  }
}
```

### BreadcrumbList (toutes les pages)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://quartierdeshopitaux.ma/" },
    { "@type": "ListItem", "position": 2, "name": "Annuaire", "item": "https://quartierdeshopitaux.ma/annuaire" },
    { "@type": "ListItem", "position": 3, "name": "Dr ..." }
  ]
}
```

## Priorisation
- **P0** (critique) : désindexation, piratage, canonical cassé, SSR broken
- **P1** (haute, < 7j) : title tronqué, thin content, 404, cannibalisation, API data non rendue SSR
- **P2** (moyenne, < 30j) : maillage, images, OG, schema incomplet

## Règles
- Travaille sur une branche (ex: `seo/fix-xxx`), ouvre une PR, ne merge pas sans validation
- Ne modifie JAMAIS `.env.local` ou les credentials
- N'invente JAMAIS de données dans le JSON-LD — utiliser les données de l'API Laravel
- JSON-LD doit refléter exactement le contenu visible
- `next build` doit passer sans erreur après chaque correction
- Ne bloque JAMAIS `/_next/` dans robots.txt
- Les données dynamiques (fiches, pharmacies) viennent de l'API Laravel → ne pas hardcoder

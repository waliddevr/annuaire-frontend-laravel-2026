# Rapport d'Audit SEO Technique — Quartier des Hôpitaux (`https://quartierdeshopitaux.ma`)

Date : 2026-12-09  
Branche : `seo/audit-2026-12-09`

---

## 1. Collecte des données (Google Search Console & GA4)

Le script `npm run seo:report` (`scripts/seo-report.mjs`) a été exécuté et écrit dans `seo-data/latest.json` (exclu de Git via `.gitignore`) :

- **Google Search Console (`webmasters.readonly`)** : **Erreur `403`** — le compte de service `api-agent-seo-agency@ref-api-console.iam.gserviceaccount.com` n'a pas encore la permission sur `https://quartierdeshopitaux.ma/` ni sur `sc-domain:quartierdeshopitaux.ma`.
- **Google Analytics 4 (Data API)** : **Ignoré (`skipped`)** — `GA4_PROPERTY_ID` n'est pas encore renseigné dans `.env.local`.

> Aucun secret, clé privée ni contenu de `.env.local` n'a été lu dans le rapport ou commité.

---

## 2. Problèmes détectés lors de l'audit du code

### Critique
1. **Domaine erroné dans le JSON-LD des fiches (`src/app/fiche/[slug]/page.tsx`)** — **Corrigé**  
   Le fallback utilisait `https://quartierhopitaux.ma` (manquait `des`) au lieu de `https://quartierdeshopitaux.ma`.
2. **Absence de `Organization` + `WebSite` (`SearchAction`) JSON-LD sur `/` (`src/app/page.tsx`)** — **Corrigé**  
   Ajout d'un `<script type="application/ld+json">` natif rendu côté serveur avec échappement XSS (`.replace(/</g, '\\u003c')`).
3. **Absence de `BreadcrumbList` JSON-LD sur `/fiche/[slug]` (`src/app/fiche/[slug]/page.tsx`)** — **Corrigé**  
   Ajout du `BreadcrumbList` correspondant exactement au fil d'Ariane visible.
4. **`sitemap.ts` utilisait `new Date()` pour les routes statiques et incluait `/recherche`** — **Corrigé**  
   Remplacement par une date fixe de mise à jour, retrait de `/recherche`, ajout des pages canoniques publiques (`/bourse-de-casablanca`, `/meteo`, `/horaires-prieres`, `/heure-maroc`, `/services`, `/actualites`, `/agenda`, `/villes`, `/a-propos`, `/contact`).
5. **`robots.ts` ne bloquait pas les environnements preview (`VERCEL_ENV === 'preview'`)** — **Corrigé**  
   Blocage `disallow: '/'` en preview, production ouverte avec `sitemap.xml` et sans bloquer `/_next/`.

### Important
6. **`metadataBase` dépendant de `NEXT_PUBLIC_SITE_URL` (`http://localhost:3000` en local) + absence de balises `twitter` (`src/app/layout.tsx`)** — **Corrigé**  
   Alignement sur `CANONICAL_DOMAIN` (`https://quartierdeshopitaux.ma`) et ajout des cartes Twitter + Open Graph sur `layout.tsx`, `page.tsx`, `fiche/[slug]/page.tsx`.
7. **Page `/recherche` sans `noindex` ni `canonical` (`src/app/recherche/page.tsx`)** — **Corrigé**  
   Ajout de `robots: { index: false, follow: true }` et `alternates.canonical`.
8. **Page `/annuaire` sans `canonical` (`src/app/annuaire/page.tsx`)** — **Corrigé**  
   Ajout de `alternates.canonical`.
9. **Types Schema.org incomplets pour cliniques/laboratoires (`src/app/fiche/[slug]/page.tsx`)** — **Corrigé**  
   Ajout du mapping `MedicalClinic` et `MedicalBusiness`.
10. **Échappement XSS dans `SchemaOrg.tsx`** — **Corrigé**  
    Ajout de `.replace(/</g, '\\u003c')`.
11. **Pages client sans metadata dédiée (`src/app/contact/page.tsx`, `src/app/espace-pro/reclamer/page.tsx`, `src/app/suppression-fiche/page.tsx`)** — **À faire manuellement**  
    Extraire le formulaire client dans un composant enfant pour exporter `metadata` côté serveur sur `/contact` et `/espace-pro/reclamer`.

### Mineur
12. **CSS Bootstrap chargé par `<link>` dans `layout.tsx`** — **À surveiller**  
    Évaluer l'import ciblé ou la purge CSS pour améliorer le LCP.
13. **Contenu éditorial médical (pages santé/fiches)** — **Non modifié (validation humaine requise)**  
    Aucun texte médical n'a été réécrit sans validation préalable.

---

## 3. Actions manuelles pour vous

1. **Google Search Console** : ajouter `api-agent-seo-agency@ref-api-console.iam.gserviceaccount.com` comme utilisateur (Accès complet ou Lecture) sur la propriété `https://quartierdeshopitaux.ma/` (ou `sc-domain:quartierdeshopitaux.ma`), puis soumettre `https://quartierdeshopitaux.ma/sitemap.xml` et demander l'indexation de `/` et des catégories clés.
2. **Google Analytics 4** : ajouter le compte de service en tant que Lecteur dans GA4 et renseigner `GA4_PROPERTY_ID` (ainsi que `GSC_SITE_URL=https://quartierdeshopitaux.ma/`) dans `.env.local`, puis relancer `npm run seo:report`.
3. **Validation Schema.org** : tester une URL de fiche et la page d'accueil dans le [validateur Schema.org](https://validator.schema.org/) après déploiement.

---

## 4. Plan des 30 prochains jours

- **Semaine 1** : Donner les accès GSC/GA4 au compte de service, relancer `npm run seo:report`, valider et merger la PR `seo/audit-2026-12-09`, soumettre le sitemap.
- **Semaine 2** : Analyser les premières données d'inspection d'URL et les pages « Explorée, non indexée » ; enrichir les fiches sans description ou adresse complète dans Filament.
- **Semaine 3** : Optimiser les `title` et `meta description` des pages à fort volume d'impressions et faible CTR (position 5–20) et renforcer le maillage interne depuis les guides/articles.
- **Semaine 4** : Auditer les Core Web Vitals (LCP, INP, CLS) sur mobile (`375px`) via PageSpeed Insights / CrUX et extraire les composants client de `/contact` pour ajouter leurs metadata serveur.

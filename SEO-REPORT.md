# Rapport d'Audit SEO Technique & Données Réelles — Quartier des Hôpitaux (`https://quartierdeshopitaux.ma`)

Date : 2026-12-09  
Branche : `seo/audit-2026-12-09`  
Période GSC analysée : `2026-11-09` → `2026-12-06`

---

## 1. Résumé des performances (Google Search Console & GA4)

- **Google Search Console (`https://quartierdeshopitaux.ma/`)** : **Connecté (`OK`)**
  - **Clics (requêtes)** : `3` (total pages : `10+` sur les principales URLs)
  - **Impressions** : `1 074`
  - **Position moyenne** : `24,3`
  - **CTR moyen** : `0,35 %`
  - **Sitemap (`https://quartierdeshopitaux.ma/sitemap.xml`)** : `0` erreur, `0` avertissement (dernier téléchargement : `2026-12-07`)
  - **Inspection d'URL** : **`6/9` indexées (`PASS`)** (`/`, `/annuaire`, `/pharmacies-de-garde`, `/offres-professionnels`, `/blog`, `/bourse-de-casablanca`) ; **`3/9` `NEUTRAL` (`URL is unknown to Google`)** (`/contact`, `/meteo`, `/horaires-prieres`).
- **Google Analytics 4** : **Non collecté (`GA4_PROPERTY_ID` absent de `.env.local`)**.

### Top requêtes & pages à fort potentiel (positions 5 à 20, faible CTR)

| Page / Requête | Clics | Impressions | CTR | Position |
|---|---|---|---|---|
| `/fiche/faculte-de-medecine-et-de-pharmacie-de-casablanca-fmpc` (`fmpc`, `faculté de médecine...`) | 0 | 813 | 0,00 % | 7,7 |
| `/blog/pages-jaunes-maroc` (`page jaune`) | 1 | 167 | 0,60 % | 7,6 |
| `/pharmacies-de-garde` (`pharmacie de garde casablanca quartier des hopitaux`) | 3 | 61 | 4,92 % | 19,2 (req. pos 5,0) |
| `/annuaire-inverse` (`annuaire inversé maroc`) | 0 | 53 | 0,00 % | 6,1 |
| `/fiche/dr-hatim-talib` (`dr talib hatim : oncologue casablanca`) | 0 | 48 | 0,00 % | 8,9 |
| `/` (Accueil) | 4 | 45 | 8,89 % | 12,1 |
| `/fiche/laboratoire-des-hopitaux-laboratoire-d-analyses` | 0 | 40 | 0,00 % | 7,0 |

---

## 2. Propositions d'optimisation CTR (≤ 60 car. Title / ≤ 155 car. Description)

1. **`/fiche/faculte-de-medecine-et-de-pharmacie-de-casablanca-fmpc`** (813 impressions, 0 clic)
   - **Title** (56 car.) : `FMPC Casablanca : Adresse, Contact & Accès (Officiel)`
   - **Description** (148 car.) : `Coordonnées complètes de la Faculté de Médecine et de Pharmacie de Casablanca (FMPC) au Quartier des Hôpitaux : adresse, téléphone, plan et horaires.`
2. **`/blog/pages-jaunes-maroc`** (167 impressions, 1 clic)
   - **Title** (57 car.) : `Pages Jaunes Maroc & Casablanca : Annuaire Pro Gratuit`
   - **Description** (151 car.) : `Recherchez médecins, entreprises et services comme sur les Pages Jaunes au Maroc. Annuaire local gratuit à Casablanca avec adresses et numéros directs.`
3. **`/annuaire-inverse`** (53 impressions, 0 clic, pos 6,1)
   - **Title** (54 car.) : `Annuaire Inversé Maroc & Casablanca — Qui vous appelle ?`
   - **Description** (149 car.) : `Identifiez gratuitement un numéro de téléphone fixe ou mobile à Casablanca et au Quartier des Hôpitaux grâce à notre annuaire inversé professionnel.`

---

## 3. Problèmes détectés & Statut

### Critique
1. **3 pages clés non connues de Google (`/contact`, `/meteo`, `/horaires-prieres` en `NEUTRAL`)** — **Corrigé côté code (`sitemap.ts`) / Indexation manuelle à demander**  
   Ces URLs n'étaient pas dans `sitemap.xml` avant notre mise à jour de `src/app/sitemap.ts`.
2. **Domaine erroné dans le JSON-LD des fiches (`quartierhopitaux.ma` au lieu de `quartierdeshopitaux.ma`)** — **Corrigé** (`src/app/fiche/[slug]/page.tsx`).
3. **Absence de `Organization` + `WebSite` (`SearchAction`) JSON-LD sur `/`** — **Corrigé** (`src/app/page.tsx`).
4. **Absence de `BreadcrumbList` JSON-LD sur `/fiche/[slug]`** — **Corrigé** (`src/app/fiche/[slug]/page.tsx`).
5. **`robots.ts` ne bloquait pas les previews (`VERCEL_ENV === 'preview'`)** — **Corrigé** (`src/app/robots.ts`).

### Important
6. **`metadataBase` dépendant de `NEXT_PUBLIC_SITE_URL` + absence de Twitter cards** — **Corrigé** (`src/app/layout.tsx`, `page.tsx`, `fiche/[slug]/page.tsx`).
7. **Page `/recherche` sans `noindex` ni `canonical` + `/annuaire` sans `canonical`** — **Corrigé**.
8. **Échappement XSS `<` dans `SchemaOrg.tsx` + mapping `MedicalClinic` / `MedicalBusiness`** — **Corrigé**.
9. **Pages client sans metadata serveur (`/contact`, `/espace-pro/reclamer`, `/suppression-fiche`)** — **À faire manuellement** (extraire le formulaire client dans un composant enfant).

### Mineur
10. **GA4 non connecté (`GA4_PROPERTY_ID` manquant dans `.env.local`)** — **À configurer manuellement**.
11. **Contenu éditorial médical** — **Non modifié sans validation humaine**.

---

## 4. Actions manuelles pour vous

1. **Merger la PR `seo/audit-2026-12-09` vers `main` et déployer** pour publier le nouveau `sitemap.xml`, les JSON-LD et la balise `GTM-NWXDXCHB`.
2. **Search Console** : demander l'indexation de `/contact`, `/meteo`, `/horaires-prieres` et `/fiche/faculte-de-medecine-et-de-pharmacie-de-casablanca-fmpc` après déploiement.
3. **GA4** : renseigner `GA4_PROPERTY_ID` + les variables `GSC_CLIENT_EMAIL` / `GSC_PRIVATE_KEY` (clé `cloudpanem-e960b69e42cc.json`) dans `.env.local` et GitHub Secrets.
4. **Sécurité** : vérifier que l'ancienne clé `070f0b2b3012` est bien supprimée dans Google Cloud Console.

---

## 5. Plan des 30 prochains jours

- **Semaine 1** : Déployer la PR, soumettre l'indexation des 3 pages `NEUTRAL`, connecter `GA4_PROPERTY_ID`.
- **Semaine 2** : Mettre à jour les `title`/`description` de `FMPC`, `Pages Jaunes Maroc` et `Annuaire Inversé` (fortes impressions, CTR < 1%).
- **Semaine 3** : Renforcer le maillage interne vers `/pharmacies-de-garde` et `/fiche/dr-hatim-talib` depuis les articles et la page d'accueil.
- **Semaine 4** : Relancer `npm run seo:report` pour mesurer l'évolution du CTR, des clics et des sessions GA4.

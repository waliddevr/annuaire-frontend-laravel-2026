// src/lib/listingSearch.ts
// Moteur de recherche et de filtrage unifié pour les listings de l'annuaire
// Quartier des Hôpitaux, Casablanca

import { prisma } from '@/lib/db';
import { normalizeSearchText, safeDecode, slugify, unslugToLabel } from '@/lib/slug';
import { expandSearchTokens } from '@/config/synonyms';
import { isInZone, SHOW_DEMO_DATA, calculateDistanceKm, SITE } from '@/config/site';
import { matchFuzzyVocabulary } from '@/lib/fuzzySearch';
import { PLAN_WEIGHTS, getListingPlan } from '@/lib/monetization';
import { getSeoCategory } from '@/config/seoCategories';

export interface ListingSearchParams {
  query?: string;
  slug?: string;
  categorieId?: string;
  tri?: string; // 'pertinence' | 'recent' | 'note' | 'vues' | 'nom' | 'distance'
  verifieOnly?: boolean;
  limit?: number;
  offset?: number;
  inZoneOnly?: boolean;
  includeDemo?: boolean;
}

export interface ListingSearchResult {
  listings: any[];
  total: number;
  matchedCategory: any | null;
  matchedLabel: string;
  queryUsed: string;
}

/**
 * Calcule la chaîne de recherche textuelle indexable avec tokens et synonymes
 */
export function computeSearchText(listing: {
  nom: string;
  specialite?: string | null;
  description?: string | null;
  adresse?: string | null;
  produitsServices?: string | null;
  marques?: string | null;
  categorie?: { nom: string; slug: string } | null;
}): string {
  const pieces: string[] = [
    listing.nom,
    listing.specialite || '',
    listing.description || '',
    listing.adresse || '',
    listing.categorie?.nom || '',
    listing.categorie?.slug || '',
    listing.produitsServices || '',
    listing.marques || '',
  ];

  const rawCombined = pieces.join(' ');
  const tokens = expandSearchTokens(rawCombined);
  return tokens.join(' ');
}

/**
 * Calcule la distance en mètres au centre de la zone (CHU Ibn Rochd)
 */
function getDistanceToCHU(lat: number | null, lng: number | null): number {
  if (lat == null || lng == null) return 999999;
  return calculateDistanceKm(SITE.lat, SITE.lng, lat, lng) * 1000;
}

function matchesSeoOrCategory(
  listing: any,
  matchedCategory: any | null,
  seoCategory: ReturnType<typeof getSeoCategory> | null
): boolean {
  const catId = String(listing.categorieId || listing.categorie?.id || '');
  const catSlug = normalizeSearchText(listing.categorie?.slug || '');
  const catRubrique = normalizeSearchText(listing.categorie?.rubrique || '');

  if (matchedCategory && (catId === String(matchedCategory.id) || catSlug === normalizeSearchText(matchedCategory.slug))) {
    return true;
  }

  if (seoCategory) {
    const seoRubrique = normalizeSearchText(seoCategory.rubrique);
    const seoSlugs = [seoCategory.slug, ...(seoCategory.aliases || [])].map((s) => normalizeSearchText(s));
    if (seoRubrique && catRubrique.includes(seoRubrique)) {
      return true;
    }
    if (seoSlugs.some((s) => s && (catSlug === s || catSlug.includes(s)))) {
      return true;
    }
  }

  return false;
}

/**
 * Fonction centrale de recherche réutilisable par :
 * - Page d'activité /quartier-des-hopitaux/[categorie]
 * - Page /recherche
 * - Page /annuaire
 * - Carte QuartierMap
 * - Sitemap
 */
export async function searchListings(params: ListingSearchParams): Promise<ListingSearchResult> {
  const inZoneOnly = params.inZoneOnly !== false;
  const includeDemo = params.includeDemo ?? SHOW_DEMO_DATA;
  const rawTerm = (params.query || params.slug || '').trim();
  const decodedTerm = safeDecode(rawTerm);
  const normalizedSlug = slugify(decodedTerm);
  const normalizedQuery = normalizeSearchText(decodedTerm);
  const queryTokens = normalizedQuery.split(' ').filter(Boolean);

  // 1. Détection éventuelle de la catégorie officielle en base ou du hub SEO
  let matchedCategory: any = null;
  const seoCategory = getSeoCategory(normalizedSlug);

  if (params.categorieId) {
    matchedCategory = await prisma.category.findUnique({
      where: { id: params.categorieId },
    });
  } else if (normalizedSlug) {
    matchedCategory = await prisma.category.findFirst({
      where: {
        OR: [
          { slug: normalizedSlug },
          { slug: rawTerm },
          { nom: { equals: decodedTerm } },
        ],
      },
    });
  }

  // 2. Décomposition en tokens, enrichissement avec synonymes et tolérance aux fautes
  const expandedTokens = expandSearchTokens(decodedTerm).map((t) => normalizeSearchText(t)).filter(Boolean);
  const fuzzyMatch = normalizedQuery ? await matchFuzzyVocabulary(decodedTerm) : null;
  // Ne pas injecter de tokens flous si une correspondance directe existe déjà dans le vocabulaire
  const fuzzyTokens =
    fuzzyMatch && !fuzzyMatch.hasDirectMatch
      ? (fuzzyMatch.expandedTokens || []).map((t) => normalizeSearchText(t)).filter(Boolean)
      : [];
  const extraTokens = Array.from(new Set([...expandedTokens, ...fuzzyTokens])).filter(
    (t) => t.length >= 2 && !queryTokens.includes(t)
  );

  // 3. Récupération des fiches actives depuis l'API / source unifiée
  const rawListings = await prisma.listing.findMany({
    where: {
      statut: 'PUBLIE',
      ville: 'Casablanca',
      ...(includeDemo ? {} : { isDemo: false }),
      ...(params.verifieOnly ? { verified: true } : {}),
    },
    include: {
      categorie: true,
      photos: { take: 3 },
      images: { take: 3, orderBy: { position: 'asc' } },
      reviews: { where: { statut: 'APPROUVE' }, select: { note: true } },
    },
  });

  // 4. Déduplication par id/slug + filtrage géographique et vérifié
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  let filtered = rawListings.filter((l) => {
    const idKey = String(l.id);
    const slugKey = String(l.slug || '').toLowerCase();
    if (seenIds.has(idKey) || (slugKey && seenSlugs.has(slugKey))) {
      return false;
    }
    seenIds.add(idKey);
    if (slugKey) seenSlugs.add(slugKey);

    if (!includeDemo && l.isDemo) return false;
    if (params.verifieOnly && !l.verified) return false;
    if (inZoneOnly && !isInZone(l.lat, l.lng)) return false;
    return true;
  });

  const isCategoryBrowse = Boolean(!params.query && (params.slug || params.categorieId));
  const isTextSearch = Boolean(params.query && normalizedQuery.length > 0);

  // 5. Filtrage & scoring de pertinence
  const evaluated = filtered.map((listing) => {
    const normName = normalizeSearchText(listing.nom);
    const normSlug = normalizeSearchText(String(listing.slug || '').replace(/-/g, ' '));
    const normSpec = normalizeSearchText(listing.specialite);
    const normCat = normalizeSearchText(listing.categorie?.nom);
    const normGroup = normalizeSearchText(listing.categorie?.rubrique);
    const normDesc = normalizeSearchText(listing.description);
    const normAddr = normalizeSearchText(listing.adresse);
    const normIce = normalizeSearchText(listing.ice);
    const normExtra = normalizeSearchText(`${listing.produitsServices || ''} ${listing.marques || ''} ${listing.searchText || ''}`);
    const normAll = [normName, normSlug, normSpec, normCat, normGroup, normDesc, normAddr, normIce, normExtra]
      .filter(Boolean)
      .join(' ');

    const nameWords = normName.split(' ').filter(Boolean);
    const dist = getDistanceToCHU(listing.lat, listing.lng);
    const categoryMatched = matchesSeoOrCategory(listing, matchedCategory, seoCategory);

    // Cas 1 : navigation simple sans terme de recherche (ex: /annuaire)
    if (!isCategoryBrowse && !isTextSearch) {
      let baseScore = 10;
      if (listing.verified) baseScore += 25;
      if (listing.recommandee) baseScore += 20;
      baseScore -= Math.min(30, dist / 100);
      return { listing, score: baseScore, distance: dist, directMatches: 1, allTokensMatch: true, categoryMatched: false };
    }

    // Cas 2 : page catégorie (/quartier-des-hopitaux/[categorie] ou /annuaire?categorie=...)
    if (isCategoryBrowse) {
      let score = 0;
      if (categoryMatched) {
        score += 300;
      } else if (queryTokens.length > 0 && queryTokens.every((t) => normAll.includes(t))) {
        score += 120;
      } else if (extraTokens.some((t) => normCat.includes(t) || normName.includes(t) || normSpec.includes(t))) {
        score += 60;
      }

      if (score <= 0) {
        return { listing, score: 0, distance: dist, directMatches: 0, allTokensMatch: false, categoryMatched };
      }

      if (listing.verified) score += 25;
      if (listing.recommandee) score += 20;
      score -= Math.min(30, dist / 100);
      return { listing, score, distance: dist, directMatches: 1, allTokensMatch: true, categoryMatched };
    }

    // Cas 3 : recherche texte utilisateur (?q=...)
    let score = 0;
    let directMatches = 0;
    let allTokensMatch = queryTokens.length > 0;

    // Correspondance exacte / préfixe / phrase sur le nom (priorité maximale)
    if (normName === normalizedQuery) {
      score += 1200;
    } else if (normName.startsWith(normalizedQuery)) {
      score += 800;
    } else if (normName.includes(normalizedQuery)) {
      score += 550;
    }

    if (normCat === normalizedQuery) {
      score += 260;
    } else if (normCat.includes(normalizedQuery)) {
      score += 180;
    }

    if (normDesc.includes(normalizedQuery)) {
      score += 90;
    }

    for (const token of queryTokens) {
      let tokenMatched = false;

      if (nameWords.includes(token)) {
        score += 140;
        tokenMatched = true;
      } else if (nameWords.some((w) => w.startsWith(token))) {
        score += 105;
        tokenMatched = true;
      } else if (normName.includes(token)) {
        score += 70;
        tokenMatched = true;
      }

      if (normCat.includes(token) || normSpec.includes(token)) {
        score += 55;
        tokenMatched = true;
      }
      if (normGroup.includes(token)) {
        score += 30;
        tokenMatched = true;
      }
      if (normSlug.includes(token)) {
        score += 35;
        tokenMatched = true;
      }
      if (normDesc.includes(token)) {
        score += 20;
        tokenMatched = true;
      }
      if (normAddr.includes(token)) {
        score += 15;
        tokenMatched = true;
      }
      if (normIce && normIce === token) {
        score += 150;
        tokenMatched = true;
      }
      if (!tokenMatched && normExtra.includes(token)) {
        score += 15;
        tokenMatched = true;
      }

      if (tokenMatched) {
        directMatches++;
      } else {
        allTokensMatch = false;
      }
    }

    if (allTokensMatch && queryTokens.length > 1) {
      score += 450;
    }

    // Bonus si la fiche appartient à la catégorie recherchée ou correspond à un synonyme
    if (categoryMatched) {
      score += 160;
    }

    if (directMatches === 0 && !categoryMatched) {
      for (const token of extraTokens) {
        if (normName.includes(token) || normCat.includes(token) || normSpec.includes(token)) {
          score += 35;
        } else if (normDesc.includes(token)) {
          score += 10;
        }
      }
    }

    if (score > 0) {
      if (listing.verified) score += 10;
      if (listing.recommandee) score += 8;
      score -= Math.min(15, dist / 200);
    }

    return { listing, score, distance: dist, directMatches, allTokensMatch, categoryMatched };
  });

  // 6. Filtrage des résultats non pertinents
  let relevant = evaluated.filter((item) => item.score > 0);

  if (isTextSearch) {
    // Si au moins une fiche correspond directement ou via sa catégorie, exclure le bruit purement flou/synonyme
    const directOrCategory = relevant.filter((item) => item.directMatches > 0 || item.categoryMatched);
    if (directOrCategory.length > 0) {
      relevant = directOrCategory;
    }

    if (queryTokens.length >= 2) {
      const strictAllMatches = relevant.filter((item) => item.allTokensMatch);
      if (strictAllMatches.length > 0) {
        // Ne garder que les fiches contenant tous les mots recherchés pour éviter le bruit (ex: "my" dans "My Idriss Ier")
        relevant = strictAllMatches;
      }
    }
  }

  // 7. Tri selon les critères demandés
  const tri = params.tri || 'pertinence';
  if (tri === 'note') {
    relevant.sort((a, b) => (b.listing.notesMoyenne || 0) - (a.listing.notesMoyenne || 0));
  } else if (tri === 'vues') {
    relevant.sort((a, b) => b.listing.vues - a.listing.vues);
  } else if (tri === 'nom') {
    relevant.sort((a, b) => a.listing.nom.localeCompare(b.listing.nom, 'fr'));
  } else if (tri === 'distance') {
    relevant.sort((a, b) => a.distance - b.distance);
  } else if (isTextSearch) {
    // Recherche texte : la pertinence passe toujours AVANT le plan payant
    relevant.sort((a, b) => {
      if (a.allTokensMatch !== b.allTokensMatch) {
        return a.allTokensMatch ? -1 : 1;
      }
      if (Math.abs(b.score - a.score) > 15) {
        return b.score - a.score;
      }
      const planWeightA = PLAN_WEIGHTS[getListingPlan(a.listing.plan)];
      const planWeightB = PLAN_WEIGHTS[getListingPlan(b.listing.plan)];
      if (planWeightA !== planWeightB) {
        return planWeightB - planWeightA;
      }
      return b.score - a.score;
    });
  } else {
    // Navigation catégorie / annuaire : Plan Sponsor > Premium > Basic > Free, puis score
    relevant.sort((a, b) => {
      const planWeightA = PLAN_WEIGHTS[getListingPlan(a.listing.plan)];
      const planWeightB = PLAN_WEIGHTS[getListingPlan(b.listing.plan)];
      if (planWeightA !== planWeightB) {
        return planWeightB - planWeightA;
      }
      return b.score - a.score;
    });
  }

  const sortedListings = relevant.map((s) => s.listing);
  const total = sortedListings.length;

  // Pagination si limit est spécifié
  const limit = params.limit ?? 50;
  const offset = params.offset ?? 0;
  const paginated = sortedListings.slice(offset, offset + limit);

  // Libellé propre
  const matchedLabel = seoCategory?.nomAffiche || unslugToLabel(normalizedSlug || decodedTerm, matchedCategory);

  return {
    listings: paginated,
    total,
    matchedCategory,
    matchedLabel,
    queryUsed: decodedTerm,
  };
}

// src/lib/fuzzySearch.ts
// Moteur de recherche tolérante aux fautes (Levenshtein + Trigrammes + Préfixes)
// Appliqué sur le vocabulaire complet de l'annuaire du Quartier des Hôpitaux, Casablanca

import { CATEGORY_GROUPS } from '@/data/categories';
import { KNOWN_SLUG_LABELS, safeDecode, slugify } from '@/lib/slug';
import { SYNONYMS_MAP } from '@/config/synonyms';
import { prisma } from '@/lib/db';

export interface FuzzyVocabularyItem {
  term: string; // normalisé sans accents, ex: 'gyneco', 'dentiste'
  canonicalSlug: string; // 'gynecologie-obstetrique-fertilite', 'dentistes'
  label: string; // 'Gynécologie, obstétrique, fertilité', 'Dentistes'
  categoryName?: string;
  type: 'category' | 'specialty' | 'listing';
  href: string;
  listingId?: string;
  specialite?: string;
}

export interface FuzzyMatchResult {
  categories: { label: string; slug: string; href: string }[];
  listings: { id: string; nom: string; slug: string; specialite: string; href: string }[];
  didYouMean?: { original: string; corrected: string; href: string } | null;
  expandedTokens: string[];
  hasDirectMatch: boolean;
}

// Distance de Levenshtein (nombre d'opérations d'édition simples)
export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = [];
  for (let i = 0; i <= m; i++) dp[i] = [i];
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1, // suppression
        dp[i][j - 1] + 1, // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
    }
  }
  return dp[m][n];
}

// Similarité de Jaccard par trigrammes (0.0 à 1.0)
export function trigramSimilarity(str1: string, str2: string): number {
  if (str1 === str2) return 1.0;
  if (str1.length < 3 || str2.length < 3) {
    // Utiliser les bigrammes pour les mots très courts
    const s1 = ` ${str1} `;
    const s2 = ` ${str2} `;
    const set1 = new Set<string>();
    for (let i = 0; i < s1.length - 1; i++) set1.add(s1.slice(i, i + 2));
    let matches = 0;
    for (let i = 0; i < s2.length - 1; i++) {
      if (set1.has(s2.slice(i, i + 2))) matches++;
    }
    const total = (s1.length - 1) + (s2.length - 1);
    return total > 0 ? (2 * matches) / total : 0;
  }

  const s1 = `  ${str1}  `;
  const s2 = `  ${str2}  `;
  const set1 = new Set<string>();
  for (let i = 0; i < s1.length - 2; i++) set1.add(s1.slice(i, i + 3));
  let matches = 0;
  for (let i = 0; i < s2.length - 2; i++) {
    if (set1.has(s2.slice(i, i + 3))) matches++;
  }
  const total = (s1.length - 2) + (s2.length - 2);
  return total > 0 ? (2 * matches) / total : 0;
}

// Vérifie si deux termes correspondent avec tolérance
export function evaluateMatch(
  query: string,
  candidate: string
): { match: boolean; score: number; matchType: 'EXACT' | 'PREFIX' | 'FUZZY' | 'NONE' } {
  const q = query.toLowerCase().trim();
  const c = candidate.toLowerCase().trim();

  if (!q || !c) return { match: false, score: 0, matchType: 'NONE' };

  // 1. Correspondance exacte
  if (q === c) {
    return { match: true, score: 100, matchType: 'EXACT' };
  }

  // 2. Recherche par préfixe sur le début du mot
  if (c.startsWith(q)) {
    const ratio = q.length / c.length;
    return { match: true, score: 85 + Math.round(ratio * 10), matchType: 'PREFIX' };
  }

  // Cas où la requête contient un préfixe complet
  if (q.length >= 4 && q.startsWith(c)) {
    return { match: true, score: 80, matchType: 'PREFIX' };
  }

  // Sous-chaîne si longueur >= 3
  if (q.length >= 3 && c.includes(q)) {
    return { match: true, score: 75, matchType: 'PREFIX' };
  }

  // 3. Tolérance aux fautes : Levenshtein & Trigrammes
  // Règle : Levenshtein <= 1 pour 4 à 6 lettres, <= 2 au-delà, OU trigrammes >= 0.4
  const lev = levenshteinDistance(q, c);
  const tri = trigramSimilarity(q, c);

  let levOk = false;
  if (q.length >= 4 && q.length <= 6 && lev <= 1) {
    levOk = true;
  } else if (q.length > 6 && lev <= 2) {
    levOk = true;
  }

  // Tolérance préfixe pour fautes de frappe sur le début de mots longs (ex: "gynco" vs "gynecologie")
  if (!levOk && q.length >= 4 && c.length > q.length) {
    const cHead = c.slice(0, q.length + 1);
    const headLev = levenshteinDistance(q, cHead);
    if (headLev <= 1 && q.slice(0, 2) === c.slice(0, 2)) {
      levOk = true;
    }
  }

  // Trigrammes : valide si trigrammes >= 0.4 et au moins les 2 premières lettres concordent (évite faux positifs sur suffixes partagés comme -ologue, -iatre, -erie)
  // OU similarité globale très forte >= 0.70
  const triOk = (tri >= 0.4 && q.slice(0, 2) === c.slice(0, 2)) || tri >= 0.70;

  if (levOk || triOk) {
    const score = 55 - lev * 6 + Math.round(tri * 25);
    return { match: true, score, matchType: 'FUZZY' };
  }

  return { match: false, score: 0, matchType: 'NONE' };
}

// Cache mémoire du vocabulaire
let vocabularyCache: FuzzyVocabularyItem[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export async function getVocabulary(): Promise<FuzzyVocabularyItem[]> {
  const now = Date.now();
  if (vocabularyCache && now - cacheTimestamp < CACHE_TTL_MS) {
    return vocabularyCache;
  }

  const items: FuzzyVocabularyItem[] = [];
  const seenTerms = new Set<string>();

  const addTerm = (
    rawTerm: string,
    canonicalSlug: string,
    label: string,
    type: 'category' | 'specialty' | 'listing',
    href: string,
    extra?: { listingId?: string; specialite?: string }
  ) => {
    const term = slugify(rawTerm);
    if (!term || term.length < 2) return;
    const key = `${term}__${href}`;
    if (seenTerms.has(key)) return;
    seenTerms.add(key);

    items.push({
      term,
      canonicalSlug,
      label,
      type,
      href,
      listingId: extra?.listingId,
      specialite: extra?.specialite,
    });
  };

  // 1. Groupes et rubriques de data/categories.ts
  for (const group of CATEGORY_GROUPS) {
    addTerm(group.title, group.slug, group.title, 'category', `/quartier-des-hopitaux/${group.slug}`);
    for (const item of group.items) {
      addTerm(item.label, item.slug, item.label, 'category', item.href);
    }
  }

  // 2. Dictionnaire KNOWN_SLUG_LABELS
  for (const [slugKey, labelVal] of Object.entries(KNOWN_SLUG_LABELS)) {
    const targetSlug = slugKey.startsWith('gynec') ? 'gynecologie-obstetrique-fertilite' : slugKey;
    addTerm(labelVal, targetSlug, labelVal, 'category', `/quartier-des-hopitaux/${targetSlug}`);
    addTerm(slugKey, targetSlug, labelVal, 'category', `/quartier-des-hopitaux/${targetSlug}`);
  }

  // 3. Synonymes de SYNONYMS_MAP
  for (const [canonKey, syns] of Object.entries(SYNONYMS_MAP)) {
    const canonicalSlug = canonKey.startsWith('gynec') ? 'gynecologie-obstetrique-fertilite' : canonKey;
    const label = KNOWN_SLUG_LABELS[canonicalSlug] || canonKey;
    addTerm(canonKey, canonicalSlug, label, 'category', `/quartier-des-hopitaux/${canonicalSlug}`);
    for (const s of syns) {
      addTerm(s, canonicalSlug, label, 'category', `/quartier-des-hopitaux/${canonicalSlug}`);
    }
  }

  // 4. Catégories en base de données
  try {
    const dbCats = await prisma.category.findMany({
      where: { actif: true },
      select: { nom: true, slug: true },
    });
    for (const c of dbCats) {
      addTerm(c.nom, c.slug, c.nom, 'category', `/quartier-des-hopitaux/${c.slug}`);
    }
  } catch (err) {
    console.warn('getVocabulary: impossible de lire Category DB', err);
  }

  // 5. Professionnels & Praticiens en base (Quartier des Hôpitaux)
  try {
    const dbListings = await prisma.listing.findMany({
      where: {
        statut: 'PUBLIE',
        ville: 'Casablanca',
        quartier: 'Quartier des Hôpitaux',
      },
      select: {
        id: true,
        nom: true,
        slug: true,
        specialite: true,
        categorie: { select: { nom: true, slug: true } },
      },
    });

    for (const l of dbListings) {
      // Nom complet
      addTerm(l.nom, l.slug, l.nom, 'listing', `/fiche/${l.slug}`, {
        listingId: l.id,
        specialite: l.specialite || l.categorie?.nom || '',
      });

      // Mots signifiants du nom (ex: "Salmi", "Sofia")
      const words = l.nom.split(/[\s,–—-]+/).filter((w) => w.length >= 3);
      for (const w of words) {
        addTerm(w, l.slug, l.nom, 'listing', `/fiche/${l.slug}`, {
          listingId: l.id,
          specialite: l.specialite || l.categorie?.nom || '',
        });
      }

      // Spécialité
      if (l.specialite) {
        addTerm(l.specialite, l.slug, l.nom, 'listing', `/fiche/${l.slug}`, {
          listingId: l.id,
          specialite: l.specialite,
        });
        const specWords = l.specialite.split(/[\s&/–—-]+/).filter((w) => w.length >= 3);
        for (const sw of specWords) {
          addTerm(sw, l.slug, l.nom, 'listing', `/fiche/${l.slug}`, {
            listingId: l.id,
            specialite: l.specialite,
          });
        }
      }
    }
  } catch (err) {
    console.warn('getVocabulary: impossible de lire Listing DB', err);
  }

  vocabularyCache = items;
  cacheTimestamp = now;
  return items;
}

/**
 * Recherche avec tolérance aux fautes et classement strict :
 * Exact > Préfixe > Approximatif (Fuzzy).
 * Catégories avant professionnels.
 */
export async function matchFuzzyVocabulary(rawQuery: string): Promise<FuzzyMatchResult> {
  const decoded = safeDecode(rawQuery).trim();
  const normalizedQuery = slugify(decoded);

  if (!normalizedQuery || normalizedQuery.length < 2) {
    return {
      categories: [],
      listings: [],
      didYouMean: null,
      expandedTokens: [],
      hasDirectMatch: false,
    };
  }

  const vocabulary = await getVocabulary();

  interface ScoredMatch {
    item: FuzzyVocabularyItem;
    score: number;
    matchType: 'EXACT' | 'PREFIX' | 'FUZZY';
  }

  const scoredMatches: ScoredMatch[] = [];
  const seenHrefs = new Set<string>();

  for (const voc of vocabulary) {
    const res = evaluateMatch(normalizedQuery, voc.term);
    if (res.match && res.matchType !== 'NONE') {
      // Déduplication par href
      const dedupeKey = `${voc.type}__${voc.canonicalSlug}`;
      if (!seenHrefs.has(dedupeKey)) {
        scoredMatches.push({
          item: voc,
          score: res.score,
          matchType: res.matchType,
        });
        seenHrefs.add(dedupeKey);
      }
    }
  }

  // Tri par pertinence :
  // 1. Exact > Prefix > Fuzzy
  // 2. Score décroissant
  // 3. Catégories avant professionnels
  scoredMatches.sort((a, b) => {
    const typeOrder = { EXACT: 3, PREFIX: 2, FUZZY: 1 };
    const diffType = typeOrder[b.matchType] - typeOrder[a.matchType];
    if (diffType !== 0) return diffType;

    if (b.score !== a.score) return b.score - a.score;

    // Catégories avant fiches
    if (a.item.type === 'category' && b.item.type !== 'category') return -1;
    if (b.item.type === 'category' && a.item.type !== 'category') return 1;

    return a.item.label.localeCompare(b.item.label);
  });

  const categories: { label: string; slug: string; href: string }[] = [];
  const listings: { id: string; nom: string; slug: string; specialite: string; href: string }[] = [];
  const expandedTokens = new Set<string>([normalizedQuery]);

  let hasExact = false;
  let hasPrefix = false;

  for (const match of scoredMatches) {
    if (match.matchType === 'EXACT') hasExact = true;
    if (match.matchType === 'PREFIX') hasPrefix = true;
    expandedTokens.add(match.item.term);
    expandedTokens.add(match.item.canonicalSlug);

    if (match.item.type === 'category' && categories.length < 4) {
      categories.push({
        label: match.item.label,
        slug: match.item.canonicalSlug,
        href: match.item.href,
      });
    } else if (match.item.type === 'listing' && listings.length < 6) {
      listings.push({
        id: match.item.listingId || match.item.canonicalSlug,
        nom: match.item.label,
        slug: match.item.canonicalSlug,
        specialite: match.item.specialite || '',
        href: match.item.href,
      });
    }
  }

  const hasDirectMatch = hasExact || hasPrefix;

  // "Voulez-vous dire : [Terme] ?" si et seulement si aucune correspondance exacte ou préfixe directe n'existe
  let didYouMean: { original: string; corrected: string; href: string } | null = null;
  if (!hasDirectMatch && scoredMatches.length > 0) {
    const bestCat = scoredMatches.find((m) => m.item.type === 'category');
    const best = bestCat || scoredMatches[0];
    let cleanLabel = best.item.label;
    if (best.item.canonicalSlug.startsWith('gynec')) {
      cleanLabel = 'Gynécologie';
    } else if (best.item.canonicalSlug.startsWith('dent')) {
      cleanLabel = 'Dentiste';
    } else if (best.item.canonicalSlug.startsWith('pharm')) {
      cleanLabel = 'Pharmacie';
    }
    didYouMean = {
      original: decoded,
      corrected: cleanLabel,
      href: best.item.href,
    };
  }

  return {
    categories,
    listings,
    didYouMean,
    expandedTokens: Array.from(expandedTokens),
    hasDirectMatch,
  };
}

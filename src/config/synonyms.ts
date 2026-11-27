// src/config/synonyms.ts
// Dictionnaire et utilitaires de synonymes pour la recherche et les pages d'activités

import { slugify } from '@/lib/slug';

export const SYNONYMS_MAP: Record<string, string[]> = {
  gynecologie: [
    'gynecologue',
    'obstetrique',
    'obstetricien',
    'obstetricienne',
    'fertilite',
    'pma',
    'maternite',
    'sage-femme',
    'grossesse',
    'fiv',
    'gyneco',
  ],
  dentiste: [
    'dentistes',
    'chirurgien-dentiste',
    'chirurgiens-dentistes',
    'orthodontie',
    'orthodontiste',
    'implantologie',
    'dentaire',
    'dento-faciale',
    'prothese dentaire',
    'centre dentaire',
    'dentisterie',
  ],
  oncologie: [
    'oncologue',
    'cancerologue',
    'cancerologie',
    'radiotherapie',
    'radiotherapeute',
    'chimiotherapie',
    'tumeur',
    'cancer',
  ],
  psychiatre: [
    'psychiatrie',
    'psychotherapeute',
    'psychotherapie',
    'tcc',
    'psychologue',
    'mental',
    'therapie',
  ],
  radiologie: [
    'radiologue',
    'imagerie',
    'imagerie medicale',
    'scanner',
    'irm',
    'echographie',
    'radiographie',
    'doppler',
    'senologie',
    'mammographie',
    'osteodensitometrie',
  ],
  pediatre: [
    'pediatrie',
    'neonatologie',
    'enfant',
    'enfants',
    'nourrisson',
    'pediatrique',
  ],
  gastro: [
    'gastro-enterologie',
    'gastro-enterologue',
    'hepatologie',
    'hepatologue',
    'digestif',
    'endoscopie',
    'colonoscopie',
  ],
  dermatologie: [
    'dermatologue',
    'venereologie',
    'peau',
    'esthetique',
    'medecine esthetique',
    'laser',
  ],
  cardiologie: [
    'cardiologue',
    'coeur',
    'vasculaire',
    'hypertension',
    'ecg',
    'cardio',
  ],
  ophtalmologie: [
    'ophtalmologue',
    'yeux',
    'vue',
    'vision',
    'chirurgie oculaire',
    'oculiste',
  ],
  pneumologie: [
    'pneumologue',
    'poumon',
    'respiration',
    'allergologie',
    'allergologue',
    'asthme',
  ],
  orl: [
    'oto-rhino-laryngologie',
    'orl',
    'nez',
    'gorge',
    'oreilles',
    'cervico-faciale',
  ],
  neurologie: [
    'neurologue',
    'neurochirurgie',
    'cerveau',
    'systeme nerveux',
  ],
  nephrologie: [
    'nephrologue',
    'rein',
    'dialyse',
    'hypertension arterielle',
  ],
  chirurgie: [
    'chirurgien',
    'chirurgie generale',
    'chirurgie viscerale',
    'bloc operatoire',
  ],
  orthopedie: [
    'orthopediste',
    'chirurgie orthopedique',
    'traumatologie',
    'os',
    'articulation',
  ],
  clinique: [
    'cliniques',
    'hopital',
    'chu',
    'centre medical',
    'polyclinique',
    'urgences',
    'maternite',
    'hospitalisation',
  ],
  pharmacie: [
    'pharmacies',
    'parapharmacie',
    'medicament',
    'ordonnance',
    'garde',
    'pharmacie de garde',
  ],
  laboratoire: [
    'laboratoires',
    'analyses medicales',
    'biologie',
    'prise de sang',
    'prelevement',
    'bilan',
  ],
  kinesitherapie: [
    'kinesitherapeute',
    'kinesitherapeutes',
    'kine',
    'reeducation',
    'physiotherapie',
    'massage',
  ],
  plombier: [
    'plomberie',
    'plomberie et sanitaire',
    'sanitaire',
    'canalisation',
    'fuite',
    'depannage urgent',
    'chauffe-eau',
    'robinetterie',
  ],
  electricien: [
    'electricite',
    'electricite generale',
    'tableaux basse tension',
    'cablage',
    'panne',
    'eclairage',
  ],
  peintre: [
    'peinture',
    'peinture en batiment',
    'ravalement',
    'renovation',
    'enduit',
    'finition',
  ],
  menuisier: [
    'menuiserie',
    'menuiserie et agencement',
    'bois',
    'aluminium',
    'pvc',
    'vitrerie',
    'agencement',
    'cuisine',
    'portes',
    'fenetres',
  ],
  carreleur: [
    'carrelage',
    'carrelage et revetements',
    'revetement',
    'faience',
    'sol',
    'parquet',
  ],
  macon: [
    'maconnerie',
    'maconnerie et gros oeuvre',
    'gros oeuvre',
    'construction',
    'renovation',
    'batiment',
  ],
  climatisation: [
    'climaticien',
    'chauffage',
    'ventilation',
    'genie climatique',
    'froid',
    'climatiseur',
  ],
  restaurant: [
    'restauration',
    'restaurants et cafes',
    'cafe',
    'bistrot',
    'brasserie',
    'dejeuner',
    'diner',
    'snack',
  ],
  avocat: [
    'avocats',
    'barreau',
    'droit',
    'juridique',
    'contentieux',
    'conseil juridique',
  ],
  notaire: [
    'notaires',
    'notariat',
    'actes',
    'succession',
    'immobilier',
  ],
};

/**
 * Retourne la liste des synonymes pour un terme ou une liste de tokens.
 */
export function getSynonymsForTerm(term: string): string[] {
  const normalized = slugify(term);
  const results = new Set<string>();

  if (normalized) {
    results.add(normalized);
  }

  for (const [key, syns] of Object.entries(SYNONYMS_MAP)) {
    const keyNorm = slugify(key);
    const synsNorm = syns.map((s) => slugify(s));

    if (keyNorm === normalized || synsNorm.includes(normalized)) {
      results.add(keyNorm);
      synsNorm.forEach((s) => results.add(s));
    }
  }

  return Array.from(results);
}

/**
 * Prend une chaîne ou une série de mots et génère tous les tokens de recherche étendus avec synonymes.
 */
export function expandSearchTokens(input: string): string[] {
  const normalized = slugify(input);
  if (!normalized) return [];

  // Mots découpés par les tirets
  const parts = normalized.split('-').filter((p) => p.length >= 2);
  const tokenSet = new Set<string>();

  // Ajouter la chaîne complète
  tokenSet.add(normalized);

  // Pour chaque mot
  for (const part of parts) {
    tokenSet.add(part);
    const syns = getSynonymsForTerm(part);
    for (const syn of syns) {
      tokenSet.add(syn);
    }
  }

  return Array.from(tokenSet);
}

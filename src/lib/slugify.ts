// src/lib/slugify.ts
// Génère des slugs URL-propres en français

/**
 * Convertit un texte en slug URL-compatible.
 * Ex: "Clinique Médicale El Jadida" → "clinique-medicale-el-jadida"
 */
export function slugify(text: string): string {
  return text
    .toString()
    .normalize('NFD')                  // Décompose les accents
    .replace(/[\u0300-\u036f]/g, '')   // Supprime les diacritiques
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')     // Garde seulement alphanum, espaces, tirets
    .replace(/\s+/g, '-')             // Espaces → tirets
    .replace(/-+/g, '-')              // Tirets multiples → un seul
    .replace(/^-|-$/g, '');           // Supprime tirets en début/fin
}

/**
 * Génère un slug unique en ajoutant un suffixe si nécessaire.
 * À utiliser avec une vérification en base.
 */
export function slugifyUnique(text: string, suffix?: number): string {
  const base = slugify(text);
  return suffix ? `${base}-${suffix}` : base;
}

// src/types/index.ts
// Types TypeScript partagés dans tout le projet

export type User = Record<string, unknown> & { id: string; name?: string | null; email?: string | null };
export type Category = Record<string, unknown> & { id: string | number; nom?: string; slug?: string; rubrique?: string | null; icone?: string | null; couleur: string | null };
export type Photo = { id: string | number; url: string };
export type Review = { id: string | number; note: number; commentaire?: string | null; auteurNom?: string | null; statut?: string };
export type Listing = {
  id: string | number;
  slug: string;
  nom: string;
  description?: string | null;
  adresse?: string | null;
  ville?: string | null;
  quartier?: string | null;
  telephone?: string | null;
  telephone2?: string | null;
  whatsapp?: string | null;
  email?: string | null;
  siteWeb?: string | null;
  horaires?: string | null;
  lat?: number | null;
  lng?: number | null;
  plan?: string | null;
  verified?: boolean;
  mise_en_avant?: boolean;
  notesMoyenne?: number | null;
  vues?: number;
  specialite?: string | null;
  image?: string | null;
  logoUrl?: string | null;
  profileImageUrl?: string | null;
  googleMapsUrl?: string | null;
  googlePlaceId?: string | null;
  ice?: string | null;
};
export type PharmacieDeGarde = Record<string, unknown>;
export type Annonce = Record<string, unknown>;
export type Article = Record<string, unknown>;
export type Message = Record<string, unknown>;
export type City = Record<string, unknown>;
export type Brand = Record<string, unknown>;
export type QuoteRequest = Record<string, unknown>;
export type Event = Record<string, unknown>;
export type Synonym = Record<string, unknown>;
export type StatEvent = Record<string, unknown>;
export type Claim = Record<string, unknown>;
export type ErrorReport = Record<string, unknown>;

// ── Listing enrichi (avec relations) ────────────────────
export type ListingWithRelations = Listing & {
  categorie: Category;
  auteur?: Pick<User, 'id' | 'name' | 'email'> | null;
  photos: Photo[];
  reviews: Review[];
  _count?: { reviews: number; vues: number };
};

export type ListingPlan = 'free' | 'basic' | 'premium' | 'sponsor';

export type ListingCard = Pick<
  Listing,
  'id' | 'slug' | 'nom' | 'adresse' | 'telephone' | 'whatsapp' |
  'verified' | 'mise_en_avant' | 'notesMoyenne' | 'vues' | 'horaires' | 'specialite'
> & {
  plan?: ListingPlan | string | null;
  categorie: Pick<Category, 'nom' | 'slug' | 'icone' | 'couleur'>;
  coverPhoto?: string;
  nbAvis?: number;
  googleMapsUrl?: string | null;
  googlePlaceId?: string | null;
  lat?: number | null;
  lng?: number | null;
  description?: string | null;
  recommandee?: boolean;
  photos?: { id?: string; url: string; alt?: string | null }[];
  quartier?: string | null;
  ville?: string | null;
};

// ── Horaires ────────────────────────────────────────────
export type JourSemaine = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export type Horaires = {
  [key in JourSemaine]?: string; // ex: "9h-18h" | "Fermé" | "8h-12h / 15h-19h"
};

// ── Réseaux sociaux ─────────────────────────────────────
export type ReseauxSociaux = {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  youtube?: string;
};

// ── Filtres de liste ─────────────────────────────────────
export type ListingFilters = {
  q?: string;           // Recherche textuelle
  categorie?: string;   // Slug catégorie
  specialite?: string;
  ouvert?: boolean;     // Ouvert maintenant
  verified?: boolean;
  page?: number;
  tri?: 'recent' | 'note' | 'vues' | 'nom';
  vue?: 'grille' | 'liste' | 'carte';
};

// ── Annonce immobilier enrichie ───────────────────────────
export type AnnonceWithPhotos = Annonce & {
  photos: { url: string; urlThumb?: string | null; estCover: boolean }[];
  auteur?: Pick<User, 'id' | 'name' | 'telephone'> | null;
};

// ── Pharmacie de garde enrichie ───────────────────────────
export type GardeWithPharmacie = PharmacieDeGarde & {
  pharmacie: Pick<Listing, 'id' | 'slug' | 'nom' | 'adresse' | 'telephone' | 'lat' | 'lng'>;
};

// ── Article enrichi ───────────────────────────────────────
export type ArticleWithAuteur = Article & {
  auteur: Pick<User, 'id' | 'name' | 'avatar'>;
};

// ── Réponses d'API ────────────────────────────────────────
export type ApiResponse<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
  details?: Record<string, string[]>;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

// ── Session NextAuth étendue ──────────────────────────────
export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: 'VISITEUR' | 'PROFESSIONNEL' | 'ADMIN' | 'SUPER_ADMIN';
  image?: string;
};

// ── Formulaires ───────────────────────────────────────────
export type AddListingFormData = {
  nom: string;
  categorieId: string;
  sousCategorie?: string;
  description?: string;
  adresse: string;
  lat?: number;
  lng?: number;
  telephone?: string;
  whatsapp?: string;
  email?: string;
  siteWeb?: string;
  specialite?: string;
  horaires?: Horaires;
  reseauxSociaux?: ReseauxSociaux;
};

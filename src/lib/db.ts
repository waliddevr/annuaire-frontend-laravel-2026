import {
  getCategories,
  getFiches,
  getFiche,
  getArticles,
  getArticle,
  getEvents,
  getEvent,
  getPharmaciesGarde,
  getStats,
  postSubmission,
  type FicheDTO,
  type CategoryDTO,
  type ArticleDTO,
  type EventDTO,
  type PharmacieGardeDTO,
} from '@/lib/api';

import { resolveMediaUrl } from '@/lib/listingMedia';
import { normalizeSearchText } from '@/lib/slug';

type MappedReview = {
  id: string;
  note: number;
  titre?: string | null;
  contenu: string;
  createdAt: Date;
  auteur: { name: string; avatar?: string | null };
};

function mapFicheToListing(f: FicheDTO) {
  const rawImgs = Array.isArray(f.images) ? f.images : [];
  const resolvedLogo = resolveMediaUrl(f.logo);
  const imgs = rawImgs.map(resolveMediaUrl).filter((u): u is string => Boolean(u));
  const primaryImage = resolvedLogo || imgs[0] || null;
  const galleryOnly = primaryImage
    ? imgs.filter((u) => u.toLowerCase() !== primaryImage.toLowerCase())
    : imgs;

  return {
    id: String(f.id),
    slug: f.slug,
    nom: f.name,
    description: f.description ?? null,
    adresse: f.address,
    ville: f.city || 'Casablanca',
    quartier: f.quartier || 'Quartier des Hôpitaux',
    lat: f.coordinates?.lat ?? null,
    lng: f.coordinates?.lng ?? null,
    telephone: f.contact?.phone ?? null,
    telephone2: f.contact?.phone2 ?? null,
    whatsapp: f.contact?.whatsapp ?? null,
    email: f.contact?.email ?? null,
    siteWeb: f.contact?.website ?? null,
    facebook: f.social?.facebook ?? null,
    instagram: f.social?.instagram ?? null,
    linkedin: f.social?.linkedin ?? null,
    googleMapsUrl: f.google_maps_url ?? null,
    googlePlaceId: null as string | null,
    horaires: f.horaires ? JSON.stringify(f.horaires) : null,
    image: primaryImage,
    coverPhoto: imgs[0] || undefined,
    profileImageUrl: imgs[0] || null,
    logoUrl: resolvedLogo,
    galleryImages: galleryOnly.length > 0 ? JSON.stringify(galleryOnly) : null,
    photos: imgs.map((url, idx) => ({ id: String(idx), url })),
    images: imgs.map((url, idx) => ({ id: String(idx), url, position: idx })),
    ice: f.ice ?? null,
    rc: null as string | null,
    formeJuridique: null as string | null,
    anneeCreation: null as number | null,
    recommandee: false,
    plan: f.plan || 'free',
    verified: Boolean(f.is_verified),
    mise_en_avant: Boolean(f.is_featured),
    statut: 'PUBLIE',
    isDemo: false,
    notesMoyenne: null as number | null,
    vues: f.views_count || 0,
    specialite: f.category?.name ?? null,
    produitsServices: null as string | null,
    marques: null as string | null,
    searchText: normalizeSearchText(
      `${f.name} ${f.slug.replace(/-/g, ' ')} ${f.category?.name ?? ''} ${f.category?.group ?? ''} ${f.description ?? ''} ${f.address} ${f.quartier ?? ''} ${f.ice ?? ''}`
    ),
    categorieId: f.category ? String(f.category.id) : '',
    categorie: f.category
      ? {
          id: String(f.category.id),
          nom: f.category.name,
          slug: f.category.slug,
          rubrique: f.category.group,
          icon: null as string | null,
          icone: null as string | null,
          couleur: '#0d9488' as string | null,
          parent: null as { id: string; nom: string; slug: string } | null,
        }
      : {
          id: '0',
          nom: 'Annuaire',
          slug: 'annuaire',
          rubrique: 'Services',
          icon: null as string | null,
          icone: null as string | null,
          couleur: '#0d9488' as string | null,
          parent: null as { id: string; nom: string; slug: string } | null,
        },
    reviews: [] as MappedReview[],
    _count: { reviews: 0, vues: f.views_count || 0 },
    createdAt: f.created_at ? new Date(f.created_at) : new Date(),
    updatedAt: f.created_at ? new Date(f.created_at) : new Date(),
  };
}

function mapCategory(c: CategoryDTO) {
  return {
    id: String(c.id),
    nom: c.name,
    slug: c.slug,
    rubrique: c.group,
    description: c.description ?? null,
    icon: c.icon ?? null,
    icone: c.icon ?? null,
    ordre: 0,
    parent: null as { id: string; nom: string; slug: string } | null,
    _count: { listings: c.fiches_count ?? 0 },
  };
}

function mapArticle(a: ArticleDTO) {
  const pub = a.published_at ? new Date(a.published_at) : new Date();
  const resolvedImage = resolveMediaUrl(a.featured_image);
  return {
    id: String(a.id),
    titre: a.title,
    slug: a.slug,
    contenu: a.content,
    extrait: a.excerpt ?? '',
    image: resolvedImage,
    imageUrl: resolvedImage,
    categorie: a.category ?? 'ACTUALITE',
    publie: true,
    isDemo: false,
    publishedAt: pub,
    createdAt: pub,
    updatedAt: pub,
  };
}

function mapEvent(e: EventDTO) {
  return {
    id: String(e.id),
    titre: e.title,
    slug: e.slug,
    description: e.description ?? '',
    lieu: e.location ?? '',
    ville: 'Casablanca',
    organisateur: null as string | null,
    lienExterne: null as string | null,
    dateDebut: new Date(e.start_date),
    dateFin: e.end_date ? new Date(e.end_date) : null,
    image: resolveMediaUrl(e.image),
    publie: true,
    isDemo: false,
  };
}

function mapPharmacie(p: PharmacieGardeDTO) {
  return {
    id: String(p.id),
    nom: p.name,
    adresse: p.address,
    telephone: p.phone ?? null,
    ville: p.city || 'Casablanca',
    quartier: 'Quartier des Hôpitaux',
    dateDebut: new Date(p.date_debut),
    dateFin: new Date(p.date_fin),
    updatedAt: new Date(),
    typeGarde: 'Nuit & Week-end',
    type: 'NUIT',
    active: true,
    source: null as string | null,
    pharmacie: {
      nom: p.name,
      adresse: p.address,
      telephone: p.phone ?? null,
      whatsapp: null as string | null,
      quartier: 'Quartier des Hôpitaux',
      lat: null as number | null,
      lng: null as number | null,
      slug: null as string | null,
    },
  };
}

async function fetchAllFiches(args?: Record<string, unknown>) {
  const params: Record<string, string> = { per_page: '200' };
  const where = (args?.where ?? {}) as Record<string, unknown>;
  if (typeof where.ice === 'string') params.ice = where.ice;
  if (typeof where.ville === 'string') params.city = where.ville;
  const res = await getFiches(params);
  let items = (res?.data || []).map(mapFicheToListing);

  if (typeof where.telephone === 'object' && where.telephone !== null) {
    const telFilter = where.telephone as { contains?: string };
    if (telFilter.contains) {
      const needle = telFilter.contains.replace(/\D/g, '');
      items = items.filter((i) => (i.telephone || '').replace(/\D/g, '').includes(needle));
    }
  }
  if (typeof where.ice === 'string') {
    const ice = where.ice.trim();
    items = items.filter((i) => i.ice === ice);
  }
  if (typeof args?.take === 'number') {
    items = items.slice(0, args.take);
  }
  return items;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export const prisma = {
  listing: {
    findMany: (args?: any) => fetchAllFiches(args),
    findUnique: async (args?: any) => {
      const key = args?.where?.slug || args?.where?.id;
      if (!key) return null;
      const f = await getFiche(String(key));
      return f ? mapFicheToListing(f) : null;
    },
    findFirst: async (args?: any) => {
      if (args?.where?.slug) {
        const f = await getFiche(args.where.slug);
        return f ? mapFicheToListing(f) : null;
      }
      const list = await fetchAllFiches(args);
      return list[0] ?? null;
    },
    count: async (_args?: any) => {
      const stats = await getStats();
      return stats?.fiches_count ?? 0;
    },
    update: async (_args?: any) => null,
  },
  category: {
    findMany: async (_args?: any) => {
      const res = await getCategories();
      return (res.data || []).map(mapCategory);
    },
    findUnique: async (args?: any) => {
      const res = await getCategories();
      const targetNom = normalizeSearchText(args?.where?.nom?.equals || args?.where?.nom);
      const found = (res.data || []).find(
        (c) =>
          (args?.where?.slug && c.slug === args.where.slug) ||
          (args?.where?.id && String(c.id) === String(args.where.id)) ||
          (targetNom && normalizeSearchText(c.name) === targetNom)
      );
      return found ? mapCategory(found) : null;
    },
    findFirst: async (args?: any) => {
      const res = await getCategories();
      const orList: any[] = Array.isArray(args?.where?.OR) ? args.where.OR : [args?.where].filter(Boolean);
      const found = (res.data || []).find((c) =>
        orList.some((cond) => {
          if (cond?.slug && c.slug === cond.slug) return true;
          if (cond?.id && String(c.id) === String(cond.id)) return true;
          const nomEq = cond?.nom?.equals || (typeof cond?.nom === 'string' ? cond.nom : null);
          if (nomEq && normalizeSearchText(c.name) === normalizeSearchText(nomEq)) return true;
          return false;
        })
      );
      return found ? mapCategory(found) : null;
    },
  },
  article: {
    findMany: async (args?: any) => {
      const cat = typeof args?.where?.categorie === 'string' ? args.where.categorie.toLowerCase() : undefined;
      const list = await getArticles(cat);
      const mapped = (list || []).map(mapArticle);
      return typeof args?.take === 'number' ? mapped.slice(0, args.take) : mapped;
    },
    findUnique: async (args?: any) => {
      if (!args?.where?.slug) return null;
      const a = await getArticle(args.where.slug);
      return a ? mapArticle(a) : null;
    },
  },
  event: {
    findMany: async (args?: any) => {
      const list = await getEvents();
      const mapped = (list || []).map(mapEvent);
      return typeof args?.take === 'number' ? mapped.slice(0, args.take) : mapped;
    },
    findUnique: async (args?: any) => {
      if (!args?.where?.slug) return null;
      const e = await getEvent(args.where.slug);
      return e ? mapEvent(e) : null;
    },
  },
  pharmacieDeGarde: {
    findMany: async (args?: any) => {
      const list = await getPharmaciesGarde(args?.where?.ville);
      return (list || []).map(mapPharmacie);
    },
    findFirst: async (args?: any) => {
      const list = await getPharmaciesGarde(args?.where?.ville);
      return list && list[0] ? mapPharmacie(list[0]) : null;
    },
  },
  review: {
    findMany: async (_args?: any) => [] as MappedReview[],
  },
  city: {
    findMany: async (_args?: any) => [
      { id: '1', nom: 'Casablanca', slug: 'casablanca', region: 'Casablanca-Settat', _count: { listings: 192 } },
      { id: '2', nom: 'Rabat', slug: 'rabat', region: 'Rabat-Salé-Kénitra', _count: { listings: 0 } },
      { id: '3', nom: 'Marrakech', slug: 'marrakech', region: 'Marrakech-Safi', _count: { listings: 0 } },
      { id: '4', nom: 'Tanger', slug: 'tanger', region: 'Tanger-Tétouan-Al Hoceïma', _count: { listings: 0 } },
      { id: '5', nom: 'Fès', slug: 'fes', region: 'Fès-Meknès', _count: { listings: 0 } },
      { id: '6', nom: 'Agadir', slug: 'agadir', region: 'Souss-Massa', _count: { listings: 0 } },
    ],
    findFirst: async (args?: any) => {
      const slug = args?.where?.slug;
      const all = [
        { id: '1', nom: 'Casablanca', slug: 'casablanca', region: 'Casablanca-Settat', _count: { listings: 192 } },
        { id: '2', nom: 'Rabat', slug: 'rabat', region: 'Rabat-Salé-Kénitra', _count: { listings: 0 } },
        { id: '3', nom: 'Marrakech', slug: 'marrakech', region: 'Marrakech-Safi', _count: { listings: 0 } },
        { id: '4', nom: 'Tanger', slug: 'tanger', region: 'Tanger-Tétouan-Al Hoceïma', _count: { listings: 0 } },
        { id: '5', nom: 'Fès', slug: 'fes', region: 'Fès-Meknès', _count: { listings: 0 } },
        { id: '6', nom: 'Agadir', slug: 'agadir', region: 'Souss-Massa', _count: { listings: 0 } },
      ];
      return all.find((c) => c.slug === slug) ?? null;
    },
  },
  annonce: {
    findMany: async (_args?: any) => [] as any[],
  },
  brand: {
    findMany: async (_args?: any) => [] as Array<{ id: string; nom: string; slug: string; logoUrl?: string | null; description?: string | null }>,
  },
  quoteRequest: {
    findMany: async (_args?: any) => [] as Array<Record<string, unknown>>,
    create: async ({ data }: { data: Record<string, unknown> }) => postSubmission('/demandes-devis', data),
  },
  message: {
    create: async ({ data }: { data: Record<string, unknown> }) => postSubmission('/contact', data),
  },
};

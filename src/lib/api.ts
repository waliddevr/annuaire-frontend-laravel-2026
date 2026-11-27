const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.quartierdeshopitaux.ma/api/v1';

export interface CategoryDTO {
  id: number;
  name: string;
  slug: string;
  group: string;
  icon?: string | null;
  description?: string | null;
  fiches_count?: number;
}

export interface FicheDTO {
  id: number;
  name: string;
  slug: string;
  category?: { id: number; name: string; slug: string; group: string };
  plan: 'free' | 'basic' | 'premium' | 'sponsor';
  description?: string | null;
  address: string;
  city?: string;
  quartier?: string;
  coordinates?: { lat: number | null; lng: number | null };
  contact: { phone?: string | null; phone2?: string | null; whatsapp?: string | null; email?: string | null; website?: string | null };
  social?: { facebook?: string | null; instagram?: string | null; linkedin?: string | null };
  google_maps_url?: string | null;
  horaires?: Record<string, string>;
  images?: string[];
  logo?: string | null;
  ice?: string | null;
  is_verified: boolean;
  is_featured: boolean;
  meta_title?: string | null;
  meta_description?: string | null;
  views_count: number;
  created_at?: string;
}

export interface ArticleDTO {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string | null;
  featured_image?: string | null;
  category?: string | null;
  published_at?: string | null;
}

export interface EventDTO {
  id: number;
  title: string;
  slug: string;
  description?: string | null;
  location?: string | null;
  start_date: string;
  end_date?: string | null;
  image?: string | null;
}

export interface PharmacieGardeDTO {
  id: number;
  name: string;
  address: string;
  phone?: string | null;
  city: string;
  date_debut: string;
  date_fin: string;
}

async function fetchAPI<T>(path: string, revalidate = 0): Promise<T | null> {
  try {
    const fetchInit: RequestInit & { next?: { revalidate: number } } =
      revalidate > 0 ? { next: { revalidate } } : { cache: 'no-store' };
    const res = await fetch(`${API_URL}${path}`, fetchInit);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getCategories() {
  return (await fetchAPI<{ data: CategoryDTO[]; grouped: Record<string, CategoryDTO[]> }>('/categories', 600)) || { data: [], grouped: {} };
}

export async function getCategoryBySlug(slug: string) {
  return fetchAPI<{ category: CategoryDTO; fiches: { data: FicheDTO[] } }>(`/categories/${encodeURIComponent(slug)}`, 300);
}

export async function getFiches(params: Record<string, string> = {}) {
  const qs = new URLSearchParams(params).toString();
  return (await fetchAPI<{ data: FicheDTO[]; meta?: any }>(`/fiches${qs ? `?${qs}` : ''}`, 180)) || { data: [] };
}

export async function getFiche(slug: string) {
  const res = await fetchAPI<{ data: FicheDTO }>(`/fiches/${encodeURIComponent(slug)}`, 60);
  return res?.data || null;
}

export async function getFeaturedFiches() {
  return (await fetchAPI<{ data: FicheDTO[] }>('/fiches/featured', 300))?.data || [];
}

export async function searchFiches(query: string) {
  return (await fetchAPI<{ fiches: FicheDTO[]; categories: CategoryDTO[] }>(`/search?q=${encodeURIComponent(query)}`, 60)) || { fiches: [], categories: [] };
}

export async function getArticles(category?: string) {
  const qs = category ? `?category=${encodeURIComponent(category)}` : '';
  return (await fetchAPI<{ data: ArticleDTO[] }>(`/articles${qs}`, 300))?.data || [];
}

export async function getArticle(slug: string) {
  return (await fetchAPI<{ data: ArticleDTO }>(`/articles/${encodeURIComponent(slug)}`, 300))?.data || null;
}

export async function getEvents() {
  return (await fetchAPI<{ data: EventDTO[] }>('/events', 300))?.data || [];
}

export async function getEvent(slug: string) {
  return (await fetchAPI<{ data: EventDTO }>(`/events/${encodeURIComponent(slug)}`, 300))?.data || null;
}

export async function getPharmaciesGarde(ville?: string) {
  const path = ville ? `/pharmacies-garde/${encodeURIComponent(ville)}` : '/pharmacies-garde';
  return (await fetchAPI<{ data: PharmacieGardeDTO[] }>(path, 180))?.data || [];
}

export async function getStats() {
  return (await fetchAPI<{ fiches_count: number; categories_count: number; articles_count: number }>('/stats', 600)) || { fiches_count: 0, categories_count: 0, articles_count: 0 };
}

export async function getSitemapData() {
  return fetchAPI<{
    fiches: { slug: string; updated_at: string }[];
    categories: { slug: string; updated_at: string }[];
    articles: { slug: string; updated_at: string }[];
    events: { slug: string; updated_at: string }[];
  }>('/sitemap-data', 3600);
}

export async function postSubmission(endpoint: '/demandes-devis' | '/claims' | '/contact', payload: Record<string, unknown>) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, data: await res.json().catch(() => ({})) };
}

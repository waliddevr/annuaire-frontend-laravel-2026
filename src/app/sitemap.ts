import type { MetadataRoute } from 'next';
import { getSitemapData } from '@/lib/api';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://quartierdeshopitaux.ma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    '',
    '/annuaire',
    '/quartier-des-hopitaux',
    '/sante',
    '/sante/cliniques',
    '/sante/medecins',
    '/sante/pharmacies',
    '/sante/laboratoires',
    '/sante/urgences',
    '/pharmacies-de-garde',
    '/actualites',
    '/blog',
    '/agenda',
    '/ajouter-entreprise',
    '/demande-de-devis',
    '/contact',
    '/espace-pro',
    '/offres-professionnels',
    '/villes',
    '/a-propos',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const dynamic = await getSitemapData();
  const categoryRoutes = (dynamic?.categories || []).map((c: { slug: string }) => ({
    url: `${BASE_URL}/annuaire/${c.slug}`,
    lastModified: new Date(),
  }));
  const ficheRoutes = (dynamic?.fiches || []).map((f: { slug: string; updated_at?: string }) => ({
    url: `${BASE_URL}/fiche/${f.slug}`,
    lastModified: f.updated_at ? new Date(f.updated_at) : new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...ficheRoutes];
}

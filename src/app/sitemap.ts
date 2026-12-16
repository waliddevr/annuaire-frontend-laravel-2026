// src/app/sitemap.ts
// Plan du site XML officiel pour le Quartier des Hôpitaux, Casablanca (https://quartierdeshopitaux.ma)
// Stratégie anti-cannibalisation : uniquement les URLs canoniques officielles

import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';
import { SHOW_DEMO_DATA } from '@/config/site';
import { SEO_CATEGORIES, CANONICAL_DOMAIN } from '@/config/seoCategories';
import { getAllBlogArticles } from '@/data/blogArticles';

const LAST_STATIC_UPDATE = new Date('2026-12-01T00:00:00.000Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = CANONICAL_DOMAIN;

  // 1. Routes statiques canoniques (pas de new Date() dynamique)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/annuaire`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/quartier-des-hopitaux/appartements-a-louer`, lastModified: new Date('2026-12-16T00:00:00.000Z'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/immobilier`, lastModified: new Date('2026-12-16T00:00:00.000Z'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/pharmacies-de-garde`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/activites`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/offres-professionnels`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/actualites`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/agenda`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/bourse-de-casablanca`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/meteo`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/horaires-prieres`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'daily', priority: 0.7 },
    { url: `${baseUrl}/heure-maroc`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/villes`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/a-propos`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: LAST_STATIC_UPDATE, changeFrequency: 'monthly', priority: 0.5 },
  ];

  // 2. Les Hubs de Catégories Canoniques
  const categoryHubRoutes: MetadataRoute.Sitemap = Object.keys(SEO_CATEGORIES).map((catSlug) => ({
    url: `${baseUrl}/quartier-des-hopitaux/${catSlug}`,
    lastModified: LAST_STATIC_UPDATE,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  // 3. Les Articles de Blog
  const blogArticles = getAllBlogArticles();
  const blogRoutes: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 4. Fiches entreprises actives publiées dans le Quartier des Hôpitaux
  const whereListing: Record<string, unknown> = {
    statut: 'PUBLIE',
    ville: 'Casablanca',
    quartier: 'Quartier des Hôpitaux',
  };
  if (!SHOW_DEMO_DATA) {
    whereListing.isDemo = false;
  }

  const listings = await prisma.listing.findMany({
    where: whereListing,
    select: { slug: true, updatedAt: true },
  });

  const listingRoutes: MetadataRoute.Sitemap = listings.map((l) => ({
    url: `${baseUrl}/fiche/${l.slug}`,
    lastModified: l.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryHubRoutes, ...blogRoutes, ...listingRoutes];
}

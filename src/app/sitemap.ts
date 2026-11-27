// src/app/sitemap.ts
// Plan du site XML officiel pour le Quartier des Hôpitaux, Casablanca (https://quartierdeshopitaux.ma)
// Stratégie anti-cannibalisation : uniquement les URLs canoniques officielles

import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';
import { SHOW_DEMO_DATA } from '@/config/site';
import { SEO_CATEGORIES, CANONICAL_DOMAIN } from '@/config/seoCategories';
import { getAllBlogArticles } from '@/data/blogArticles';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = CANONICAL_DOMAIN;

  // 1. Routes statiques canoniques
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/annuaire`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/pharmacies-de-garde`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${baseUrl}/activites`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/recherche`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/offres-professionnels`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];

  // 2. Les 12 Hubs de Catégories Canoniques
  const categoryHubRoutes: MetadataRoute.Sitemap = Object.keys(SEO_CATEGORIES).map((catSlug) => ({
    url: `${baseUrl}/quartier-des-hopitaux/${catSlug}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  // 3. Les 4 Articles de Blog Nationaux
  const blogArticles = getAllBlogArticles();
  const blogRoutes: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 4. Fiches entreprises actives publiées dans le Quartier des Hôpitaux
  const whereListing: any = {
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

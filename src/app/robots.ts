// src/app/robots.ts
import { MetadataRoute } from 'next';
import { CANONICAL_DOMAIN } from '@/config/seoCategories';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = CANONICAL_DOMAIN;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/gate/', '/api/admin/', '/api/', '/auth/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

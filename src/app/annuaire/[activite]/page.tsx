// src/app/annuaire/[activite]/page.tsx
// Redirection permanente 308 vers la route canonique : /quartier-des-hopitaux/[activite]

import { permanentRedirect } from 'next/navigation';
import { safeDecode, slugify } from '@/lib/slug';

export const revalidate = 1800;

interface Props {
  params: Promise<{ activite: string }>;
  searchParams: Promise<{ tri?: string; verifie?: string }>;
}

export default async function ActiviteAnnuaireRedirect({ params, searchParams }: Props) {
  const { activite } = await params;
  const { tri, verifie } = await searchParams;

  const decoded = safeDecode(activite);
  const normalizedSlug = slugify(decoded);

  const queryParts: string[] = [];
  if (tri) queryParts.push(`tri=${encodeURIComponent(tri)}`);
  if (verifie) queryParts.push(`verifie=${encodeURIComponent(verifie)}`);
  const qs = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';

  permanentRedirect(`/quartier-des-hopitaux/${normalizedSlug}${qs}`);
}

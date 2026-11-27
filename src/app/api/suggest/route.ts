import { NextRequest, NextResponse } from 'next/server';
import { getCategories, searchFiches } from '@/lib/api';
import { normalizeSearchText } from '@/lib/slug';

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') || '').trim();
  const normQ = normalizeSearchText(q);
  if (normQ.length < 2) {
    return NextResponse.json({ categories: [], listings: [], didYouMean: null });
  }

  const tokens = normQ.split(' ').filter(Boolean);
  const [catRes, searchRes] = await Promise.all([
    getCategories(),
    searchFiches(q),
  ]);

  const matchedCats = (searchRes.categories && searchRes.categories.length > 0)
    ? searchRes.categories
    : (catRes.data || []).filter((c) => {
        const normCat = normalizeSearchText(`${c.name} ${c.slug.replace(/-/g, ' ')} ${c.group}`);
        return tokens.every((t) => normCat.includes(t));
      });

  const seenCatSlugs = new Set<string>();
  const categories = matchedCats
    .filter((c) => {
      if (seenCatSlugs.has(c.slug)) return false;
      seenCatSlugs.add(c.slug);
      return true;
    })
    .slice(0, 6)
    .map((c) => ({
      label: c.name,
      slug: c.slug,
      href: `/quartier-des-hopitaux/${c.slug}`,
    }));

  const seenListingIds = new Set<string>();
  const listings = (searchRes.fiches || [])
    .filter((f) => {
      const idKey = String(f.id);
      if (seenListingIds.has(idKey)) return false;
      seenListingIds.add(idKey);
      return true;
    })
    .slice(0, 8)
    .map((f) => ({
      id: String(f.id),
      nom: f.name,
      slug: f.slug,
      specialite: f.category?.name || '',
      href: `/fiche/${f.slug}`,
    }));

  return NextResponse.json({
    categories,
    listings,
    didYouMean: null,
  });
}

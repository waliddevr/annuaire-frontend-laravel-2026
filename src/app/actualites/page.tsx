import Link from 'next/link';
import type { Metadata } from 'next';
import { getArticles } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Actualités — Quartier des Hôpitaux Casablanca',
  description: 'Actualités médicales, économiques et locales du Quartier des Hôpitaux à Casablanca.',
};

export default async function ActualitesPage() {
  const articles = await getArticles('actualite');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Actualités</h1>
      <p className="mt-2 text-slate-600">Les dernières nouvelles du Quartier des Hôpitaux et du secteur santé à Casablanca.</p>

      {articles.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Aucun article publié pour le moment.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.id}
              href={`/actualites/${a.slug}`}
              className="group rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {a.featured_image && (
                <img src={a.featured_image} alt={a.title} className="h-44 w-full object-cover" />
              )}
              <div className="p-5">
                <h2 className="font-bold text-slate-900 group-hover:text-teal-700">{a.title}</h2>
                {a.excerpt && <p className="mt-2 text-sm text-slate-600 line-clamp-3">{a.excerpt}</p>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

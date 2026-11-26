import Link from 'next/link';
import type { Metadata } from 'next';
import { getArticles } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Blog & Guides pratiques — Quartier des Hôpitaux',
  description: 'Guides santé, conseils pratiques et dossiers sur les services du Quartier des Hôpitaux à Casablanca.',
};

export default async function BlogPage() {
  const articles = await getArticles('blog');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Blog &amp; Guides</h1>
      <p className="mt-2 text-slate-600">Conseils, guides pratiques et dossiers locaux.</p>

      {articles.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Aucun article de blog publié pour le moment.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.id}
              href={`/blog/${a.slug}`}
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

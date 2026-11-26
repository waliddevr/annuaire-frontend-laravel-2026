import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getArticle } from '@/lib/api';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: 'Article introuvable' };
  return {
    title: article.title,
    description: article.excerpt || undefined,
  };
}

export default async function ActualiteDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/actualites" className="text-sm text-teal-700 hover:underline">
        ← Retour aux actualités
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{article.title}</h1>
      {article.published_at && (
        <p className="mt-2 text-sm text-slate-500">Publié le {new Date(article.published_at).toLocaleDateString('fr-FR')}</p>
      )}
      {article.featured_image && (
        <img src={article.featured_image} alt={article.title} className="mt-6 w-full rounded-xl object-cover max-h-96" />
      )}
      <div className="mt-8 prose prose-slate max-w-none whitespace-pre-line text-slate-700 leading-relaxed">
        {article.content}
      </div>
    </article>
  );
}

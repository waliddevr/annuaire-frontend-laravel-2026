// src/app/actualites/[slug]/page.tsx
import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SafeImage } from '@/components/ui/SafeImage';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: 'Article non trouvé' };

  return {
    title: `${article.titre} | Actualités Quartier des Hôpitaux`,
    description: article.extrait || article.titre,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { auteur: { select: { name: true } } },
  });

  if (!article) notFound();

  return (
    <div id="page">
      <section className="hero_in short">
        <div className="wrapper">
          <div className="container">
            <h1>{article.titre}</h1>
            <p>
              Publié le{' '}
              {article.publishedAt
                ? new Date(article.publishedAt).toLocaleDateString('fr-MA', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : ''}
            </p>
          </div>
        </div>
      </section>

      <div className="container margin_60_35">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <nav aria-label="breadcrumb" className="mb-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link href="/">Accueil</Link></li>
                <li className="breadcrumb-item"><Link href="/actualites">Actualités</Link></li>
                <li className="breadcrumb-item active">{article.titre}</li>
              </ol>
            </nav>

            <article className="blog-post">
              {article.imageUrl && (
                <div className="mb-4 rounded-3 overflow-hidden shadow-sm" style={{ maxHeight: '380px' }}>
                  <SafeImage
                    src={article.imageUrl}
                    fallbackSrc="/img/sections/tramway_station_hopitaux.jpg"
                    alt={article.titre}
                    style={{ width: '100%', height: '100%', maxHeight: '380px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              )}

              {article.isDemo && (
                <div className="alert alert-warning mb-4">
                  ⚠️ <strong>Information de démonstration</strong> : Cet article est un exemple de contenu fictif.
                </div>
              )}

              <div
                className="article-content"
                style={{ fontSize: '1.05rem', lineHeight: '1.8' }}
                dangerouslySetInnerHTML={{ __html: article.contenu }}
              />

              <hr className="my-5" />

              <div className="d-flex justify-content-between align-items-center">
                <Link href="/actualites" className="btn btn-outline-secondary">
                  ← Retour aux actualités
                </Link>
                <Link href="/annuaire" className="btn btn-success">
                  Consulter l&apos;annuaire
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}

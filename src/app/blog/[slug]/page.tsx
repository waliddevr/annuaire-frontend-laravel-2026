// src/app/blog/[slug]/page.tsx
// Page d'article de blog individuel avec Schema.org Article & FAQPage
// Stratégie SEO : Capter les requêtes nationales et redistribuer l'autorité vers les hubs locaux

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBlogArticle, getAllBlogArticles } from '@/data/blogArticles';
import { CANONICAL_DOMAIN } from '@/config/seoCategories';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ChevronRight,
  Share2,
  Tag,
  HelpCircle,
  Building2,
  Stethoscope,
} from 'lucide-react';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);

  if (!article) return { title: 'Article introuvable | Blog' };

  return {
    title: {
      absolute: article.title,
    },
    description: article.metaDescription,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords, 'Maroc', 'Casablanca'],
    alternates: {
      canonical: `${CANONICAL_DOMAIN}/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url: `${CANONICAL_DOMAIN}/blog/${article.slug}`,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author.name],
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getBlogArticle(slug);

  if (!article) {
    notFound();
  }

  const allArticles = getAllBlogArticles();
  const otherArticles = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  // Schema.org Article JSON-LD
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.author.name,
      url: CANONICAL_DOMAIN,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Quartier des Hôpitaux — Annuaire',
      url: CANONICAL_DOMAIN,
      logo: {
        '@type': 'ImageObject',
        url: `${CANONICAL_DOMAIN}/img/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${CANONICAL_DOMAIN}/blog/${article.slug}`,
    },
  };

  // Schema.org FAQPage JSON-LD si des questions sont disponibles
  const faqJsonLd = article.faq
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      }
    : null;

  return (
    <>
      {/* Données structurées Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '70px' }}>
        {/* En-tête Article Hero */}
        <section
          style={{
            backgroundColor: '#0c4891',
            color: '#ffffff',
            padding: '50px 0 45px 0',
            borderBottom: '4px solid #ffce00',
          }}
        >
          <div className="container" style={{ maxWidth: '960px' }}>
            {/* Fil d'Ariane */}
            <nav aria-label="breadcrumb" className="mb-3">
              <ol className="breadcrumb mb-0 small" style={{ opacity: 0.85 }}>
                <li className="breadcrumb-item">
                  <Link href="/" className="text-white text-decoration-none">
                    Accueil
                  </Link>
                </li>
                <li className="breadcrumb-item">
                  <Link href="/blog" className="text-white text-decoration-none">
                    Blog
                  </Link>
                </li>
                <li className="breadcrumb-item active text-white text-truncate" aria-current="page" style={{ maxWidth: '280px' }}>
                  {article.category}
                </li>
              </ol>
            </nav>

            <div className="d-flex align-items-center gap-2 mb-3">
              <span
                className="badge text-dark fw-bold px-2 py-1"
                style={{ backgroundColor: '#ffce00', fontSize: '0.78rem' }}
              >
                {article.category}
              </span>
              <span className="text-white-50 small">•</span>
              <div className="d-flex align-items-center gap-1 text-white-50 small">
                <Clock size={13} />
                <span>Lecture : {article.readTime}</span>
              </div>
            </div>

            {/* H1 Officiel */}
            <h1 className="fw-bold mb-3 display-6" style={{ letterSpacing: '-0.5px', lineHeight: '1.25' }}>
              {article.h1}
            </h1>

            {/* Auteur & Date */}
            <div className="d-flex align-items-center gap-3 text-white-50 small flex-wrap">
              <div className="d-flex align-items-center gap-1">
                <User size={14} className="text-white" />
                <span className="text-white">{article.author.name}</span>
                <span>({article.author.role})</span>
              </div>
              <span>•</span>
              <div className="d-flex align-items-center gap-1">
                <Calendar size={14} />
                <span>
                  Mis à jour le{' '}
                  {new Date(article.updatedAt).toLocaleDateString('fr-MA', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Corps de l'Article */}
        <div className="container my-5" style={{ maxWidth: '960px' }}>
          <div className="row g-5">
            {/* Colonne Principale */}
            <div className="col-lg-8">
              <article
                className="p-4 p-md-5 rounded-3 border"
                style={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e2e8f0',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                }}
              >
                {/* Contenu Rich HTML */}
                <div
                  className="article-body-content"
                  style={{
                    color: '#334155',
                    fontSize: '1.02rem',
                    lineHeight: '1.8',
                  }}
                  dangerouslySetInnerHTML={{ __html: article.contentHtml }}
                />

                {/* Section FAQ intégrée si présente */}
                {article.faq && article.faq.length > 0 && (
                  <section className="mt-5 pt-4 border-top" aria-label="Questions fréquentes">
                    <div className="d-flex align-items-center gap-2 mb-3">
                      <HelpCircle size={20} className="text-primary" />
                      <h3 className="fs-5 fw-bold text-dark mb-0">Foire Aux Questions (FAQ)</h3>
                    </div>
                    <div className="accordion" id="faqAccordion">
                      {article.faq.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 mb-3 rounded-2 border"
                          style={{ backgroundColor: '#f8fafc', borderColor: '#e2e8f0' }}
                        >
                          <h4 className="fs-6 fw-bold text-dark mb-2">{item.question}</h4>
                          <p className="small text-secondary mb-0" style={{ lineHeight: '1.65' }}>
                            {item.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Tags Mots-clés */}
                <div className="mt-5 pt-4 border-top">
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <Tag size={14} className="text-muted" />
                    <span className="small fw-semibold text-muted">Mots-clés associés :</span>
                    <span className="badge bg-light text-secondary border px-2 py-1 small">
                      {article.primaryKeyword}
                    </span>
                    {article.secondaryKeywords.map((kw, i) => (
                      <span key={i} className="badge bg-light text-secondary border px-2 py-1 small">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar Sticky Droite */}
            <div className="col-lg-4">
              <aside className="d-flex flex-column gap-4" style={{ position: 'sticky', top: '100px' }}>
                {/* Carte Hub Local Santé */}
                <div
                  className="p-4 rounded-3 border"
                  style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}
                >
                  <div className="d-flex align-items-center gap-2 text-primary mb-2">
                    <Stethoscope size={18} style={{ color: '#0c4891' }} />
                    <span className="fw-bold small text-uppercase" style={{ color: '#0c4891' }}>
                      Pôle Médical Casablanca
                    </span>
                  </div>
                  <h4 className="fs-6 fw-bold text-dark mb-2">
                    Besoin d&apos;un médecin ou d&apos;une clinique ?
                  </h4>
                  <p className="small text-secondary mb-3" style={{ lineHeight: '1.6' }}>
                    Accédez à plus de 38 cliniques, spécialistes, pharmacies et laboratoires au Quartier des Hôpitaux.
                  </p>
                  <Link
                    href="/quartier-des-hopitaux/sante-medical"
                    className="btn btn-sm btn-primary w-100 fw-semibold"
                  >
                    Voir l&apos;annuaire médical →
                  </Link>
                </div>

                {/* Carte Hub Local B2B */}
                <div
                  className="p-4 rounded-3 border"
                  style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}
                >
                  <div className="d-flex align-items-center gap-2 text-primary mb-2">
                    <Building2 size={18} style={{ color: '#0c4891' }} />
                    <span className="fw-bold small text-uppercase" style={{ color: '#0c4891' }}>
                      Pôle Entreprises &amp; B2B
                    </span>
                  </div>
                  <h4 className="fs-6 fw-bold text-dark mb-2">
                    Avocats &amp; Prestataires d&apos;affaires
                  </h4>
                  <p className="small text-secondary mb-3" style={{ lineHeight: '1.6' }}>
                    Coworking, cabinets d&apos;avocats, fiduciaires et services aux entreprises au cœur de Casablanca.
                  </p>
                  <Link
                    href="/quartier-des-hopitaux/entreprises-b2b"
                    className="btn btn-sm btn-outline-primary w-100 fw-semibold"
                  >
                    Consulter le pôle B2B →
                  </Link>
                </div>

                {/* Autres Guides */}
                <div
                  className="p-4 rounded-3 border"
                  style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0' }}
                >
                  <h4 className="fs-6 fw-bold text-dark mb-3">Autres guides à lire</h4>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                    {otherArticles.map((other) => (
                      <li key={other.slug} className="border-bottom pb-2">
                        <Link
                          href={`/blog/${other.slug}`}
                          className="text-decoration-none text-dark fw-medium small hover-primary d-block"
                          style={{ lineHeight: '1.4' }}
                        >
                          {other.title}
                        </Link>
                        <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                          Lecture {other.readTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

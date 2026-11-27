// src/app/blog/page.tsx
// Page index du Blog & Guides de l'Annuaire du Quartier des Hôpitaux, Casablanca

import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllBlogArticles } from '@/data/blogArticles';
import { CANONICAL_DOMAIN } from '@/config/seoCategories';
import { BookOpen, Clock, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: 'Blog & Guides Pratiques — Annuaires & Santé à Casablanca | Quartier des Hôpitaux',
  },
  description:
    'Guides pratiques, comparatifs des meilleurs annuaires au Maroc, conseils pour trouver un médecin et panorama des entreprises au Quartier des Hôpitaux, Casablanca.',
  alternates: {
    canonical: `${CANONICAL_DOMAIN}/blog`,
  },
};

export default function BlogIndexPage() {
  const articles = getAllBlogArticles();

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '60px' }}>
      {/* Hero Header */}
      <section
        style={{
          backgroundColor: '#0c4891',
          color: '#ffffff',
          padding: '60px 0 50px 0',
          borderBottom: '4px solid #ffce00',
        }}
      >
        <div className="container" style={{ maxWidth: '1140px' }}>
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0 small" style={{ opacity: 0.85 }}>
              <li className="breadcrumb-item">
                <Link href="/" className="text-white text-decoration-none">
                  Accueil
                </Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                Blog &amp; Guides
              </li>
            </ol>
          </nav>
          <div className="d-flex align-items-center gap-2 mb-2">
            <span
              className="badge px-2 py-1 fw-bold text-dark"
              style={{ backgroundColor: '#ffce00', fontSize: '0.78rem' }}
            >
              Éditorial &amp; Décryptages
            </span>
          </div>
          <h1 className="fw-bold mb-3 display-6" style={{ letterSpacing: '-0.5px' }}>
            Guides &amp; Actualités : Annuaires, Santé &amp; Entreprises au Maroc
          </h1>
          <p className="lead mb-0 text-white-50" style={{ maxWidth: '800px', fontSize: '1.05rem' }}>
            Retrouvez nos analyses d&apos;experts, comparatifs d&apos;annuaires professionnels au Maroc et guides pratiques pour trouver vos médecins et partenaires au Quartier des Hôpitaux à Casablanca.
          </p>
        </div>
      </section>

      {/* Liste des Articles */}
      <section className="container my-5" style={{ maxWidth: '1140px' }}>
        <div className="row g-4">
          {articles.map((article) => (
            <div key={article.slug} className="col-lg-6">
              <article
                className="card h-100 border-0 rounded-3 shadow-sm d-flex flex-column"
                style={{
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  overflow: 'hidden',
                  backgroundColor: '#ffffff',
                }}
              >
                <div className="card-body p-4 d-flex flex-column flex-grow-1">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span
                      className="badge text-primary bg-primary-subtle border border-primary-subtle fw-semibold px-2 py-1"
                      style={{ fontSize: '0.75rem' }}
                    >
                      {article.category}
                    </span>
                    <div className="d-flex align-items-center gap-1 text-muted small">
                      <Clock size={13} />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <h2 className="fs-5 fw-bold text-dark mb-2" style={{ lineHeight: '1.4' }}>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-dark text-decoration-none hover-primary"
                    >
                      {article.h1}
                    </Link>
                  </h2>

                  <p className="text-secondary small line-height-lg mb-4 flex-grow-1">
                    {article.excerpt}
                  </p>

                  <div className="pt-3 border-top d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-1 text-muted" style={{ fontSize: '0.8rem' }}>
                      <Calendar size={13} />
                      <span>
                        {new Date(article.publishedAt).toLocaleDateString('fr-MA', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="btn btn-sm btn-outline-primary fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      <span>Lire le guide</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* Bannière de Maillage Local */}
        <div
          className="mt-5 p-4 rounded-3 text-center border"
          style={{
            backgroundColor: '#ffffff',
            borderColor: '#e2e8f0',
          }}
        >
          <h3 className="fs-5 fw-bold text-dark mb-2">
            Recherchez-vous un praticien ou un commerce au Quartier des Hôpitaux ?
          </h3>
          <p className="text-secondary small mb-3" style={{ maxWidth: '650px', margin: '0 auto' }}>
            Consultez notre annuaire local géolocalisé pour accéder aux fiches certifiées des médecins, cliniques, pharmacies et entreprises de Casablanca.
          </p>
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Link href="/" className="btn btn-primary btn-sm px-3 fw-semibold">
              Accéder à l&apos;annuaire du quartier
            </Link>
            <Link
              href="/quartier-des-hopitaux/sante-medical"
              className="btn btn-outline-secondary btn-sm px-3 fw-semibold"
            >
              Pôle Santé &amp; Médical
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

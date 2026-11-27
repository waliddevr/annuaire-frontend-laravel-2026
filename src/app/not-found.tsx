// src/app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="py-5" style={{ backgroundColor: '#f8fafc', minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-xl-6 col-lg-8">
            <div className="card border shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <div className="fw-bold mb-2" style={{ fontSize: '4.5rem', lineHeight: 1, color: '#0c4891' }}>
                404
              </div>
              <h1 className="fw-bold fs-2 text-dark mb-3">Page introuvable</h1>
              <p className="text-secondary mb-4">
                Désolé, la fiche ou la page que vous recherchez n&apos;existe pas ou a été déplacée.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link
                  href="/"
                  className="btn fw-bold px-4 py-2"
                  style={{ backgroundColor: '#ffce00', color: '#111827', borderRadius: '8px' }}
                >
                  Retour à l&apos;accueil
                </Link>
                <Link
                  href="/annuaire"
                  className="btn fw-bold px-4 py-2"
                  style={{ backgroundColor: '#0c4891', color: '#ffffff', borderRadius: '8px' }}
                >
                  Consulter l&apos;annuaire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

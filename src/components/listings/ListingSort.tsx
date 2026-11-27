'use client';
// src/components/listings/ListingSort.tsx
// Barre de tri et filtres 100% Yelp avec pills interactifs et sélection de vue

import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface Props {
  totalCount: number;
}

export function ListingSort({ totalCount }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const currentView = searchParams.get('vue') || 'grille';
  const currentTri = searchParams.get('tri') || 'recent';
  const verifiedOnly = searchParams.get('verifie') === '1';

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  function toggleParam(key: string, currentValue: boolean) {
    const params = new URLSearchParams(searchParams.toString());
    if (currentValue) {
      params.delete(key);
    } else {
      params.set(key, '1');
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '12px 0' }}>
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          {/* COMPTEUR & FILTRES RAPIDES YELP */}
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <span className="fw-bold text-dark me-2">
              {totalCount} résultat{totalCount > 1 ? 's' : ''}
            </span>

            <button
              type="button"
              onClick={() => toggleParam('verifie', verifiedOnly)}
              className="btn btn-sm fw-bold"
              style={{
                backgroundColor: verifiedOnly ? 'var(--brand-green)' : 'transparent',
                borderColor: 'var(--brand-green)',
                color: verifiedOnly ? '#fff' : 'var(--brand-green-dark)',
              }}
            >
              ✓ Uniquement Vérifiés
            </button>
          </div>

          {/* TRI & VUES YELP */}
          <div className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center gap-2">
              <span className="small text-muted fw-semibold">Trier :</span>
              <select
                className="form-select form-select-sm"
                style={{ width: 'auto', fontWeight: 600 }}
                value={currentTri}
                onChange={(e) => updateParam('tri', e.target.value)}
              >
                <option value="recent">Recommandés</option>
                <option value="note">Meilleures notes (5★)</option>
                <option value="vues">Les plus consultés</option>
                <option value="nom">Alphabétique (A-Z)</option>
              </select>
            </div>

            <div className="btn-group btn-group-sm">
              <button
                type="button"
                onClick={() => updateParam('vue', 'grille')}
                className={`btn ${currentView === 'grille' ? 'btn-yelp' : 'btn-outline-secondary'}`}
                title="Affichage Grille"
              >
                ▦ Grille
              </button>
              <button
                type="button"
                onClick={() => updateParam('vue', 'liste')}
                className={`btn ${currentView === 'liste' ? 'btn-yelp' : 'btn-outline-secondary'}`}
                title="Affichage Liste"
              >
                ☰ Liste
              </button>
              <button
                type="button"
                onClick={() => updateParam('vue', 'carte')}
                className={`btn ${currentView === 'carte' ? 'btn-yelp' : 'btn-outline-secondary'}`}
                title="Affichage Carte"
              >
                🗺️ Carte
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

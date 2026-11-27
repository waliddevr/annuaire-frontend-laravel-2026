'use client';
// src/components/listings/ListingFilters.tsx

import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface Props {
  categories: { id: string; nom: string; slug: string }[];
  specialites?: string[];
}

export function ListingFilters({ categories, specialites = [] }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  function updateFilter(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === '') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    params.delete('page'); // Réinitialiser pagination lors du changement de filtre
    router.push(`${pathname}?${params.toString()}`);
  }

  const selectedCat = searchParams.get('categorie') || '';
  const selectedSpec = searchParams.get('specialite') || '';
  const isOuvert = searchParams.get('ouvert') === 'true';
  const isVerified = searchParams.get('verifie') === 'true';

  return (
    <aside className="col-lg-3" id="sidebar">
      <div id="filters_col">
        <a data-bs-toggle="collapse" href="#collapseFilters" aria-expanded="false" aria-controls="collapseFilters" id="filters_col_bt">
          Filtres
        </a>
        <div className="collapse show" id="collapseFilters">
          {/* Catégories */}
          <div className="filter_type mb-4">
            <h6 className="fw-bold mb-3">Catégories</h6>
            <select
              className="form-select form-select-sm"
              value={selectedCat}
              onChange={(e) => updateFilter('categorie', e.target.value || null)}
            >
              <option value="">Toutes les catégories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.nom}
                </option>
              ))}
            </select>
          </div>

          {/* Spécialités (si disponibles) */}
          {specialites.length > 0 && (
            <div className="filter_type mb-4">
              <h6 className="fw-bold mb-3">Spécialité médicale</h6>
              <select
                className="form-select form-select-sm"
                value={selectedSpec}
                onChange={(e) => updateFilter('specialite', e.target.value || null)}
              >
                <option value="">Toutes les spécialités</option>
                {specialites.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Statut ouverture */}
          <div className="filter_type mb-3">
            <h6 className="fw-bold mb-2">Disponibilité</h6>
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="ouvert-maintenant"
                checked={isOuvert}
                onChange={(e) => updateFilter('ouvert', e.target.checked ? 'true' : null)}
              />
              <label className="form-check-label" htmlFor="ouvert-maintenant">
                Ouvert maintenant
              </label>
            </div>
            <div className="form-check mt-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="verifie-badge"
                checked={isVerified}
                onChange={(e) => updateFilter('verifie', e.target.checked ? 'true' : null)}
              />
              <label className="form-check-label" htmlFor="verifie-badge">
                Vérifié uniquement
              </label>
            </div>
          </div>

          {/* Réinitialisation */}
          {(selectedCat || selectedSpec || isOuvert || isVerified) && (
            <button
              onClick={() => router.push(pathname)}
              className="btn btn-sm btn-outline-danger w-100 mt-2"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

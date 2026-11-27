'use client';
// src/components/layout/HeaderCompactSearch.tsx
// Champ de recherche compact pour le Header sticky (style Telecontact)
// Même moteur de suggestions floues /api/suggest, croix d'effacement, bouton loupe rouge/noir arrondi
// Sur mobile : icône loupe déclenchant une modale de recherche plein écran

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight, CornerDownLeft } from 'lucide-react';

interface SuggestionCategory {
  nom: string;
  slug: string;
  label: string;
  href: string;
}

interface SuggestionListing {
  id: string;
  nom: string;
  slug: string;
  specialite?: string | null;
  href: string;
}

interface SuggestResponse {
  categories: SuggestionCategory[];
  listings: SuggestionListing[];
  didYouMean?: { original: string; corrected: string; href: string } | null;
}

export function HeaderCompactSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestResponse>({ categories: [], listings: [] });
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Fermeture au clic extérieur
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Autofocus sur mobile à l'ouverture
  useEffect(() => {
    if (mobileSearchOpen && mobileInputRef.current) {
      setTimeout(() => mobileInputRef.current?.focus(), 100);
    }
  }, [mobileSearchOpen]);

  // Appel API de suggestion avec debouncing
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions({ categories: [], listings: [] });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    debounceTimerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions({
            categories: data.categories || [],
            listings: data.listings || [],
            didYouMean: data.didYouMean || null,
          });
          setIsOpen(true);
        }
      } catch (err) {
        console.error('Erreur header suggest:', err);
      } finally {
        setIsLoading(false);
      }
    }, 220);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [query]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setIsOpen(false);
    setMobileSearchOpen(false);
    router.push(`/recherche?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSelect = (href: string) => {
    setIsOpen(false);
    setMobileSearchOpen(false);
    router.push(href);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions({ categories: [], listings: [] });
    setIsOpen(false);
  };

  const hasSuggestions =
    suggestions.categories.length > 0 ||
    suggestions.listings.length > 0 ||
    Boolean(suggestions.didYouMean);

  return (
    <>
      {/* ── VERSION DESKTOP COMPACTE (Centrée dans le header jaune) ── */}
      <div className="tlc-header-search-wrap tlc-header-search-wrapper tlc-header-compact-search d-none d-md-flex" ref={containerRef}>
        <form onSubmit={handleSubmit} className="tlc-header-search-form" role="search">
          <input
            ref={inputRef}
            id="tlc-header-search-input"
            type="text"
            className="tlc-header-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (query.trim().length >= 2 && hasSuggestions) setIsOpen(true);
            }}
            placeholder="Médecin, clinique, spécialité, nom…"
            aria-label="Recherche rapide dans l'annuaire"
            autoComplete="off"
            spellCheck="false"
          />

          {query && (
            <button
              type="button"
              className="tlc-header-clear-btn"
              onClick={handleClear}
              aria-label="Effacer la recherche"
            >
              <X size={15} />
            </button>
          )}

          {/* Bouton loupe rouge/noir arrondi Telecontact */}
          <button
            type="submit"
            className="tlc-header-search-btn"
            aria-label="Lancer la recherche"
          >
            <Search size={16} />
          </button>
        </form>

        {/* Menu déroulant de suggestions Desktop */}
        {isOpen && hasSuggestions && (
          <div className="tlc-header-dropdown" id="tlc-header-suggest-list" role="listbox">
            {suggestions.didYouMean && (
              <div
                className="tlc-header-suggest-dym"
                onClick={() => handleSelect(suggestions.didYouMean!.href)}
                role="option"
                aria-selected="false"
              >
                <span>Voulez-vous dire : <strong>{suggestions.didYouMean.corrected}</strong> ?</span>
                <ArrowRight size={13} />
              </div>
            )}

            {suggestions.categories.length > 0 && (
              <div className="tlc-header-suggest-group">
                <div className="tlc-header-group-title">Spécialités & Catégories</div>
                {suggestions.categories.map((c) => (
                  <div
                    key={c.slug}
                    className="tlc-header-suggest-item"
                    onClick={() => handleSelect(c.href)}
                    role="option"
                    aria-selected="false"
                  >
                    <span className="tlc-header-item-label">{c.label}</span>
                    <span className="tlc-header-badge">Catégorie</span>
                  </div>
                ))}
              </div>
            )}

            {suggestions.listings.length > 0 && (
              <div className="tlc-header-suggest-group">
                <div className="tlc-header-group-title">Professionnels & Établissements</div>
                {suggestions.listings.map((l) => (
                  <div
                    key={l.id}
                    className="tlc-header-suggest-item"
                    onClick={() => handleSelect(l.href)}
                    role="option"
                    aria-selected="false"
                  >
                    <div>
                      <span className="tlc-header-item-label">{l.nom}</span>
                      {l.specialite && (
                        <span className="tlc-header-item-sub"> · {l.specialite}</span>
                      )}
                    </div>
                    <span className="tlc-header-badge tlc-badge-pro">Fiche</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── BOUTON LOUPE MOBILE (Déclencheur) ── */}
      <button
        type="button"
        className="tlc-mobile-search-trigger d-md-none"
        onClick={() => setMobileSearchOpen(true)}
        aria-label="Ouvrir la recherche"
      >
        <Search size={22} />
      </button>

      {/* ── MODALE PLEIN ÉCRAN MOBILE TELECONTACT ── */}
      {mobileSearchOpen && (
        <div
          className="tlc-mobile-search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Recherche dans le Quartier des Hôpitaux"
        >
          <div className="tlc-mobile-search-header">
            <form onSubmit={handleSubmit} className="tlc-mobile-search-form" role="search">
              <Search size={18} className="tlc-mobile-search-icon" aria-hidden="true" />
              <input
                ref={mobileInputRef}
                type="text"
                className="tlc-mobile-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Médecin, clinique, spécialité…"
                aria-label="Recherche au Quartier des Hôpitaux"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  className="tlc-mobile-clear-btn"
                  onClick={handleClear}
                  aria-label="Effacer"
                >
                  <X size={18} />
                </button>
              )}
            </form>
            <button
              type="button"
              className="tlc-mobile-close-btn"
              onClick={() => setMobileSearchOpen(false)}
              aria-label="Fermer la recherche"
            >
              Annuler
            </button>
          </div>

          <div className="tlc-mobile-search-body">
            {isLoading && (
              <div className="p-3 text-secondary small">Recherche en cours…</div>
            )}

            {suggestions.didYouMean && (
              <div
                className="tlc-mobile-suggest-dym"
                onClick={() => handleSelect(suggestions.didYouMean!.href)}
              >
                <span>Voulez-vous dire : <strong>{suggestions.didYouMean.corrected}</strong> ?</span>
                <ArrowRight size={15} />
              </div>
            )}

            {suggestions.categories.length > 0 && (
              <div className="tlc-mobile-group">
                <div className="tlc-mobile-group-title">Spécialités & Catégories</div>
                {suggestions.categories.map((c) => (
                  <div
                    key={c.slug}
                    className="tlc-mobile-item"
                    onClick={() => handleSelect(c.href)}
                  >
                    <span>{c.label}</span>
                    <ArrowRight size={14} className="text-muted" />
                  </div>
                ))}
              </div>
            )}

            {suggestions.listings.length > 0 && (
              <div className="tlc-mobile-group">
                <div className="tlc-mobile-group-title">Professionnels & Établissements</div>
                {suggestions.listings.map((l) => (
                  <div
                    key={l.id}
                    className="tlc-mobile-item"
                    onClick={() => handleSelect(l.href)}
                  >
                    <div>
                      <div className="fw-bold">{l.nom}</div>
                      {l.specialite && <div className="small text-muted">{l.specialite}</div>}
                    </div>
                    <ArrowRight size={14} className="text-muted" />
                  </div>
                ))}
              </div>
            )}

            {query.trim().length >= 2 && !isLoading && !hasSuggestions && (
              <div className="p-4 text-center">
                <p className="text-muted mb-3">Aucun résultat immédiat pour « {query.trim()} »</p>
                <button
                  type="button"
                  className="btn btn-warning fw-bold w-100"
                  onClick={() => handleSubmit()}
                >
                  Rechercher dans tout l’annuaire
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

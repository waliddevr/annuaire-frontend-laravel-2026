'use client';
// src/components/home/TelecontactSearch.tsx
// Hero Banner & Moteur de recherche officiel Quartier des Hôpitaux (1248x363)
// Panneau de suggestions au premier plan absolu (overflow visible, z-index 1000)
// Tolérance aux fautes (Levenshtein + Trigrammes), navigation clavier, WAI-ARIA

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface SuggestCategory {
  label: string;
  slug: string;
  href: string;
}

interface SuggestListing {
  id: string;
  nom: string;
  slug: string;
  specialite: string;
  href: string;
}

interface DidYouMean {
  original: string;
  corrected: string;
  href: string;
}

interface SuggestResponse {
  categories: SuggestCategory[];
  listings: SuggestListing[];
  didYouMean?: DidYouMean | null;
  timeMs?: number;
}

interface TelecontactSearchProps {
  specialties?: string[];
}

const POPULAR_SEARCHES = [
  { label: 'Gynécologue', slug: 'gynecologie-obstetrique-fertilite', href: '/quartier-des-hopitaux/gynecologie-obstetrique-fertilite', badge: 'Populaire' },
  { label: 'Dentiste', slug: 'dentistes', href: '/quartier-des-hopitaux/dentistes', badge: 'Populaire' },
  { label: 'Pharmacie de garde', slug: 'pharmacies-de-garde', href: '/pharmacies-de-garde', badge: 'Urgence' },
  { label: 'Radiologie', slug: 'radiologie', href: '/quartier-des-hopitaux/radiologie', badge: 'Populaire' },
];

export function TelecontactSearch({ specialties = [] }: TelecontactSearchProps) {
  const router = useRouter();

  // 3 onglets stricts : Par spécialité / Par téléphone / Par ICE
  const [activeTab, setActiveTab] = useState<'specialite' | 'telephone' | 'ice'>('specialite');

  // Saisie utilisateur
  const [query, setQuery] = useState('');
  const [phone, setPhone] = useState('');
  const [ice, setIce] = useState('');

  // États du menu déroulant
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestResponse>({ categories: [], listings: [] });
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Construction de la liste aplatie pour la navigation au clavier
  const flattenedItems: { type: string; label: string; href: string }[] = [];

  if (query.trim().length === 0) {
    for (const pop of POPULAR_SEARCHES) {
      flattenedItems.push({ type: 'popular', label: pop.label, href: pop.href });
    }
  } else if (query.trim().length >= 2) {
    if (suggestions.didYouMean) {
      flattenedItems.push({
        type: 'didYouMean',
        label: `Voulez-vous dire : ${suggestions.didYouMean.corrected} ?`,
        href: suggestions.didYouMean.href,
      });
    }

    for (const cat of suggestions.categories) {
      flattenedItems.push({ type: 'category', label: cat.label, href: cat.href });
    }

    for (const item of suggestions.listings) {
      flattenedItems.push({ type: 'listing', label: item.nom, href: item.href });
    }

    // Si aucun résultat, proposer les 3 actions rapides au clavier
    if (
      !isLoading &&
      suggestions.categories.length === 0 &&
      suggestions.listings.length === 0
    ) {
      flattenedItems.push({
        type: 'action-search',
        label: `Rechercher « ${query.trim()} » dans tout l'annuaire`,
        href: `/recherche?q=${encodeURIComponent(query.trim())}`,
      });
      /* DÉSACTIVÉ — pas de demande de devis pour l'instant
      flattenedItems.push({
        type: 'action-devis',
        label: `Demander un devis pour « ${query.trim()} »`,
        href: `/demande-de-devis?categorie=${encodeURIComponent(query.trim())}`,
      });
      */
      /* DÉSACTIVÉ — pas d'ajout public de fiche
      flattenedItems.push({
        type: 'action-ajouter',
        label: `Référencer mon établissement`,
        href: `/ajouter-entreprise`,
      });
      */
    } else {
      // Lien en bas pour rechercher dans tout l'annuaire
      flattenedItems.push({
        type: 'searchAll',
        label: `Rechercher « ${query.trim()} » dans tout l'annuaire`,
        href: `/recherche?q=${encodeURIComponent(query.trim())}`,
      });
    }
  }

  // Requête autocomplétion debouncée à 250ms
  useEffect(() => {
    const trimmed = query.trim();

    if (activeTab !== 'specialite') {
      setSuggestions({ categories: [], listings: [] });
      setIsLoading(false);
      setIsOpen(false);
      setHighlightedIndex(-1);
      return;
    }

    // Longueur 1 caractère : ne rien afficher
    if (trimmed.length === 1) {
      setSuggestions({ categories: [], listings: [] });
      setIsLoading(false);
      setIsOpen(false);
      setHighlightedIndex(-1);
      return;
    }

    // Longueur 0 : ne rien charger depuis l'API, afficher les recherches populaires au focus
    if (trimmed.length === 0) {
      setSuggestions({ categories: [], listings: [] });
      setIsLoading(false);
      setHighlightedIndex(-1);
      return;
    }

    setIsLoading(true);

    const timer = setTimeout(async () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data: SuggestResponse = await res.json();
          setSuggestions(data);
          setIsOpen(true);
          setHighlightedIndex(-1);
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          // Annulation normale
        } else {
          console.error('Erreur autocomplete:', err);
        }
      } finally {
        setIsLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [query, activeTab]);

  // Fermeture lors d'un clic extérieur
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectItem = useCallback(
    (href: string) => {
      setIsOpen(false);
      router.push(href);
    },
    [router]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === 'specialite') {
      const trimmed = query.trim();
      if (!trimmed) {
        router.push('/quartier-des-hopitaux/medecins');
        return;
      }

      // Si un élément est surligné au clavier, naviguer vers cet élément
      if (highlightedIndex >= 0 && highlightedIndex < flattenedItems.length) {
        const item = flattenedItems[highlightedIndex];
        handleSelectItem(item.href);
        return;
      }

      // Si "Voulez-vous dire" existe, naviguer vers la correction
      if (suggestions.didYouMean) {
        handleSelectItem(suggestions.didYouMean.href);
        return;
      }

      // Si suggestion exacte de catégorie
      const exactCat = suggestions.categories.find(
        (c) => c.label.toLowerCase() === trimmed.toLowerCase() || c.slug === trimmed.toLowerCase()
      );
      if (exactCat) {
        handleSelectItem(exactCat.href);
        return;
      }

      // Recherche libre globale
      setIsOpen(false);
      router.push(`/recherche?q=${encodeURIComponent(trimmed)}`);
    } else if (activeTab === 'telephone') {
      setIsOpen(false);
      router.push(`/annuaire-inverse?tel=${encodeURIComponent(phone.trim())}`);
    } else if (activeTab === 'ice') {
      setIsOpen(false);
      router.push(`/recherche-ice?ice=${encodeURIComponent(ice.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || flattenedItems.length === 0) {
      if (e.key === 'ArrowDown') {
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < flattenedItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : flattenedItems.length - 1));
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      setHighlightedIndex(-1);
    } else if (e.key === 'Enter') {
      if (highlightedIndex >= 0 && highlightedIndex < flattenedItems.length) {
        e.preventDefault();
        handleSelectItem(flattenedItems[highlightedIndex].href);
      }
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions({ categories: [], listings: [] });
    setIsOpen(false);
    setHighlightedIndex(-1);
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  // Calcul d'index pour lier highlightedIndex aux IDs ARIA
  let runningIndex = 0;

  return (
    <section className="yp-hero-section" aria-label="Bannière de recherche principale">
      {/* ── HERO BANNER (1248x363) ── */}
      <div className="banner" id="banner">
        {/* Calque de fond indépendant avec coins arrondis et overflow:hidden (ne rogne JAMAIS les enfants du banner) */}
        <div className="banner-bg" aria-hidden="true">
          <Image
            src="/img/sections/hero_quartier_hopitaux.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 1248px"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.72) 100%)',
              zIndex: 1,
            }}
          />
        </div>

        {/* Contenu du Hero au premier plan (z-index: 2) */}
        <div className="banner-content">
          {/* TITRE H1 OFFICIEL */}
          <h1 className="banner-title">
            Annuaire des professionnels du Quartier des Hôpitaux, Casablanca
          </h1>

          {/* CONTENEUR FORMULAIRE INSIDE BANNER ── */}
          <div className="yp-search-wrapper" ref={searchContainerRef}>
            {/* 3 ONGLETS DE RECHERCHE STRICTS */}
            <div className="yp-search-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'specialite'}
                className={`yp-tab-btn ${activeTab === 'specialite' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('specialite');
                  setIsOpen(false);
                }}
              >
                Par spécialité
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'telephone'}
                className={`yp-tab-btn ${activeTab === 'telephone' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('telephone');
                  setIsOpen(false);
                }}
              >
                Par téléphone
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ice'}
                className={`yp-tab-btn ${activeTab === 'ice' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('ice');
                  setIsOpen(false);
                }}
              >
                Par ICE
              </button>
            </div>

            {/* FORMULAIRE DE RECHERCHE */}
            <form onSubmit={handleSearch} className="yp-search-bar" role="search">
              {/* CHAMP 1 : QUOI ? (AVEC COMBOBOX ET LIGNE JAUNE SIGNATURE YELLOWPAGES) */}
              <div className="yp-input-what">
                {activeTab === 'specialite' && (
                  <div className="yp-combobox-wrapper">
                    <input
                      ref={inputRef}
                      id="yp-hero-search-input"
                      type="search"
                      role="combobox"
                      aria-autocomplete="list"
                      aria-expanded={isOpen}
                      aria-controls="yp-hero-combobox-list"
                      aria-activedescendant={
                        highlightedIndex >= 0 ? `yp-suggest-item-${highlightedIndex}` : undefined
                      }
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onFocus={() => {
                        if (query.trim().length === 0 || query.trim().length >= 2) {
                          setIsOpen(true);
                        }
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder="Médecin, clinique, spécialité, nom… (ex : gynécologue)"
                      aria-label="Médecin, clinique, spécialité ou nom de professionnel"
                      className="yp-search-input"
                      autoComplete="off"
                      spellCheck={false}
                      autoFocus
                    />

                    {/* Bouton effacer (×) */}
                    {query.length > 0 && (
                      <button
                        type="button"
                        className="yp-clear-btn"
                        onClick={handleClear}
                        aria-label="Effacer le champ de recherche"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    )}

                    {/* MENU DÉROULANT AUTOCOMPLÉTION (AU-DESSUS DE TOUT, Z-INDEX 1000) */}
                    {isOpen && (
                      <div
                        id="yp-hero-combobox-list"
                        role="listbox"
                        className="yp-combobox-dropdown"
                        aria-label="Suggestions de recherche"
                      >
                        {/* État 0 caractère : Recherches populaires */}
                        {query.trim().length === 0 && (
                          <div className="yp-suggest-group">
                            <div className="yp-suggest-group-title">Recherches populaires</div>
                            {POPULAR_SEARCHES.map((pop) => {
                              const itemIndex = runningIndex++;
                              const isHighlighted = highlightedIndex === itemIndex;
                              return (
                                <div
                                  key={pop.slug}
                                  id={`yp-suggest-item-${itemIndex}`}
                                  role="option"
                                  aria-selected={isHighlighted}
                                  className={`yp-suggest-item ${isHighlighted ? 'highlighted' : ''}`}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    handleSelectItem(pop.href);
                                  }}
                                  onMouseEnter={() => setHighlightedIndex(itemIndex)}
                                >
                                  <div className="yp-suggest-item-left">
                                    <svg className="yp-suggest-item-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <circle cx="12" cy="12" r="10" />
                                      <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    <span className="yp-suggest-label">{pop.label}</span>
                                  </div>
                                  <span className={`yp-suggest-badge ${pop.badge === 'Urgence' ? 'yp-badge-urgence' : ''}`}>
                                    {pop.badge}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* État chargement en cours */}
                        {isLoading && query.trim().length >= 2 && (
                          <div className="yp-suggest-loading" aria-busy="true">
                            <span className="yp-spinner" aria-hidden="true"></span>
                            <span>Recherche en cours…</span>
                          </div>
                        )}

                        {/* Suggestion "Voulez-vous dire : Gynécologie ?" en première position cliquable */}
                        {!isLoading && suggestions.didYouMean && (
                          <div
                            id={`yp-suggest-item-${runningIndex++}`}
                            role="option"
                            aria-selected={highlightedIndex === runningIndex - 1}
                            className={`yp-suggest-did-you-mean ${
                              highlightedIndex === runningIndex - 1 ? 'highlighted' : ''
                            }`}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handleSelectItem(suggestions.didYouMean!.href);
                            }}
                            onMouseEnter={() => setHighlightedIndex(runningIndex - 1)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-warning flex-shrink-0" aria-hidden="true">
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                            <span>
                              Voulez-vous dire : <strong>{suggestions.didYouMean.corrected}</strong> ?
                            </span>
                            <span className="ms-auto yp-suggest-arrow">→</span>
                          </div>
                        )}

                        {/* Groupe 1 : Spécialités & Catégories */}
                        {suggestions.categories.length > 0 && (
                          <div className="yp-suggest-group">
                            <div className="yp-suggest-group-title">Spécialités & Catégories</div>
                            {suggestions.categories.map((cat) => {
                              const itemIndex = runningIndex++;
                              const isHighlighted = highlightedIndex === itemIndex;
                              return (
                                <div
                                  key={cat.slug}
                                  id={`yp-suggest-item-${itemIndex}`}
                                  role="option"
                                  aria-selected={isHighlighted}
                                  className={`yp-suggest-item ${isHighlighted ? 'highlighted' : ''}`}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    handleSelectItem(cat.href);
                                  }}
                                  onMouseEnter={() => setHighlightedIndex(itemIndex)}
                                >
                                  <div className="yp-suggest-item-left">
                                    <svg className="yp-suggest-item-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                    </svg>
                                    <span className="yp-suggest-label">{cat.label}</span>
                                  </div>
                                  <span className="yp-suggest-badge">Catégorie</span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Groupe 2 : Professionnels & Praticiens */}
                        {suggestions.listings.length > 0 && (
                          <div className="yp-suggest-group">
                            <div className="yp-suggest-group-title">Professionnels & Praticiens</div>
                            {suggestions.listings.map((item) => {
                              const itemIndex = runningIndex++;
                              const isHighlighted = highlightedIndex === itemIndex;
                              return (
                                <div
                                  key={item.id}
                                  id={`yp-suggest-item-${itemIndex}`}
                                  role="option"
                                  aria-selected={isHighlighted}
                                  className={`yp-suggest-item ${isHighlighted ? 'highlighted' : ''}`}
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    handleSelectItem(item.href);
                                  }}
                                  onMouseEnter={() => setHighlightedIndex(itemIndex)}
                                >
                                  <div className="yp-suggest-item-left">
                                    <svg className="yp-suggest-item-icon text-primary" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                      <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    <div className="yp-suggest-text">
                                      <span className="yp-suggest-nom">{item.nom}</span>
                                      {item.specialite && (
                                        <span className="yp-suggest-sub">{item.specialite}</span>
                                      )}
                                    </div>
                                  </div>
                                  <span className="yp-suggest-badge yp-badge-pro">Fiche</span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* État aucun résultat : Texte lisible (contraste >= 4.5:1) + 3 boutons d'actions */}
                        {!isLoading &&
                          suggestions.categories.length === 0 &&
                          suggestions.listings.length === 0 &&
                          query.trim().length >= 2 && (
                            <div className="yp-suggest-empty-box">
                              <div className="yp-suggest-empty-header">
                                <span className="yp-suggest-empty-title">
                                  Aucun résultat immédiat pour « {query.trim()} »
                                </span>
                                <span className="yp-suggest-empty-desc">
                                  Le professionnel recherché n&apos;est pas encore répertorié sous ce nom précis.
                                </span>
                              </div>

                              <div className="yp-suggest-empty-actions">
                                {/* Action 1 : Rechercher dans tout l'annuaire */}
                                {(() => {
                                  const idx = runningIndex++;
                                  const isHigh = highlightedIndex === idx;
                                  return (
                                    <div
                                      id={`yp-suggest-item-${idx}`}
                                      role="option"
                                      aria-selected={isHigh}
                                      className={`yp-suggest-action-btn btn-search-all ${isHigh ? 'highlighted' : ''}`}
                                      onMouseDown={(e) => {
                                        e.preventDefault();
                                        handleSelectItem(`/recherche?q=${encodeURIComponent(query.trim())}`);
                                      }}
                                      onMouseEnter={() => setHighlightedIndex(idx)}
                                    >
                                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                      </svg>
                                      <span>Rechercher « {query.trim()} » dans tout l&apos;annuaire</span>
                                      <span className="ms-auto yp-suggest-arrow">→</span>
                                    </div>
                                  );
                                })()}

                                {/* DÉSACTIVÉ — pas de demande de devis pour l'instant
                                {(() => {
                                  const idx = runningIndex++;
                                  const isHigh = highlightedIndex === idx;
                                  return (
                                    <div
                                      id={`yp-suggest-item-${idx}`}
                                      role="option"
                                      aria-selected={isHigh}
                                      className={`yp-suggest-action-btn btn-devis ${isHigh ? 'highlighted' : ''}`}
                                      onMouseDown={(e) => {
                                        e.preventDefault();
                                        handleSelectItem(`/demande-de-devis?categorie=${encodeURIComponent(query.trim())}`);
                                      }}
                                      onMouseEnter={() => setHighlightedIndex(idx)}
                                    >
                                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                        <line x1="16" y1="13" x2="8" y2="13" />
                                        <line x1="16" y1="17" x2="8" y2="17" />
                                      </svg>
                                      <span>Demander un devis ou une prise de rendez-vous</span>
                                      <span className="ms-auto yp-suggest-arrow">→</span>
                                    </div>
                                  );
                                })()}
                                */}

                                {/* DÉSACTIVÉ — pas d'ajout public de fiche
                                {(() => {
                                  const idx = runningIndex++;
                                  const isHigh = highlightedIndex === idx;
                                  return (
                                    <div
                                      id={`yp-suggest-item-${idx}`}
                                      role="option"
                                      aria-selected={isHigh}
                                      className={`yp-suggest-action-btn btn-referencer ${isHigh ? 'highlighted' : ''}`}
                                      onMouseDown={(e) => {
                                        e.preventDefault();
                                        handleSelectItem(`/ajouter-entreprise`);
                                      }}
                                      onMouseEnter={() => setHighlightedIndex(idx)}
                                    >
                                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="16" />
                                        <line x1="8" y1="12" x2="16" y2="12" />
                                      </svg>
                                      <span>Référencer mon établissement dans le quartier</span>
                                      <span className="ms-auto yp-suggest-arrow">→</span>
                                    </div>
                                  );
                                })()}
                                */}
                              </div>
                            </div>
                          )}

                        {/* Footer si des résultats existent : Recherche globale */}
                        {query.trim().length >= 2 &&
                          (suggestions.categories.length > 0 || suggestions.listings.length > 0) && (
                            <div
                              id={`yp-suggest-item-${runningIndex++}`}
                              role="option"
                              aria-selected={highlightedIndex === runningIndex - 1}
                              className={`yp-suggest-footer ${
                                highlightedIndex === runningIndex - 1 ? 'highlighted' : ''
                              }`}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                handleSelectItem(`/recherche?q=${encodeURIComponent(query.trim())}`);
                              }}
                              onMouseEnter={() => setHighlightedIndex(runningIndex - 1)}
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                              </svg>
                              <span>Rechercher « {query.trim()} » dans tout l&apos;annuaire</span>
                              <span className="ms-auto yp-suggest-arrow">→</span>
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'telephone' && (
                  <input
                    type="tel"
                    placeholder="Ex. 0522484949 ou 0661123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-label="Numéro de téléphone direct"
                    className="yp-search-input"
                    autoFocus
                  />
                )}

                {activeTab === 'ice' && (
                  <input
                    type="text"
                    maxLength={15}
                    placeholder="Numéro ICE à 15 chiffres (ex: 001524896000045)"
                    value={ice}
                    onChange={(e) => setIce(e.target.value.replace(/\D/g, ''))}
                    aria-label="Numéro ICE de l'établissement"
                    className="yp-search-input"
                    autoFocus
                  />
                )}
              </div>

              {/* SÉPARATEUR VERTICAL */}
              <div className="yp-input-divider" aria-hidden="true"></div>

              {/* CHAMP 2 : OÙ ? (PIN LOCAL SVG + VERROUILLÉ SUR QUARTIER DES HÔPITAUX) */}
              <div className="yp-input-where">
                <svg
                  className="yp-local-pin"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="-5 -2 16 22"
                  width="14"
                  height="19"
                  aria-hidden="true"
                >
                  <path
                    d="M3-1c-3.9 0-7 3.1-7 7 0 5.2 7 13 7 13s7-7.8 7-13C10 2.1 6.9-1 3-1zM3 8.5C1.6 8.5 0.5 7.4 0.5 6S1.6 3.5 3 3.5 5.5 4.6 5.5 6 4.4 8.5 3 8.5z"
                    fill="#222222"
                  />
                </svg>
                <span className="yp-where-text">
                  Quartier des Hôpitaux, Casablanca
                </span>
              </div>

              {/* BOUTON RECHERCHER CIRCULAIRE JAUNE (#ffce00) STYLE PAGES JAUNES */}
              <button
                type="submit"
                title="Lancer la recherche"
                className="btn-search"
                aria-label="Rechercher"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span className="sr-only">Rechercher</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── 9 RACCOURCIS RAPIDES EXCLUSIFS (#quick-search) ── */}
      <nav className="yp-quick-search" id="quick-search" aria-label="Recherche rapide par catégorie">
        <div className="yp-quick-grid">
          {/* 1. Médecins */}
          <Link href="/quartier-des-hopitaux/medecins" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <path fill="#ffce00" d="M26.518 13.5H20.05V7.032h-6.098V13.5H7.48v6.089h6.47v6.467h6.098V19.59h6.47v-6.09" />
                <path fill="#222" d="M17.004 34C7.629 34 0 26.373 0 17 0 7.627 7.629 0 17.004 0a16.84 16.84 0 0 1 10.202 3.4.74.74 0 0 1 .286.48.713.713 0 0 1-.139.54.718.718 0 0 1-.58.294.754.754 0 0 1-.44-.147 15.406 15.406 0 0 0-9.33-3.107C8.434 1.46 1.462 8.43 1.462 17s6.971 15.54 15.543 15.54c8.571 0 15.543-6.97 15.543-15.54A15.52 15.52 0 0 0 28.59 6.638a.73.73 0 0 1 .054-1.028.748.748 0 0 1 .487-.185.72.72 0 0 1 .54.24A16.99 16.99 0 0 1 34 17c0 9.373-7.629 17-17.004 17h.008z" />
              </svg>
            </div>
            <span className="yp-quick-label">Médecins</span>
          </Link>

          {/* 2. Dentistes */}
          <Link href="/quartier-des-hopitaux/dentistes" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <path fill="#ffce00" d="M0 5.24c2.721.75 4.507 2.458 5.24 5.238.732-2.78 2.518-4.487 5.239-5.239C7.758 4.487 5.972 2.78 5.239 0 4.507 2.78 2.721 4.487 0 5.24M11.41 11.49c1.944.537 3.22 1.756 3.744 3.742.523-1.986 1.798-3.205 3.742-3.742-1.944-.539-3.219-1.758-3.742-3.744-.524 1.986-1.8 3.205-3.744 3.744" />
                <path fill="#222" d="M19.363 20.79c.614 0 1.22.262 1.788.78 1.336 1.205 2.103 2.85 2.725 4.295.73 1.707 1.213 3.515 1.681 5.269l.123.44c.169.626.652.904 1.051.958.054 0 .108.016.17.016.26 0 .744-.085 1.074-.642 1.85-3.183 2.786-7.146 2.556-10.877-.038-.603-.161-1.213-.292-1.862v-.023c-.215-1.028-.43-2.094-.307-3.19.162-1.445.699-2.658 1.22-3.833.33-.749.676-1.522.907-2.333.775-2.735.644-4.612-.43-6.072-.952-1.298-2.526-2.11-4.322-2.217-.207-.016-.43-.016-.645-.016-1.627 0-3.454.348-5.434 1.028l-.36.131c-.47.178-.999.371-1.574.394-.645-.023-1.175-.216-1.643-.394l-.353-.131c-1.98-.68-3.815-1.028-5.442-1.028-.223 0-.438 0-.645.016-1.789.116-3.362.92-4.314 2.217-1.075 1.468-1.205 3.345-.43 6.072.23.82.576 1.584.906 2.333.522 1.182 1.06 2.395 1.22 3.84.123 1.097-.092 2.163-.299 3.19v.024c-.138.649-.261 1.259-.3 1.862-.23 3.731.7 7.694 2.549 10.87.322.556.814.64 1.075.64.069 0 .122 0 .169-.007.399-.054.882-.332 1.051-.958l.123-.456c.468-1.746.952-3.546 1.673-5.253.622-1.445 1.39-3.098 2.725-4.296.576-.517 1.175-.78 1.789-.78h.215v-.008z" />
              </svg>
            </div>
            <span className="yp-quick-label">Dentistes</span>
          </Link>

          {/* 3. Pharmacies */}
          <Link href="/quartier-des-hopitaux/pharmacies" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <path fill="#ffce00" d="M12 7a7 7 0 0 1 7 7l-9 9a7 7 0 0 1-7-7 7 7 0 0 1 7-7z" opacity="0.9" />
                <path fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M10.5 23.5l13-13a6.36 6.36 0 1 0-9-9l-13 13a6.36 6.36 0 1 0 9 9zM6 10l9 9" />
                <path fill="#222" d="M26 21v6m-3-3h6" stroke="#222" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="yp-quick-label">Pharmacies</span>
          </Link>

          {/* 4. Cliniques */}
          <Link href="/quartier-des-hopitaux/cliniques" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <rect x="5" y="6" width="24" height="24" rx="3" fill="#ffce00" opacity="0.3" />
                <path fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 30V6a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v24M13 30V22h8v8" />
                <path fill="#ffce00" stroke="#222" strokeWidth="1.5" strokeLinecap="round" d="M17 10v6m-3-3h6" />
              </svg>
            </div>
            <span className="yp-quick-label">Cliniques</span>
          </Link>

          {/* 5. Laboratoires */}
          <Link href="/quartier-des-hopitaux/laboratoires" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <path fill="#ffce00" d="M10 23l4-7V6h6v10l4 7a4 4 0 0 1-3.5 6h-7a4 4 0 0 1-3.5-6z" opacity="0.75" />
                <path fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M14 4h6M17 4v12l-7 11a3 3 0 0 0 2.5 4.5h9a3 3 0 0 0 2.5-4.5l-7-11V4" />
                <circle cx="16" cy="24" r="1.5" fill="#222" />
                <circle cx="19" cy="21" r="1" fill="#222" />
              </svg>
            </div>
            <span className="yp-quick-label">Laboratoires</span>
          </Link>

          {/* 6. Radiologie */}
          <Link href="/quartier-des-hopitaux/radiologie" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <rect x="9" y="9" width="16" height="16" rx="2" fill="#ffce00" opacity="0.6" />
                <path fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 10V6a2 2 0 0 1 2-2h4M24 4h4a2 2 0 0 1 2 2v4M30 24v4a2 2 0 0 1-2 2h-4M10 30H6a2 2 0 0 1-2-2v-4" />
                <path stroke="#222" strokeWidth="2" strokeLinecap="round" d="M12 17h10M17 12v10" />
              </svg>
            </div>
            <span className="yp-quick-label">Radiologie</span>
          </Link>

          {/* 7. Opticiens */}
          <Link href="/quartier-des-hopitaux/opticiens" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <circle cx="9" cy="18" r="6" fill="#ffce00" opacity="0.5" />
                <circle cx="25" cy="18" r="6" fill="#ffce00" opacity="0.5" />
                <path fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 18a6 6 0 1 0 12 0 6 6 0 0 0-12 0zm16 0a6 6 0 1 0 12 0 6 6 0 0 0-12 0zm-4-1a4 4 0 0 1 4 0M3 17l2-7M31 17l-2-7" />
              </svg>
            </div>
            <span className="yp-quick-label">Opticiens</span>
          </Link>

          {/* 8. Restaurants & cafés */}
          <Link href="/quartier-des-hopitaux/restaurants" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <path fill="#ffce00" d="M32.841 1.213s-5.037 3.082-5.037 9.564c0 3.94 5.037 7.308 5.037 7.308V1.213M4.025 18.248h2.264a.82.82 0 0 1 .818.819v13.28a.82.82 0 0 1-.818.819H4.025a.82.82 0 0 1-.819-.82v-13.28a.82.82 0 0 1 .819-.818" />
                <path fill="#222" d="M18.1 9.827c-3.785 0-6.86 3.082-6.86 6.86 0 3.778 3.075 6.86 6.86 6.86 3.786 0 6.861-3.082 6.861-6.86 0-3.778-3.075-6.86-6.86-6.86zm0 15.18c-4.588 0-8.312-3.73-8.312-8.32 0-4.589 3.732-8.32 8.313-8.32s8.313 3.731 8.313 8.32c0 4.59-3.732 8.32-8.313 8.32z" />
              </svg>
            </div>
            <span className="yp-quick-label">Restaurants & cafés</span>
          </Link>

          {/* 9. Hébergement patients */}
          <Link href="/quartier-des-hopitaux/hotels" className="yp-quick-item">
            <div className="yp-quick-icon-box">
              <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
                <path fill="#ffce00" d="M7 16h20v6H7z" opacity="0.6" />
                <circle cx="8" cy="12" r="3" fill="#ffce00" />
                <path fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 8v18M31 16v10M3 21h28M3 13h12a4 4 0 0 1 4 4v4" />
              </svg>
            </div>
            <span className="yp-quick-label">Hébergement patients</span>
          </Link>
        </div>
      </nav>
    </section>
  );
}

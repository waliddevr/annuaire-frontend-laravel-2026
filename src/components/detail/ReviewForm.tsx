'use client';
// src/components/detail/ReviewForm.tsx
// Formulaire de dépôt d'avis Yelp avec sélection d'étoiles interactives

import { useState } from 'react';

interface Props {
  listingId: string;
  listingNom: string;
}

export function ReviewForm({ listingNom }: Props) {
  const [note, setNote] = useState<number>(5);
  const [hoverNote, setHoverNote] = useState<number | null>(null);
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const activeStars = hoverNote !== null ? hoverNote : note;

  const starLabels: Record<number, string> = {
    1: 'Médiocre',
    2: 'Passable',
    3: 'Moyen',
    4: 'Très bien',
    5: 'Excellent',
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage({
      type: 'error',
      text: 'La soumission d’avis sera bientôt disponible.',
    });
  }

  return (
    <div id="write-review" className="card border p-4 rounded-3 shadow-sm mb-4" style={{ background: '#fafafa' }}>
      <h4 className="fw-bold mb-1">Écrire un avis sur {listingNom}</h4>
      <p className="text-muted small mb-3">
        Partagez votre expérience réelle avec les habitants du quartier. Chaque avis est vérifié par nos modérateurs avant publication.
      </p>

      {message && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'} py-2 mb-3 small`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* SÉLECTEUR D'ÉTOILES YELP */}
        <div className="mb-3">
          <label className="fw-bold form-label d-block mb-1">Votre note globale</label>
          <div className="d-flex align-items-center gap-2">
            <div className="d-flex gap-1" onMouseLeave={() => setHoverNote(null)}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setNote(star)}
                  onMouseEnter={() => setHoverNote(star)}
                  aria-label={`${star} étoiles`}
                  style={{
                    width: '36px',
                    height: '36px',
                    background: star <= activeStars ? 'var(--brand-gold, #f59e0b)' : '#cbd5e1',
                    border: 'none',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '18px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.15s',
                  }}
                >
                  ★
                </button>
              ))}
            </div>
            <span className="ms-2 fw-semibold text-secondary small">
              {starLabels[activeStars]} ({activeStars}/5)
            </span>
          </div>
        </div>

        {/* TITRE DE L'AVIS */}
        <div className="mb-3">
          <label className="fw-bold form-label small mb-1">Titre de votre avis (optionnel)</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ex : Excellent accueil et diagnostic très précis..."
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
          />
        </div>

        {/* COMMENTAIRE DÉTAILLÉ */}
        <div className="mb-3">
          <label className="fw-bold form-label small mb-1">Votre commentaire détaillé *</label>
          <textarea
            className="form-control"
            rows={4}
            required
            placeholder="Expliquez en détail votre expérience : ponctualité, hygiène, clarté des explications, écoute du praticien..."
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
          />
          <div className="form-text small">
            Respectez la charte communautaire : aucun propos diffamatoire ou publicitaire.
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-yelp px-4 py-2"
        >
          ★ Publier mon avis
        </button>
      </form>
    </div>
  );
}

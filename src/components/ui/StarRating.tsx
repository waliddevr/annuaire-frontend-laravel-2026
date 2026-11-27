// src/components/ui/StarRating.tsx
// Notation étoiles iconique Yelp (blocs carrés rouges #d32323)

interface Props {
  note: number;
  max?: number;
  showScore?: boolean;
}

export function StarRating({ note, max = 5, showScore = false }: Props) {
  const rounded = Math.round(note);

  return (
    <div className="d-inline-flex align-items-center gap-1" title={`${note} sur 5 étoiles`}>
      <div className="yelp-stars">
        {Array.from({ length: max }).map((_, i) => (
          <span
            key={i}
            className={`yelp-star-box ${i < rounded ? 'filled' : 'empty'}`}
          >
            ★
          </span>
        ))}
      </div>
      {showScore && (
        <span className="ms-1 fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
          {note.toFixed(1)}
        </span>
      )}
    </div>
  );
}

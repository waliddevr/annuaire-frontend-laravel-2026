// src/components/ui/OpenNow.tsx
// Badge "Ouvert maintenant" / "Fermé"

interface Props {
  ouvert: boolean | null;
  horairesAujourdhui?: string | null;
}

export function OpenNowBadge({ ouvert, horairesAujourdhui }: Props) {
  if (ouvert === null) return null;

  return (
    <span className={ouvert ? 'open-now-badge' : 'closed-badge'}>
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          display: 'inline-block',
          background: ouvert ? '#28a745' : '#dc3545',
        }}
      />
      {ouvert ? 'Ouvert' : 'Fermé'}
      {horairesAujourdhui && (
        <span className="text-muted ms-1" style={{ fontWeight: 'normal', fontSize: '0.7rem' }}>
          · {horairesAujourdhui}
        </span>
      )}
    </span>
  );
}

// Alias pour compatibilité
export { OpenNowBadge as OpenNow };

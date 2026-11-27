'use client';
// src/components/layout/EmergencyBanner.tsx
// Bandeau d'urgence officiel – Design épuré, aéré et cliquable

export function EmergencyBanner() {
  return (
    <div
      style={{
        background: 'linear-gradient(90deg, #b91c1c 0%, #dc2626 50%, #b91c1c 100%)',
        color: '#ffffff',
        padding: '6px 0',
        fontSize: '0.82rem',
        borderBottom: '1px solid rgba(0,0,0,0.1)',
      }}
      role="complementary"
      aria-label="Numéros d'urgence officiels"
    >
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 gap-md-4 text-center">
          <span className="fw-bold d-inline-flex align-items-center gap-1">
            <span style={{ fontSize: '0.95rem' }}>🚨</span> URGENCE CASABLANCA :
          </span>
          <a
            href="tel:15"
            className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          >
            <span>🚒</span> Protection civile : <strong className="badge bg-white text-danger ms-1">15</strong>
          </a>
          <span className="text-white opacity-40 d-none d-md-inline">•</span>
          <a
            href="tel:19"
            className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          >
            <span>👮</span> Police secours : <strong className="badge bg-white text-danger ms-1">19</strong>
          </a>
          <span className="text-white opacity-40 d-none d-md-inline">•</span>
          <a
            href="tel:177"
            className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          >
            <span>🛡️</span> Gendarmerie : <strong className="badge bg-white text-danger ms-1">177</strong>
          </a>
          <span className="text-white opacity-40 d-none d-md-inline">•</span>
          <a
            href="tel:141"
            className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          >
            <span>🚑</span> SAMU : <strong className="badge bg-white text-danger ms-1">141</strong>
          </a>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Clock, Globe, Sun, Moon } from 'lucide-react';

const TZ = 'Africa/Casablanca';

const WORLD_CLOCKS = [
  { label: 'Paris', tz: 'Europe/Paris', flag: '🇫🇷' },
  { label: 'Londres', tz: 'Europe/London', flag: '🇬🇧' },
  { label: 'New York', tz: 'America/New_York', flag: '🇺🇸' },
  { label: 'Dubaï', tz: 'Asia/Dubai', flag: '🇦🇪' },
  { label: 'Riyad', tz: 'Asia/Riyadh', flag: '🇸🇦' },
  { label: 'Istanbul', tz: 'Europe/Istanbul', flag: '🇹🇷' },
];

function formatTime(tz: string, now: Date) {
  return now.toLocaleTimeString('fr-FR', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function getOffsetDiff(tz1: string, tz2: string, now: Date): number {
  // Compare the UTC offset of two timezones by parsing the formatted date parts
  const getOffset = (tz: string) => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' }).formatToParts(now);
    const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value || 'GMT';
    const m = tzPart.match(/GMT([+-]\d+)?(?::(\d+))?/);
    if (!m) return 0;
    const h = parseInt(m[1] || '0', 10);
    const min = parseInt(m[2] || '0', 10);
    return h * 60 + (h < 0 ? -min : min);
  };
  return (getOffset(tz2) - getOffset(tz1)) / 60;
}

function formatDate(tz: string, now: Date) {
  return now.toLocaleDateString('fr-FR', {
    timeZone: tz,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatDateAr(now: Date) {
  try {
    return now.toLocaleDateString('ar-MA', {
      timeZone: TZ,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      calendar: 'islamic-civil',
    });
  } catch {
    return '';
  }
}

export function MoroccoClockClient() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  const hour = Number(now.toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', hour12: false }));
  const isDay = hour >= 6 && hour < 20;

  return (
    <>
      {/* HORLOGE PRINCIPALE */}
      <div
        className="text-center p-5 rounded-3 shadow-sm mb-4"
        style={{
          background: isDay
            ? 'linear-gradient(135deg, #fff7e0 0%, #fffdf5 100%)'
            : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          color: isDay ? '#222' : '#fff',
          border: `1px solid ${isDay ? '#f0d060' : '#2c3e6a'}`,
        }}
      >
        <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
          {isDay ? <Sun size={24} /> : <Moon size={24} />}
          <span className="fw-semibold">Casablanca, Maroc</span>
          <span className="fs-5">🇲🇦</span>
        </div>

        <div
          className="fw-bold font-monospace mb-2"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', letterSpacing: 2, lineHeight: 1.1 }}
        >
          {formatTime(TZ, now)}
        </div>

        <p className="mb-1 fs-6" style={{ textTransform: 'capitalize' }}>
          {formatDate(TZ, now)}
        </p>
        <p className="mb-0 small" style={{ opacity: 0.7, direction: 'rtl' }}>
          {formatDateAr(now)}
        </p>
      </div>

      {/* HORLOGES MONDIALES */}
      <div className="bg-white p-4 rounded-3 border shadow-sm">
        <h2 className="fw-bold fs-5 mb-3 d-flex align-items-center gap-2">
          <Globe size={20} className="text-primary" />
          Décalage horaire avec le Maroc
        </h2>
        <div className="row g-3">
          {WORLD_CLOCKS.map((wc) => {
            const diff = getOffsetDiff(TZ, wc.tz, now);
            const diffLabel = diff === 0 ? 'même heure' : diff > 0 ? `+${diff}h` : `${diff}h`;

            return (
              <div key={wc.tz} className="col-6 col-md-4">
                <div className="p-3 rounded-3 bg-light border text-center">
                  <div className="fw-semibold small mb-1">
                    {wc.flag} {wc.label}
                  </div>
                  <div className="fw-bold font-monospace fs-5 d-flex align-items-center justify-content-center gap-1">
                    <Clock size={14} className="text-secondary" />
                    {formatTime(wc.tz, now)}
                  </div>
                  <span
                    className="badge mt-1"
                    style={{
                      backgroundColor: diff === 0 ? '#dcfce7' : '#dbeafe',
                      color: diff === 0 ? '#16a34a' : '#1d4ed8',
                    }}
                  >
                    {diffLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

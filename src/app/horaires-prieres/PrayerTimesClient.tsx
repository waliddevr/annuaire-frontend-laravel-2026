'use client';

import { useState, useEffect } from 'react';
import { Clock, Sun, Sunrise, Sunset, Moon, CloudSun } from 'lucide-react';

interface PrayerData {
  timings: Record<string, string>;
  date: {
    readable: string;
    hijri: {
      date: string;
      day: string;
      weekday: { en: string; ar: string };
      month: { number: number; en: string; ar: string };
      year: string;
    };
    gregorian: {
      date: string;
      day: string;
      weekday: { en: string };
      month: { number: number; en: string };
      year: string;
    };
  };
}

const PRAYERS = [
  { key: 'Fajr', label: 'Fajr (الفجر)', labelAr: 'الفجر', desc: 'Prière de l\'aube', icon: Sunrise, color: '#6366f1' },
  { key: 'Sunrise', label: 'Lever du soleil (الشروق)', labelAr: 'الشروق', desc: 'Fin du Fajr', icon: Sun, color: '#f59e0b', isSunEvent: true },
  { key: 'Dhuhr', label: 'Dhuhr (الظهر)', labelAr: 'الظهر', desc: 'Prière de midi', icon: Sun, color: '#eab308' },
  { key: 'Asr', label: 'Asr (العصر)', labelAr: 'العصر', desc: 'Prière de l\'après-midi', icon: CloudSun, color: '#f97316' },
  { key: 'Maghrib', label: 'Maghrib (المغرب)', labelAr: 'المغرب', desc: 'Prière du coucher', icon: Sunset, color: '#ef4444' },
  { key: 'Isha', label: 'Isha (العشاء)', labelAr: 'العشاء', desc: 'Prière de la nuit', icon: Moon, color: '#3b82f6' },
] as const;

const WEEKDAY_FR: Record<string, string> = {
  Monday: 'Lundi', Tuesday: 'Mardi', Wednesday: 'Mercredi',
  Thursday: 'Jeudi', Friday: 'Vendredi', Saturday: 'Samedi', Sunday: 'Dimanche',
};

const MONTH_FR: Record<string, string> = {
  January: 'janvier', February: 'février', March: 'mars', April: 'avril',
  May: 'mai', June: 'juin', July: 'juillet', August: 'août',
  September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre',
};

function timeToMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function getCurrentPrayer(timings: Record<string, string>): string | null {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const prayerKeys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;
  let current: string | null = null;

  for (const key of prayerKeys) {
    const t = timings[key];
    if (t && timeToMinutes(t) <= nowMin) {
      current = key;
    }
  }
  // Before Fajr → still Isha from yesterday
  if (!current && timings.Isha) current = 'Isha';
  return current;
}

function getNextPrayer(timings: Record<string, string>): { key: string; time: string; minutesLeft: number } | null {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const prayerKeys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

  for (const key of prayerKeys) {
    const t = timings[key];
    if (t) {
      const tMin = timeToMinutes(t);
      if (tMin > nowMin) {
        return { key, time: t, minutesLeft: tMin - nowMin };
      }
    }
  }
  // After Isha → next is Fajr tomorrow
  if (timings.Fajr) {
    const fajrMin = timeToMinutes(timings.Fajr);
    return { key: 'Fajr', time: timings.Fajr, minutesLeft: (1440 - nowMin) + fajrMin };
  }
  return null;
}

function formatCountdown(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h ${m.toString().padStart(2, '0')}min`;
  return `${m} min`;
}

export function PrayerTimesClient({ initialData }: { initialData: PrayerData | null }) {
  const [data, setData] = useState<PrayerData | null>(initialData);
  const [now, setNow] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Refresh client-side
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000); // update every 30s

    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();

    fetch(`https://api.aladhan.com/v1/timingsByCity/${dd}-${mm}-${yyyy}?city=Casablanca&country=Morocco&method=21`)
      .then((r) => r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))
      .then((json: { code: number; data: PrayerData }) => {
        if (json.code === 200) setData(json.data);
      })
      .catch((e) => { if (!data) setError(e.message); });

    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (error && !data) {
    return (
      <div className="bg-white p-5 rounded-3 border text-center shadow-sm">
        <p className="text-danger fw-bold mb-1">Impossible de charger les horaires</p>
        <p className="text-secondary small mb-0">{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  const { timings, date } = data;
  const currentPrayer = getCurrentPrayer(timings);
  const nextPrayer = now ? getNextPrayer(timings) : null;
  const nextInfo = nextPrayer ? PRAYERS.find((p) => p.key === nextPrayer.key) : null;

  const gregDate = date.gregorian;
  const hijri = date.hijri;
  const dayFr = WEEKDAY_FR[gregDate.weekday.en] || gregDate.weekday.en;
  const monthFr = MONTH_FR[gregDate.month.en] || gregDate.month.en;

  return (
    <>
      {/* DATE + PROCHAINE PRIÈRE */}
      <div
        className="p-4 rounded-3 shadow-sm mb-4 text-center"
        style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)',
          color: '#fff',
        }}
      >
        <p className="mb-1 small" style={{ opacity: 0.8, textTransform: 'capitalize' }}>
          {dayFr} {gregDate.day} {monthFr} {gregDate.year}
        </p>
        <p className="mb-3 fw-semibold" style={{ direction: 'rtl', fontSize: '1.1rem' }}>
          {hijri.weekday.ar} {hijri.day} {hijri.month.ar} {hijri.year} هـ
        </p>

        {nextPrayer && nextInfo && (
          <div className="d-inline-flex align-items-center gap-3 px-4 py-3 rounded-3" style={{ background: 'rgba(255,255,255,0.12)' }}>
            <div>
              <div className="small" style={{ opacity: 0.7 }}>Prochaine prière</div>
              <div className="fw-bold fs-4">{nextInfo.label.split(' (')[0]}</div>
            </div>
            <div className="text-end">
              <div className="fw-bold font-monospace fs-3">{nextPrayer.time}</div>
              <div className="small" style={{ opacity: 0.8 }}>
                <Clock size={12} className="me-1" />
                dans {formatCountdown(nextPrayer.minutesLeft)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* GRILLE DES HORAIRES */}
      <div className="bg-white rounded-3 border shadow-sm overflow-hidden">
        {PRAYERS.map((prayer) => {
          const time = timings[prayer.key];
          if (!time) return null;
          const isCurrent = currentPrayer === prayer.key && !('isSunEvent' in prayer && prayer.isSunEvent);
          const isNext = nextPrayer?.key === prayer.key && !('isSunEvent' in prayer && prayer.isSunEvent);
          const Icon = prayer.icon;

          return (
            <div
              key={prayer.key}
              className="d-flex align-items-center justify-content-between px-4 py-3"
              style={{
                borderBottom: '1px solid #f1f5f9',
                background: isCurrent ? '#f0fdf4' : isNext ? '#eff6ff' : 'transparent',
                borderLeft: isCurrent ? `4px solid ${prayer.color}` : isNext ? '4px solid #3b82f6' : '4px solid transparent',
              }}
            >
              <div className="d-flex align-items-center gap-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                  style={{ width: 44, height: 44, background: `${prayer.color}18`, color: prayer.color }}
                >
                  <Icon size={22} />
                </div>
                <div>
                  <div className="fw-bold text-dark">{prayer.label.split(' (')[0]}</div>
                  <div className="small text-secondary">
                    {prayer.desc}
                    {isCurrent && <span className="badge ms-2 text-white" style={{ background: '#16a34a', fontSize: '0.65rem' }}>EN COURS</span>}
                    {isNext && <span className="badge ms-2 text-white" style={{ background: '#3b82f6', fontSize: '0.65rem' }}>SUIVANTE</span>}
                  </div>
                </div>
              </div>
              <div className="text-end">
                <div className="fw-bold font-monospace fs-5" style={{ color: prayer.color }}>
                  {time}
                </div>
                <div className="small text-secondary" style={{ direction: 'rtl' }}>
                  {prayer.labelAr}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* IMSAK & MIDNIGHT */}
      <div className="row g-3 mt-3">
        {timings.Imsak && (
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-3 border text-center">
              <div className="small text-secondary">Imsak (إمساك)</div>
              <div className="fw-bold font-monospace fs-5 text-dark">{timings.Imsak}</div>
            </div>
          </div>
        )}
        {timings.Midnight && (
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-3 border text-center">
              <div className="small text-secondary">Minuit islamique</div>
              <div className="fw-bold font-monospace fs-5 text-dark">{timings.Midnight}</div>
            </div>
          </div>
        )}
        {timings.Firstthird && (
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-3 border text-center">
              <div className="small text-secondary">Premier tiers</div>
              <div className="fw-bold font-monospace fs-5 text-dark">{timings.Firstthird}</div>
            </div>
          </div>
        )}
        {timings.Lastthird && (
          <div className="col-6 col-md-3">
            <div className="bg-white p-3 rounded-3 border text-center">
              <div className="small text-secondary">Dernier tiers</div>
              <div className="fw-bold font-monospace fs-5 text-dark">{timings.Lastthird}</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

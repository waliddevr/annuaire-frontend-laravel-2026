'use client';

import { useState, useEffect } from 'react';
import { Thermometer, Droplets, Wind, Eye, Sun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudDrizzle, CloudFog } from 'lucide-react';

interface MeteoData {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    weather_code: number;
    is_day: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
    precipitation_sum: number[];
    wind_speed_10m_max: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
  };
}

const WMO_LABELS: Record<number, { label: string; icon: typeof Sun }> = {
  0: { label: 'Ciel dégagé', icon: Sun },
  1: { label: 'Principalement dégagé', icon: Sun },
  2: { label: 'Partiellement nuageux', icon: Cloud },
  3: { label: 'Couvert', icon: Cloud },
  45: { label: 'Brouillard', icon: CloudFog },
  48: { label: 'Brouillard givrant', icon: CloudFog },
  51: { label: 'Bruine légère', icon: CloudDrizzle },
  53: { label: 'Bruine modérée', icon: CloudDrizzle },
  55: { label: 'Bruine forte', icon: CloudDrizzle },
  61: { label: 'Pluie légère', icon: CloudRain },
  63: { label: 'Pluie modérée', icon: CloudRain },
  65: { label: 'Pluie forte', icon: CloudRain },
  71: { label: 'Neige légère', icon: CloudSnow },
  73: { label: 'Neige modérée', icon: CloudSnow },
  75: { label: 'Neige forte', icon: CloudSnow },
  80: { label: 'Averses légères', icon: CloudRain },
  81: { label: 'Averses modérées', icon: CloudRain },
  82: { label: 'Averses violentes', icon: CloudRain },
  95: { label: 'Orage', icon: CloudLightning },
  96: { label: 'Orage avec grêle', icon: CloudLightning },
  99: { label: 'Orage violent', icon: CloudLightning },
};

function getWeatherInfo(code: number) {
  return WMO_LABELS[code] ?? { label: 'Inconnu', icon: Cloud };
}

function windDirection(deg: number) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  return dirs[Math.round(deg / 45) % 8];
}

function formatDay(iso: string) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
}

function formatHour(iso: string) {
  return new Date(iso).toLocaleTimeString('fr-FR', { timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit' });
}

export function MeteoClient({ lat, lng, initialData }: { lat: number; lng: number; initialData?: MeteoData | null }) {
  const [data, setData] = useState<MeteoData | null>(initialData ?? null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Refresh client-side (updates the SSR snapshot)
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum,wind_speed_10m_max,sunrise,sunset,uv_index_max&timezone=Africa%2FCasablanca&forecast_days=7`;

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d) => setData(d as MeteoData))
      .catch((e) => { if (!data) setError(e.message); });
  }, [lat, lng]); // eslint-disable-line react-hooks/exhaustive-deps

  if (error) {
    return (
      <div className="bg-white p-5 rounded-3 border text-center shadow-sm">
        <p className="text-danger fw-bold mb-1">Impossible de charger la météo</p>
        <p className="text-secondary small mb-0">{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement météo...</span>
        </div>
        <p className="text-secondary small mt-2">Chargement des données météo…</p>
      </div>
    );
  }

  const c = data.current;
  const d = data.daily;
  const info = getWeatherInfo(c.weather_code);
  const WeatherIcon = info.icon;

  return (
    <>
      {/* MÉTÉO ACTUELLE */}
      <div
        className="p-4 p-md-5 rounded-3 shadow-sm mb-4"
        style={{
          background: c.is_day
            ? 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)'
            : 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          color: c.is_day ? '#1e293b' : '#f1f5f9',
          border: `1px solid ${c.is_day ? '#bae6fd' : '#334155'}`,
        }}
      >
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3 mb-2">
              <WeatherIcon size={48} />
              <span className="fw-bold font-monospace" style={{ fontSize: 'clamp(2.5rem, 7vw, 4rem)', lineHeight: 1 }}>
                {Math.round(c.temperature_2m)}°C
              </span>
            </div>
            <p className="fw-semibold fs-5 mb-1">{info.label}</p>
            <p className="small mb-0" style={{ opacity: 0.7 }}>
              Ressenti : {Math.round(c.apparent_temperature)}°C
            </p>
          </div>

          <div className="col-md-6">
            <div className="row g-3">
              <div className="col-6">
                <div className="p-3 rounded-3 text-center" style={{ background: c.is_day ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.08)' }}>
                  <Droplets size={20} className="mb-1" />
                  <div className="fw-bold fs-5">{c.relative_humidity_2m}%</div>
                  <div className="small" style={{ opacity: 0.7 }}>Humidité</div>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 rounded-3 text-center" style={{ background: c.is_day ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.08)' }}>
                  <Wind size={20} className="mb-1" />
                  <div className="fw-bold fs-5">{Math.round(c.wind_speed_10m)} km/h</div>
                  <div className="small" style={{ opacity: 0.7 }}>Vent {windDirection(c.wind_direction_10m)}</div>
                </div>
              </div>
              {d.sunrise?.[0] && (
                <>
                  <div className="col-6">
                    <div className="p-3 rounded-3 text-center" style={{ background: c.is_day ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.08)' }}>
                      <Sun size={20} className="mb-1" />
                      <div className="fw-bold">{formatHour(d.sunrise[0])}</div>
                      <div className="small" style={{ opacity: 0.7 }}>Lever</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 text-center" style={{ background: c.is_day ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.08)' }}>
                      <Eye size={20} className="mb-1" />
                      <div className="fw-bold">{formatHour(d.sunset[0])}</div>
                      <div className="small" style={{ opacity: 0.7 }}>Coucher</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PRÉVISIONS 7 JOURS */}
      <div className="bg-white p-4 rounded-3 border shadow-sm">
        <h2 className="fw-bold fs-5 mb-3 d-flex align-items-center gap-2">
          <Thermometer size={20} className="text-primary" />
          Prévisions sur 7 jours
        </h2>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr className="small text-secondary">
                <th>Jour</th>
                <th className="text-center">Temps</th>
                <th className="text-center">Min</th>
                <th className="text-center">Max</th>
                <th className="text-center">Pluie</th>
                <th className="text-center">Vent max</th>
                <th className="text-center">UV</th>
              </tr>
            </thead>
            <tbody>
              {d.time.map((day, i) => {
                const dayInfo = getWeatherInfo(d.weather_code[i]);
                const DayIcon = dayInfo.icon;
                return (
                  <tr key={day}>
                    <td className="fw-semibold small text-nowrap" style={{ textTransform: 'capitalize' }}>
                      {formatDay(day)}
                    </td>
                    <td className="text-center">
                      <div className="d-flex align-items-center justify-content-center gap-1">
                        <DayIcon size={16} className="text-secondary" />
                        <span className="small">{dayInfo.label}</span>
                      </div>
                    </td>
                    <td className="text-center fw-bold text-primary">{Math.round(d.temperature_2m_min[i])}°</td>
                    <td className="text-center fw-bold text-danger">{Math.round(d.temperature_2m_max[i])}°</td>
                    <td className="text-center small">
                      {d.precipitation_sum[i] > 0 ? (
                        <span className="text-primary">{d.precipitation_sum[i].toFixed(1)} mm</span>
                      ) : (
                        <span className="text-secondary">—</span>
                      )}
                    </td>
                    <td className="text-center small">{Math.round(d.wind_speed_10m_max[i])} km/h</td>
                    <td className="text-center">
                      <span
                        className="badge"
                        style={{
                          backgroundColor:
                            d.uv_index_max[i] >= 8 ? '#dc2626' :
                            d.uv_index_max[i] >= 6 ? '#f97316' :
                            d.uv_index_max[i] >= 3 ? '#eab308' : '#16a34a',
                          color: '#fff',
                        }}
                      >
                        {Math.round(d.uv_index_max[i])}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-muted small text-center mt-3 mb-0">
        Données météo mises à jour automatiquement — Quartier des Hôpitaux, Casablanca.
      </p>
    </>
  );
}

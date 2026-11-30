'use client';

import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, BarChart3, RefreshCw, Clock, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import type { BourseData, StockRow, IndexRow } from './page';

const SCANNER_URL = 'https://scanner.tradingview.com/morocco/scan';

const STOCK_COLS = [
  'name', 'close', 'change', 'change_abs', 'open', 'high', 'low',
  'volume', 'market_cap_basic', 'description',
];
const INDEX_COLS = [
  'name', 'close', 'change', 'change_abs', 'open', 'high', 'low', 'volume', 'description',
];

function mapStock(d: (string | number | null)[]): StockRow {
  return {
    ticker: d[0] as string, name: d[9] as string, price: d[1] as number,
    change: d[2] as number, changeAbs: d[3] as number, open: d[4] as number,
    high: d[5] as number, low: d[6] as number, volume: d[7] as number | null,
    marketCap: d[8] as number | null,
  };
}

function mapIndex(d: (string | number | null)[]): IndexRow {
  return {
    ticker: d[0] as string, name: d[8] as string, value: d[1] as number,
    change: d[2] as number, changeAbs: d[3] as number, open: d[4] as number,
    high: d[5] as number, low: d[6] as number,
  };
}

async function scannerFetch(body: object) {
  const res = await fetch(SCANNER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json() as Promise<{ totalCount: number; data: { s: string; d: (string | number | null)[] }[] }>;
}

function formatPrice(n: number): string {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatMcap(n: number | null): string {
  if (!n) return '—';
  if (n >= 1e12) return `${(n / 1e12).toFixed(1)} T`;
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)} Md`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(0)} M`;
  return n.toLocaleString('fr-FR');
}

function formatVol(n: number | null): string {
  if (!n) return '—';
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}K`;
  return n.toLocaleString('fr-FR');
}

function ChangeTag({ change }: { change: number }) {
  const isUp = change > 0;
  const isDown = change < 0;
  return (
    <span
      className="badge d-inline-flex align-items-center gap-1"
      style={{
        background: isUp ? '#dcfce7' : isDown ? '#fee2e2' : '#f1f5f9',
        color: isUp ? '#16a34a' : isDown ? '#dc2626' : '#64748b',
        fontWeight: 600,
        fontSize: '0.78rem',
      }}
    >
      {isUp ? <ArrowUpRight size={12} /> : isDown ? <ArrowDownRight size={12} /> : <Minus size={12} />}
      {change >= 0 ? '+' : ''}{change.toFixed(2)}%
    </span>
  );
}

function IndexCard({ idx }: { idx: IndexRow }) {
  const isUp = idx.change > 0;
  const isDown = idx.change < 0;
  return (
    <div className="col-sm-6">
      <div
        className="p-4 rounded-3 shadow-sm h-100"
        style={{
          background: isUp
            ? 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
            : isDown
              ? 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)'
              : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          border: `1px solid ${isUp ? '#86efac' : isDown ? '#fca5a5' : '#e2e8f0'}`,
        }}
      >
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <div className="small text-secondary fw-semibold">{idx.ticker}</div>
            <div className="small text-secondary">{idx.name}</div>
          </div>
          <ChangeTag change={idx.change} />
        </div>
        <div className="fw-bold font-monospace" style={{ fontSize: '1.8rem', color: '#1e293b' }}>
          {formatPrice(idx.value)}
        </div>
        <div className="d-flex gap-3 mt-2 small text-secondary">
          <span>O: {formatPrice(idx.open)}</span>
          <span style={{ color: '#16a34a' }}>H: {formatPrice(idx.high)}</span>
          <span style={{ color: '#dc2626' }}>L: {formatPrice(idx.low)}</span>
          <span style={{ color: isUp ? '#16a34a' : isDown ? '#dc2626' : '#64748b' }}>
            {idx.changeAbs >= 0 ? '+' : ''}{formatPrice(idx.changeAbs)} pts
          </span>
        </div>
      </div>
    </div>
  );
}

function StockTable({ stocks, title, icon: Icon, color }: { stocks: StockRow[]; title: string; icon: typeof TrendingUp; color: string }) {
  return (
    <div className="bg-white rounded-3 border shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-bottom d-flex align-items-center gap-2" style={{ background: '#fafbfc' }}>
        <Icon size={18} style={{ color }} />
        <h2 className="fw-bold fs-6 mb-0">{title}</h2>
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr className="small text-secondary">
              <th className="ps-4">Valeur</th>
              <th className="text-end">Cours</th>
              <th className="text-end">Var.</th>
              <th className="text-end d-none d-md-table-cell">Volume</th>
              <th className="text-end d-none d-lg-table-cell">Cap.</th>
              <th className="text-end d-none d-md-table-cell">+ Haut</th>
              <th className="text-end d-none d-md-table-cell pe-4">+ Bas</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((s) => (
              <tr key={s.ticker}>
                <td className="ps-4">
                  <div className="fw-bold small text-dark">{s.ticker}</div>
                  <div className="small text-secondary text-truncate" style={{ maxWidth: 180 }}>{s.name}</div>
                </td>
                <td className="text-end fw-bold font-monospace">{formatPrice(s.price)}</td>
                <td className="text-end"><ChangeTag change={s.change} /></td>
                <td className="text-end small text-secondary d-none d-md-table-cell">{formatVol(s.volume)}</td>
                <td className="text-end small text-secondary d-none d-lg-table-cell">{formatMcap(s.marketCap)}</td>
                <td className="text-end small text-secondary d-none d-md-table-cell">{formatPrice(s.high)}</td>
                <td className="text-end small text-secondary d-none d-md-table-cell pe-4">{formatPrice(s.low)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function BourseClient({ initialData }: { initialData: BourseData | null }) {
  const [data, setData] = useState<BourseData | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<'cap' | 'gainers' | 'losers'>('cap');

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [indicesRes, topCapRes, gainersRes, losersRes] = await Promise.all([
        scannerFetch({ columns: INDEX_COLS, symbols: { tickers: ['CSEMA:MASI', 'CSEMA:MSI20'] }, range: [0, 5] }),
        scannerFetch({ columns: STOCK_COLS, filter: [{ left: 'type', operation: 'equal', right: 'stock' }], sort: { sortBy: 'market_cap_basic', sortOrder: 'desc' }, range: [0, 15] }),
        scannerFetch({ columns: STOCK_COLS, filter: [{ left: 'type', operation: 'equal', right: 'stock' }], sort: { sortBy: 'change', sortOrder: 'desc' }, range: [0, 5] }),
        scannerFetch({ columns: STOCK_COLS, filter: [{ left: 'type', operation: 'equal', right: 'stock' }], sort: { sortBy: 'change', sortOrder: 'asc' }, range: [0, 5] }),
      ]);
      setData({
        indices: indicesRes.data.map((r) => mapIndex(r.d)),
        topCap: topCapRes.data.map((r) => mapStock(r.d)),
        gainers: gainersRes.data.map((r) => mapStock(r.d)),
        losers: losersRes.data.map((r) => mapStock(r.d)),
        fetchedAt: new Date().toISOString(),
      });
      setError(null);
    } catch (e) {
      if (!data) setError(e instanceof Error ? e.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  }, [data]);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 5 * 60_000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (error && !data) {
    return (
      <div className="bg-white p-5 rounded-3 border text-center shadow-sm">
        <p className="text-danger fw-bold mb-1">Impossible de charger les données boursières</p>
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

  const lastUpdate = new Date(data.fetchedAt);

  return (
    <>
      {/* INDICES */}
      <div className="row g-3 mb-4">
        {data.indices.map((idx) => (
          <IndexCard key={idx.ticker} idx={idx} />
        ))}
      </div>

      {/* ACTIONS BAR */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div className="btn-group" role="group" aria-label="Vue du marché">
          <button
            type="button"
            className={`btn btn-sm ${tab === 'cap' ? 'btn-dark' : 'btn-outline-secondary'}`}
            onClick={() => setTab('cap')}
          >
            <BarChart3 size={14} className="me-1" />
            Capitalisation
          </button>
          <button
            type="button"
            className={`btn btn-sm ${tab === 'gainers' ? 'btn-success' : 'btn-outline-secondary'}`}
            onClick={() => setTab('gainers')}
          >
            <TrendingUp size={14} className="me-1" />
            Hausses
          </button>
          <button
            type="button"
            className={`btn btn-sm ${tab === 'losers' ? 'btn-danger' : 'btn-outline-secondary'}`}
            onClick={() => setTab('losers')}
          >
            <TrendingDown size={14} className="me-1" />
            Baisses
          </button>
        </div>

        <div className="d-flex align-items-center gap-2">
          <span className="small text-secondary d-flex align-items-center gap-1">
            <Clock size={12} />
            {lastUpdate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
            onClick={refresh}
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? 'spin-animation' : ''} />
            {loading ? 'Chargement…' : 'Actualiser'}
          </button>
        </div>
      </div>

      {/* TABLE */}
      {tab === 'cap' && (
        <StockTable stocks={data.topCap} title="Principales valeurs par capitalisation" icon={BarChart3} color="#6366f1" />
      )}
      {tab === 'gainers' && (
        <StockTable stocks={data.gainers} title="Plus fortes hausses du jour" icon={TrendingUp} color="#16a34a" />
      )}
      {tab === 'losers' && (
        <StockTable stocks={data.losers} title="Plus fortes baisses du jour" icon={TrendingDown} color="#dc2626" />
      )}

      <style jsx global>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin-animation { animation: spin 1s linear infinite; }
      `}</style>
    </>
  );
}

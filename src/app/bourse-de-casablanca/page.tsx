// src/app/bourse-de-casablanca/page.tsx
// Bourse de Casablanca – Données en temps réel via TradingView Scanner API (gratuit, sans clé)

import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/config/site';
import { BourseClient } from './BourseClient';

export const revalidate = 300; // 5 min

export const metadata: Metadata = {
  title: `Bourse de Casablanca – MASI en direct | ${SITE.name}`,
  description:
    'Cours de la Bourse de Casablanca en temps réel : indice MASI, plus fortes hausses et baisses, valeurs par capitalisation. Données actualisées.',
  alternates: { canonical: '/bourse-de-casablanca' },
  keywords: [
    'bourse casablanca', 'MASI', 'cours bourse maroc', 'actions casablanca',
    'بورصة الدار البيضاء', 'marché boursier maroc', 'cotations casablanca',
  ],
};

export interface StockRow {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changeAbs: number;
  open: number;
  high: number;
  low: number;
  volume: number | null;
  marketCap: number | null;
}

export interface IndexRow {
  ticker: string;
  name: string;
  value: number;
  change: number;
  changeAbs: number;
  open: number;
  high: number;
  low: number;
}

export interface BourseData {
  indices: IndexRow[];
  topCap: StockRow[];
  gainers: StockRow[];
  losers: StockRow[];
  fetchedAt: string;
}

const SCANNER_URL = 'https://scanner.tradingview.com/morocco/scan';

const STOCK_COLS = [
  'name', 'close', 'change', 'change_abs', 'open', 'high', 'low',
  'volume', 'market_cap_basic', 'description',
];

function mapStock(d: (string | number | null)[]): StockRow {
  return {
    ticker: d[0] as string,
    name: d[9] as string,
    price: d[1] as number,
    change: d[2] as number,
    changeAbs: d[3] as number,
    open: d[4] as number,
    high: d[5] as number,
    low: d[6] as number,
    volume: d[7] as number | null,
    marketCap: d[8] as number | null,
  };
}

function mapIndex(d: (string | number | null)[]): IndexRow {
  return {
    ticker: d[0] as string,
    name: d[8] as string,
    value: d[1] as number,
    change: d[2] as number,
    changeAbs: d[3] as number,
    open: d[4] as number,
    high: d[5] as number,
    low: d[6] as number,
  };
}

const INDEX_COLS = [
  'name', 'close', 'change', 'change_abs', 'open', 'high', 'low', 'volume', 'description',
];

async function scannerFetch(body: object): Promise<{ totalCount: number; data: { s: string; d: (string | number | null)[] }[] }> {
  const res = await fetch(SCANNER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Scanner ${res.status}`);
  return res.json();
}

async function fetchBourseData(): Promise<BourseData | null> {
  try {
    const [indicesRes, topCapRes, gainersRes, losersRes] = await Promise.all([
      scannerFetch({
        columns: INDEX_COLS,
        symbols: { tickers: ['CSEMA:MASI', 'CSEMA:MSI20'] },
        range: [0, 5],
      }),
      scannerFetch({
        columns: STOCK_COLS,
        filter: [{ left: 'type', operation: 'equal', right: 'stock' }],
        sort: { sortBy: 'market_cap_basic', sortOrder: 'desc' },
        range: [0, 15],
      }),
      scannerFetch({
        columns: STOCK_COLS,
        filter: [{ left: 'type', operation: 'equal', right: 'stock' }],
        sort: { sortBy: 'change', sortOrder: 'desc' },
        range: [0, 5],
      }),
      scannerFetch({
        columns: STOCK_COLS,
        filter: [{ left: 'type', operation: 'equal', right: 'stock' }],
        sort: { sortBy: 'change', sortOrder: 'asc' },
        range: [0, 5],
      }),
    ]);

    return {
      indices: indicesRes.data.map((r) => mapIndex(r.d)),
      topCap: topCapRes.data.map((r) => mapStock(r.d)),
      gainers: gainersRes.data.map((r) => mapStock(r.d)),
      losers: losersRes.data.map((r) => mapStock(r.d)),
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export default async function BourseDeCasablancaPage() {
  const data = await fetchBourseData();

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container-xl" style={{ maxWidth: 1000 }}>

        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link href="/" className="text-decoration-none">Accueil</Link></li>
            <li className="breadcrumb-item"><Link href="/vie-pratique" className="text-decoration-none">Vie pratique</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Bourse de Casablanca</li>
          </ol>
        </nav>

        <div className="text-center mb-4">
          <h1 className="fw-bold fs-2 text-dark mb-2">📈 Bourse de Casablanca</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: 600 }}>
            Cours en temps réel de la Bourse des Valeurs de Casablanca : indices MASI &amp; MSI20,
            plus fortes hausses et baisses, et principales valeurs par capitalisation.
          </p>
        </div>

        <BourseClient initialData={data} />

        <p className="text-muted small text-center mt-4 mb-0">
          Les cours sont fournis à titre indicatif et mis à jour automatiquement.
          Séance : Lun–Ven, 09h30–15h30. <Link href="/heure-maroc" className="text-primary text-decoration-none">Heure au Maroc →</Link>
        </p>

      </div>
    </div>
  );
}

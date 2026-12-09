import { google } from 'googleapis';
import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';

// --- Configuration ---
let email = process.env.GSC_CLIENT_EMAIL;
let rawKey = process.env.GSC_PRIVATE_KEY;
if ((!email || !rawKey) && process.env.GOOGLE_APPLICATION_CREDENTIALS && existsSync(process.env.GOOGLE_APPLICATION_CREDENTIALS)) {
  const keyJson = JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8'));
  email = keyJson.client_email;
  rawKey = keyJson.private_key;
}
if (!email || !rawKey) {
  console.error('❌ GSC_CLIENT_EMAIL ou GSC_PRIVATE_KEY manquant dans .env.local');
  process.exit(1);
}
const key = rawKey.replace(/\\n/g, '\n');
const siteUrl = process.env.GSC_SITE_URL || 'sc-domain:quartierdeshopitaux.ma';
const baseUrl = process.env.SITE_URL || 'https://quartierdeshopitaux.ma';
const ga4PropertyId = process.env.GA4_PROPERTY_ID;

// Pages clés à inspecter
const pagesToInspect = [
  '/',
  '/annuaire',
  '/pharmacies-de-garde',
  '/offres-professionnels',
  '/blog',
  '/contact',
  '/bourse-de-casablanca',
  '/meteo',
  '/horaires-prieres',
];

// --- Authentification ---
const auth = new google.auth.JWT({
  email,
  key,
  scopes: [
    'https://www.googleapis.com/auth/webmasters.readonly',
    'https://www.googleapis.com/auth/analytics.readonly',
  ],
});

const gsc = google.searchconsole({ version: 'v1', auth });

// --- Dates (GSC a 2-3 jours de retard) ---
const d = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const dates = { startDate: d(30), endDate: d(3) };
const ga4Range = { startDate: '28daysAgo', endDate: 'today' };

// --- Helpers ---
const query = (dimensions, rowLimit = 100) =>
  gsc.searchanalytics
    .query({
      siteUrl,
      requestBody: { ...dates, dimensions, rowLimit },
    })
    .then((r) => r.data.rows ?? []);

console.log(`\n📊 Collecte SEO pour ${baseUrl}`);
console.log(`   Période GSC : ${dates.startDate} → ${dates.endDate}`);

// --- 1. GSC performances ---
console.log('\n1/5 GSC performances par requête...');
const queries = await query(['query']);

console.log('2/5 GSC performances par page...');
const pages = await query(['page']);

// --- 2. Sitemaps ---
console.log('3/5 GSC sitemaps...');
let sitemaps = [];
try {
  const res = await gsc.sitemaps.list({ siteUrl });
  sitemaps = res.data.sitemap ?? [];
} catch (e) {
  console.warn('   ⚠️ Sitemaps non accessibles:', e.message);
}

// --- 3. Inspection d'URL ---
console.log('4/5 GSC inspection des pages clés...');
const urlsToInspect = pagesToInspect.map((p) => `${baseUrl}${p}`);

const inspections = [];
for (const url of urlsToInspect) {
  try {
    const r = await gsc.urlInspection.index.inspect({
      requestBody: { inspectionUrl: url, siteUrl },
    });
    inspections.push({
      url,
      verdict: r.data.inspectionResult?.indexStatusResult?.verdict,
      coverageState: r.data.inspectionResult?.indexStatusResult?.coverageState,
      robotsTxtState: r.data.inspectionResult?.indexStatusResult?.robotsTxtState,
      indexingState: r.data.inspectionResult?.indexStatusResult?.indexingState,
      pageFetchState: r.data.inspectionResult?.indexStatusResult?.pageFetchState,
      lastCrawlTime: r.data.inspectionResult?.indexStatusResult?.lastCrawlTime,
    });
    console.log(`   ✓ ${url} → ${r.data.inspectionResult?.indexStatusResult?.verdict || 'N/A'}`);
  } catch (e) {
    inspections.push({ url, error: e.message });
    console.warn(`   ✗ ${url} → ${e.message}`);
  }
}

// --- 4. GA4 ---
console.log('5/5 GA4 trafic par page...');
let ga4Data = [];
if (ga4PropertyId) {
  try {
    const ga = new BetaAnalyticsDataClient({
      credentials: { client_email: email, private_key: key },
    });
    const [gaRes] = await ga.runReport({
      property: `properties/${ga4PropertyId}`,
      dateRanges: [ga4Range],
      dimensions: [
        { name: 'pagePath' },
        { name: 'sessionDefaultChannelGroup' },
      ],
      metrics: [
        { name: 'sessions' },
        { name: 'engagementRate' },
        { name: 'conversions' },
        { name: 'bounceRate' },
        { name: 'averageSessionDuration' },
      ],
      limit: 200,
    });
    ga4Data = (gaRes.rows ?? []).map((row) => ({
      pagePath: row.dimensionValues[0].value,
      channel: row.dimensionValues[1].value,
      sessions: parseInt(row.metricValues[0].value),
      engagementRate: parseFloat(row.metricValues[1].value),
      conversions: parseInt(row.metricValues[2].value),
      bounceRate: parseFloat(row.metricValues[3].value),
      avgSessionDuration: parseFloat(row.metricValues[4].value),
    }));
  } catch (e) {
    console.warn('   ⚠️ GA4 non accessible:', e.message);
  }
} else {
  console.warn('   ⚠️ GA4_PROPERTY_ID non défini, skip GA4');
}

// --- 5. Écrire le rapport ---
mkdirSync('seo-data', { recursive: true });
const report = {
  generatedAt: new Date().toISOString(),
  site: siteUrl,
  baseUrl,
  period: dates,
  gsc: {
    queries: queries.map((r) => ({
      query: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    pages: pages.map((r) => ({
      page: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    sitemaps,
    inspections,
  },
  ga4: ga4Data,
  summary: {
    totalClicks: queries.reduce((s, r) => s + r.clicks, 0),
    totalImpressions: queries.reduce((s, r) => s + r.impressions, 0),
    avgPosition: queries.length
      ? (queries.reduce((s, r) => s + r.position, 0) / queries.length).toFixed(1)
      : null,
    avgCtr: queries.length
      ? ((queries.reduce((s, r) => s + r.ctr, 0) / queries.length) * 100).toFixed(2) + '%'
      : null,
    pagesIndexed: inspections.filter((i) => i.verdict === 'PASS').length,
    pagesNotIndexed: inspections.filter((i) => i.verdict !== 'PASS' && !i.error).length,
    pagesInspected: inspections.length,
  },
};

writeFileSync('seo-data/latest.json', JSON.stringify(report, null, 2));
console.log(`\n✅ Rapport généré → seo-data/latest.json`);
console.log(`   Clics: ${report.summary.totalClicks} | Impressions: ${report.summary.totalImpressions}`);
console.log(`   Position moyenne: ${report.summary.avgPosition} | CTR moyen: ${report.summary.avgCtr}`);
console.log(`   Pages indexées: ${report.summary.pagesIndexed}/${report.summary.pagesInspected}`);

import fs from 'node:fs';
import path from 'node:path';
import { google } from 'googleapis';
import { BetaAnalyticsDataClient } from '@google-analytics/data';

function formatDate(d) {
  return d.toISOString().slice(0, 10);
}

function getCredentials() {
  const clientEmail = process.env.GSC_CLIENT_EMAIL;
  const rawKey = process.env.GSC_PRIVATE_KEY;
  if (clientEmail && rawKey) {
    return {
      client_email: clientEmail,
      private_key: rawKey.replace(/\\n/g, '\n'),
    };
  }
  const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (keyFile && fs.existsSync(keyFile)) {
    const parsed = JSON.parse(fs.readFileSync(keyFile, 'utf8'));
    return {
      client_email: parsed.client_email,
      private_key: parsed.private_key,
    };
  }
  return null;
}

async function main() {
  const siteUrl = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://quartierdeshopitaux.ma').replace(/\/+$/, '');
  const gscSiteUrl = process.env.GSC_SITE_URL || `${siteUrl}/`;
  const ga4PropertyId = process.env.GA4_PROPERTY_ID || '';

  const credentials = getCredentials();
  if (!credentials?.client_email || !credentials?.private_key) {
    console.error('[SEO-REPORT] Missing credentials: set GSC_CLIENT_EMAIL and GSC_PRIVATE_KEY in .env.local (or GOOGLE_APPLICATION_CREDENTIALS).');
    process.exit(1);
  }

  const end = new Date();
  end.setUTCDate(end.getUTCDate() - 3);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 27);
  const startDate = formatDate(start);
  const endDate = formatDate(end);

  const report = {
    generatedAt: new Date().toISOString(),
    period: { startDate, endDate },
    gscSiteUrl,
    ga4PropertyId: ga4PropertyId || null,
    searchConsole: {
      status: 'pending',
      error: null,
      byQuery: [],
      byPage: [],
      byCountry: [],
      byDevice: [],
      sitemaps: [],
      urlInspection: [],
    },
    ga4: {
      status: 'pending',
      error: null,
      byPage: [],
      byChannel: [],
    },
  };

  // 1. Google Search Console
  try {
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
    });
    const searchconsole = google.searchconsole({ version: 'v1', auth });

    const runQuery = async (dimensions, rowLimit = 500) => {
      const res = await searchconsole.searchanalytics.query({
        siteUrl: gscSiteUrl,
        requestBody: {
          startDate,
          endDate,
          dimensions,
          rowLimit,
        },
      });
      return res.data.rows || [];
    };

    const [byQuery, byPage, byCountry, byDevice, sitemapsRes] = await Promise.all([
      runQuery(['query'], 500),
      runQuery(['page'], 500),
      runQuery(['country'], 100),
      runQuery(['device'], 20),
      searchconsole.sitemaps.list({ siteUrl: gscSiteUrl }),
    ]);

    report.searchConsole.byQuery = byQuery;
    report.searchConsole.byPage = byPage;
    report.searchConsole.byCountry = byCountry;
    report.searchConsole.byDevice = byDevice;
    report.searchConsole.sitemaps = sitemapsRes.data.sitemap || [];

    const candidateUrls = [
      `${siteUrl}/`,
      `${siteUrl}/annuaire`,
      `${siteUrl}/quartier-des-hopitaux`,
      `${siteUrl}/sante`,
      `${siteUrl}/pharmacies-de-garde`,
      `${siteUrl}/actualites`,
      `${siteUrl}/blog`,
      `${siteUrl}/agenda`,
      `${siteUrl}/contact`,
      `${siteUrl}/offres-professionnels`,
      `${siteUrl}/bourse-de-casablanca`,
      `${siteUrl}/meteo`,
      `${siteUrl}/horaires-prieres`,
      `${siteUrl}/heure-maroc`,
      ...byPage.map((r) => r.keys?.[0]).filter(Boolean),
    ];
    const uniqueUrls = Array.from(new Set(candidateUrls)).slice(0, 30);

    for (const inspectionUrl of uniqueUrls) {
      try {
        const inspectRes = await searchconsole.urlInspection.index.inspect({
          requestBody: {
            inspectionUrl,
            siteUrl: gscSiteUrl,
          },
        });
        const result = inspectRes.data.inspectionResult?.indexStatusResult || {};
        report.searchConsole.urlInspection.push({
          url: inspectionUrl,
          verdict: result.verdict || null,
          coverageState: result.coverageState || null,
          indexingState: result.indexingState || null,
          lastCrawlTime: result.lastCrawlTime || null,
          googleCanonical: result.googleCanonical || null,
          userCanonical: result.userCanonical || null,
        });
      } catch (err) {
        report.searchConsole.urlInspection.push({
          url: inspectionUrl,
          error: err?.message || 'Inspection failed',
        });
      }
    }

    report.searchConsole.status = 'ok';
  } catch (err) {
    const code = err?.code || err?.response?.status || '';
    const msg = err?.message || 'Search Console error';
    report.searchConsole.status = 'error';
    report.searchConsole.error = `${code ? `${code} ` : ''}${msg}`;
    console.error(`[GSC ERROR] ${report.searchConsole.error}`);
  }

  // 2. Google Analytics 4
  if (!ga4PropertyId) {
    report.ga4.status = 'skipped';
    report.ga4.error = 'GA4_PROPERTY_ID not set in .env.local';
  } else {
    try {
      const analyticsDataClient = new BetaAnalyticsDataClient({ credentials });
      const property = ga4PropertyId.startsWith('properties/') ? ga4PropertyId : `properties/${ga4PropertyId}`;

      const [pageReport] = await analyticsDataClient.runReport({
        property,
        dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
        dimensions: [{ name: 'pagePath' }],
        metrics: [
          { name: 'sessions' },
          { name: 'totalUsers' },
          { name: 'engagementRate' },
          { name: 'conversions' },
        ],
        limit: 100,
      });

      const [channelReport] = await analyticsDataClient.runReport({
        property,
        dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
        dimensions: [{ name: 'sessionDefaultChannelGroup' }],
        metrics: [
          { name: 'sessions' },
          { name: 'totalUsers' },
          { name: 'engagementRate' },
          { name: 'conversions' },
        ],
        limit: 50,
      });

      report.ga4.byPage = (pageReport.rows || []).map((r) => ({
        pagePath: r.dimensionValues?.[0]?.value,
        sessions: Number(r.metricValues?.[0]?.value || 0),
        users: Number(r.metricValues?.[1]?.value || 0),
        engagementRate: Number(r.metricValues?.[2]?.value || 0),
        conversions: Number(r.metricValues?.[3]?.value || 0),
      }));

      report.ga4.byChannel = (channelReport.rows || []).map((r) => ({
        channel: r.dimensionValues?.[0]?.value,
        sessions: Number(r.metricValues?.[0]?.value || 0),
        users: Number(r.metricValues?.[1]?.value || 0),
        engagementRate: Number(r.metricValues?.[2]?.value || 0),
        conversions: Number(r.metricValues?.[3]?.value || 0),
      }));

      report.ga4.status = 'ok';
    } catch (err) {
      const code = err?.code || '';
      const msg = err?.message || 'GA4 error';
      report.ga4.status = 'error';
      report.ga4.error = `${code ? `${code} ` : ''}${msg}`;
      console.error(`[GA4 ERROR] ${report.ga4.error}`);
    }
  }

  const outDir = path.resolve(process.cwd(), 'seo-data');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'latest.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`[SEO-REPORT] Written ${outPath} (GSC=${report.searchConsole.status}, GA4=${report.ga4.status})`);
}

main().catch((err) => {
  console.error('[SEO-REPORT] Unexpected failure:', err?.message || err);
  process.exit(1);
});

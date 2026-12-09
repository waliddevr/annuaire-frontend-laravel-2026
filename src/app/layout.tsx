// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import 'leaflet/dist/leaflet.css';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ClientWidgets } from '@/components/layout/ClientWidgets';
import { CANONICAL_DOMAIN } from '@/config/seoCategories';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_DOMAIN),
  title: {
    default: 'Quartier des Hôpitaux – Annuaire | Casablanca',
    template: '%s | Quartier des Hôpitaux Casablanca',
  },
  description:
    'Annuaire officiel et guide local du Quartier des Hôpitaux à Casablanca : médecins par spécialité, cliniques, pharmacies de garde, restaurants et commerces.',
  keywords: [
    'Quartier des Hôpitaux', 'Casablanca', 'Annuaire', 'Médecins', 'Pharmacies de garde',
    'Cliniques', 'Immobilier', 'Services'
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'APgF--m4WRzr_al-BTOGDF3hzKzVqv-bLAEWuYUokAk',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: CANONICAL_DOMAIN,
    siteName: 'Quartier des Hôpitaux – Annuaire',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quartier des Hôpitaux – Annuaire | Casablanca',
    description:
      'Annuaire officiel et guide local du Quartier des Hôpitaux à Casablanca : médecins, cliniques, pharmacies de garde et services.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Google Tag (GTM-NWXDXCHB) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NWXDXCHB"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />

        {/* Preconnect API & Fonts */}
        <link rel="preconnect" href="https://api.quartierdeshopitaux.ma" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.quartierdeshopitaux.ma" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicons */}
        <link rel="shortcut icon" href="/img/favicon.ico" type="image/x-icon" />
        <link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/img/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/img/apple-touch-icon.png" />

        {/* CSS critiques uniquement */}
        <link href="/css/bootstrap.min.css" rel="stylesheet" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <div id="page" suppressHydrationWarning>
          <Header />
          {children}
          <Footer />
        </div>

        <ClientWidgets />
      </body>
    </html>
  );
}

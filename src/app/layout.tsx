import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export const metadata: Metadata = {
  title: {
    default: 'Quartier des Hôpitaux – Annuaire Professionnel Casablanca',
    template: '%s | Quartier des Hôpitaux Casablanca',
  },
  description: 'Trouvez médecins, cliniques, pharmacies de garde, commerces et services au Quartier des Hôpitaux à Casablanca.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

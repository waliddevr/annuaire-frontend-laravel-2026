// src/components/home/ProSectionQuotes.tsx
// Refonte Section Pro Homepage — Style Yellow Pages Australia (section #section-quotes)
// Image tablette à droite + vague courbe jaune #ffce00 + bouton WhatsApp unique

import Image from 'next/image';
import styles from './ProSectionQuotes.module.css';

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PC9zdmc+';

export function ProSectionQuotes() {
  return (
    <section className={styles.sectionQuotesContainer} aria-label="Développez votre clientèle locale">
      <div className={styles.sectionQuotes}>
        <Image
          className={styles.quotesHero}
          src="/images/pro-hero.webp"
          width={400}
          height={392}
          loading="lazy"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          sizes="(max-width: 768px) 280px, 400px"
          alt="Développez votre visibilité au Quartier des Hôpitaux Casablanca avec notre annuaire professionnel."
        />
        <h2>Développez votre clientèle locale.</h2>
        <p>
          Que vous soyez médecin, clinique, pharmacie, laboratoire ou commerce
          de proximité, l&apos;annuaire du Quartier des Hôpitaux connecte chaque jour
          votre établissement à des milliers de patients et usagers qui cherchent
          un professionnel de confiance à Casablanca.
        </p>
        <p>
          Référencez votre activité dès maintenant et recevez des demandes
          de contact directement via WhatsApp.
        </p>
        <a
          className={styles.quotesButton}
          href="https://wa.me/212661934524?text=Bonjour%2C%20je%20souhaite%20r%C3%A9f%C3%A9rencer%20mon%20activit%C3%A9%20sur%20l'annuaire%20du%20Quartier%20des%20H%C3%B4pitaux."
          target="_blank"
          rel="noopener noreferrer"
        >
          Nous contacter
        </a>
      </div>
    </section>
  );
}

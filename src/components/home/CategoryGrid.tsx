// src/components/home/CategoryGrid.tsx
// Structure HTML exacte de html/index.html (.main_categories)

import Link from 'next/link';

export function CategoryGrid() {
  return (
    <div className="main_categories">
      <div className="container">
        <ul className="clearfix">
          <li>
            <Link href="/sante/medecins">
              <i className="icon-shop"></i>
              <h3>Médecins</h3>
            </Link>
          </li>
          <li>
            <Link href="/sante/cliniques">
              <i className="icon-lodging"></i>
              <h3>Cliniques</h3>
            </Link>
          </li>
          <li>
            <Link href="/sante/pharmacies-de-garde">
              <i className="icon-restaurant"></i>
              <h3>Gardes 24h</h3>
            </Link>
          </li>
          <li>
            <Link href="/services">
              <i className="icon-bar"></i>
              <h3>Services</h3>
            </Link>
          </li>
          <li>
            <Link href="/annuaire">
              <i className="icon-dot-3"></i>
              <h3>Annuaire A-Z</h3>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

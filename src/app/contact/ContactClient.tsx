'use client';
// src/app/contact/page.tsx
// Page de contact 100% Yelp avec honeypot anti-spam, rate limit et coordonnées locales

import { useState } from 'react';
import { submitContactAction } from '@/actions/contact';
import { HoneypotField } from '@/components/ui/HoneypotField';
import Link from 'next/link';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await submitContactAction(formData);

    setLoading(false);
    if (!res.success) {
      setError(res.error || 'Erreur lors de l’envoi.');
    } else {
      setSuccess(res.message || 'Message envoyé avec succès.');
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <main style={{ background: '#fdfdfd' }}>
      {/* HEADER YELP */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ebebeb', padding: '28px 0 20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Accueil</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Contact</li>
            </ol>
          </nav>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>
                ✉️ Contactez l&apos;équipe de l&apos;Annuaire
              </h1>
              <p className="text-muted small mb-0">
                Une question, un signalement d&apos;horaires, une réclamation de fiche ou un partenariat ?
              </p>
            </div>
            <Link href="/a-propos" className="btn btn-outline-dark btn-sm fw-bold">
              ℹ️ À propos du site
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-5">
          {/* FORMULAIRE GAUCHE */}
          <div className="col-lg-7">
            <div className="card border p-4 rounded-3 shadow-sm bg-white">
              <h4 className="fw-bold mb-3">Envoyer un message</h4>

              {error && <div className="alert alert-danger mb-4 small">{error}</div>}
              {success && <div className="alert alert-success mb-4 small">{success}</div>}

              <form onSubmit={handleSubmit} id="contactform">
                <HoneypotField />

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Votre nom complet *</label>
                    <input className="form-control" type="text" name="nom" required placeholder="Ex : Dr. Ahmed Bennani" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Adresse e-mail *</label>
                    <input className="form-control" type="email" name="email" required placeholder="nom@exemple.ma" />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Téléphone (optionnel)</label>
                    <input className="form-control" type="tel" name="telephone" placeholder="+212 6..." />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Objet du message *</label>
                    <select name="sujet" className="form-select" required>
                      <option value="Question générale">Question générale</option>
                      <option value="Reclamation fiche">Réclamer ou certifier ma fiche</option>
                      <option value="Signalement erreur">Signaler une erreur de coordonnées</option>
                      <option value="Partenariat">Partenariat & Référencement</option>
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-bold">Message détaillé *</label>
                  <textarea className="form-control" name="contenu" rows={5} required placeholder="Précisez votre demande ou les éléments de modification..."></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-yelp px-4 py-2"
                >
                  {loading ? 'Envoi en cours...' : 'Envoyer le message →'}
                </button>
              </form>
            </div>
          </div>

          {/* INFOS CONTACT DROITE */}
          <div className="col-lg-5">
            <div className="card border p-4 rounded-3 shadow-sm bg-white mb-4">
              <h5 className="fw-bold mb-3">Permanence Locale</h5>
              <p className="text-secondary small mb-3">
                L&apos;Annuaire du Quartier des Hôpitaux est une plateforme indépendante de valorisation du patrimoine médical et commercial local.
              </p>
              <div className="mb-3">
                <div className="fw-bold small text-muted text-uppercase mb-1">Email direct</div>
                <a href="mailto:contact@quartierhopitaux.ma" className="text-dark fw-semibold">
                  ✉️ contact@quartierhopitaux.ma
                </a>
              </div>
              <div className="mb-3">
                <div className="fw-bold small text-muted text-uppercase mb-1">Localisation</div>
                <div className="text-dark">📍 Quartier des Hôpitaux, Casablanca — Maroc</div>
              </div>
              <hr />
              <div>
                <div className="fw-bold small text-danger text-uppercase mb-1">Urgences vitales</div>
                <div className="text-muted small mb-2">Pour toute urgence médicale ou de secours immédiat :</div>
                <a href="tel:15" className="btn btn-sm btn-outline-danger me-2">
                  🔥 15 Protection Civile
                </a>
                <a href="tel:141" className="btn btn-sm btn-outline-danger">
                  🚑 141 SAMU
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

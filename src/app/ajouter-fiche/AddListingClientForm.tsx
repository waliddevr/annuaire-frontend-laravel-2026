'use client';
// src/app/ajouter-fiche/AddListingClientForm.tsx

import { useState } from 'react';
import { submitListingAction } from '@/actions/listings';
import { HoneypotField } from '@/components/ui/HoneypotField';
import Link from 'next/link';

interface Props {
  categories: { id: string; nom: string; slug: string }[];
  isAuthenticated: boolean;
}

export function AddListingClientForm({ categories, isAuthenticated }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await submitListingAction(formData);

    setLoading(false);
    if (!res.success) {
      setError(res.error || 'Erreur lors de la soumission.');
    } else {
      setSuccess(res.message || 'Fiche soumise avec succès.');
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <div className="card shadow-sm border p-4">
      {error && <div className="alert alert-danger mb-4">{error}</div>}
      {success && <div className="alert alert-success mb-4">{success}</div>}

      {!isAuthenticated && (
        <div className="alert alert-warning mb-4">
          Vous n&apos;êtes pas connecté. Pour gérer ultérieurement votre fiche et suivre vos statistiques, nous vous recommandons de{' '}
          <Link href="/auth/connexion" className="fw-bold text-dark text-decoration-underline">
            vous connecter ou créer un compte pro
          </Link>.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <HoneypotField />

        <h4 className="border-bottom pb-2 mb-3">1. Informations générales</h4>
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label fw-bold">Nom de l&apos;établissement / Médecin *</label>
            <input
              type="text"
              name="nom"
              className="form-control"
              placeholder="Ex : Cabinet Dentaire Dr. Alami"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Catégorie principale *</label>
            <select name="categorieId" className="form-select" required>
              <option value="">Sélectionnez une catégorie...</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Spécialité (médecins & experts)</label>
            <input
              type="text"
              name="specialite"
              className="form-control"
              placeholder="Ex : Cardiologue, Pédiatre, Expert-comptable..."
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Site Web</label>
            <input
              type="url"
              name="siteWeb"
              className="form-control"
              placeholder="https://www.exemple.ma"
            />
          </div>
          <div className="col-12">
            <label className="form-label fw-bold">Description complète</label>
            <textarea
              name="description"
              className="form-control"
              rows={4}
              placeholder="Présentez votre établissement, vos soins, diplômes, équipements ou services..."
            ></textarea>
          </div>
        </div>

        <h4 className="border-bottom pb-2 mb-3">2. Coordonnées & Localisation</h4>
        <div className="row g-3 mb-4">
          <div className="col-12">
            <label className="form-label fw-bold">Adresse dans le quartier *</label>
            <input
              type="text"
              name="adresse"
              className="form-control"
              placeholder="Ex : 24 Rue Al Massira, Quartier des Hôpitaux"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Numéro de téléphone</label>
            <input
              type="tel"
              name="telephone"
              className="form-control"
              placeholder="0522-00-00-00"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Numéro WhatsApp</label>
            <input
              type="tel"
              name="whatsapp"
              className="form-control"
              placeholder="0600-00-00-00"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Adresse e-mail professionnelle</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="contact@cabinet.ma"
            />
          </div>
        </div>

        <h4 className="border-bottom pb-2 mb-3">3. Horaires d&apos;ouverture habituels</h4>
        <div className="row g-2 mb-4">
          <div className="col-md-6">
            <label className="form-label small fw-bold">Lundi à Jeudi</label>
            <input
              type="text"
              name="h_lundi"
              className="form-control form-control-sm"
              defaultValue="09:00 - 18:00"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold">Vendredi</label>
            <input
              type="text"
              name="h_vendredi"
              className="form-control form-control-sm"
              defaultValue="09:00 - 12:30 / 14:30 - 18:00"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold">Samedi</label>
            <input
              type="text"
              name="h_samedi"
              className="form-control form-control-sm"
              defaultValue="09:00 - 13:00"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold">Dimanche</label>
            <input
              type="text"
              name="h_dimanche"
              className="form-control form-control-sm"
              defaultValue="Fermé"
            />
          </div>
        </div>

        <div className="text-end">
          <button type="submit" className="btn btn-yelp px-4 py-2 fw-bold" disabled={loading}>
            {loading ? 'Envoi en cours...' : 'Soumettre ma fiche pour validation →'}
          </button>
        </div>
      </form>
    </div>
  );
}

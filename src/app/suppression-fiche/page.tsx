// src/app/suppression-fiche/page.tsx
// Formulaire officiel de droit d'opposition et demande de suppression de fiche (Loi marocaine 09-08)

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Send, CheckCircle2, ArrowLeft } from 'lucide-react';


export default function SuppressionFichePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nomDemandeur: '',
    qualite: 'titulaire', // titulaire, mandataire, tiers
    email: '',
    telephone: '',
    nomEtablissement: '',
    urlFiche: '',
    motif: 'suppression_definitive',
    justificatifTexte: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation traitement RGPD / CNDP
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="qh-container" style={{ maxWidth: '780px' }}>
        
        {/* FIL D'ARIANE */}
        <div className="mb-4">
          <Link href="/" className="text-decoration-none small text-secondary d-inline-flex align-items-center gap-1 hover-primary">
            <ArrowLeft size={14} /> Retour à l&apos;accueil
          </Link>
        </div>

        <div className="bg-white p-4 p-md-5 rounded-4 border shadow-sm" style={{ borderColor: 'var(--qh-border)' }}>
          
          <div className="text-center mb-4">
            <div
              className="d-inline-flex p-3 rounded-circle mb-3"
              style={{ backgroundColor: 'var(--qh-blue-light)', color: 'var(--qh-blue)' }}
            >
              <ShieldCheck size={36} />
            </div>
            <h1 className="fw-bold fs-3 text-dark mb-2">
              Signaler ou demander la suppression d&apos;une fiche
            </h1>
            <p className="text-secondary small mb-0 max-w-xl mx-auto">
              Conformément à la <strong>loi marocaine n° 09-08</strong> relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel, vous disposez d&apos;un droit d&apos;accès, de rectification et d&apos;opposition.
            </p>
          </div>

          {submitted ? (
            <div className="p-4 text-center rounded-3 bg-light border border-success border-opacity-25 my-4">
              <CheckCircle2 size={48} className="text-success mx-auto mb-3" />
              <h4 className="fw-bold text-dark mb-2">Votre demande a bien été enregistrée</h4>
              <p className="text-secondary small mb-4">
                Notre équipe de modération traitera votre requête dans un délai maximum de <strong>48 heures ouvrées</strong> conformément aux dispositions de la CNDP. Un accusé de réception a été envoyé à l&apos;adresse <strong>{form.email}</strong>.
              </p>
              <Link href="/" className="btn btn-primary fw-bold px-4 py-2" style={{ backgroundColor: 'var(--qh-blue)', borderColor: 'var(--qh-blue)' }}>
                Retourner à l&apos;annuaire
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              
              <div className="alert alert-info small py-2 px-3 mb-2" style={{ backgroundColor: 'var(--qh-blue-light)', borderColor: 'var(--qh-border)', color: 'var(--qh-blue)' }}>
                Les fiches d&apos;entreprises répertoriées sur cet annuaire sont strictement circonscrites au <strong>Quartier des Hôpitaux à Casablanca</strong>. Si votre établissement ne s&apos;y trouve pas ou si vous souhaitez le retirer, complétez ce formulaire.
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-secondary">Nom et prénom du demandeur *</label>
                  <input
                    type="text"
                    name="nomDemandeur"
                    value={form.nomDemandeur}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Ex: Dr. Ahmed Benani"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-secondary">Qualité du demandeur *</label>
                  <select
                    name="qualite"
                    value={form.qualite}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="titulaire">Titulaire ou dirigeant de l&apos;établissement</option>
                    <option value="mandataire">Mandataire autorisé / Représentant légal</option>
                    <option value="tiers">Tiers / Patient / Usager</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-secondary">Adresse email de contact *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="contact@cabinet-medical.ma"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-secondary">Numéro de téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={form.telephone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="05 22 XX XX XX"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-secondary">Nom de la fiche / Établissement concerné *</label>
                  <input
                    type="text"
                    name="nomEtablissement"
                    value={form.nomEtablissement}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Ex: Centre de Pédiatrie"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-bold text-secondary">Lien de la fiche sur l&apos;annuaire</label>
                  <input
                    type="text"
                    name="urlFiche"
                    value={form.urlFiche}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://quartierhopitaux.ma/fiche/..."
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small fw-bold text-secondary">Motif principal de la demande *</label>
                  <select
                    name="motif"
                    value={form.motif}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="suppression_definitive">Suppression définitive de la fiche (Droit d&apos;opposition Loi 09-08)</option>
                    <option value="hors_zone">Établissement situé en dehors du Quartier des Hôpitaux</option>
                    <option value="cessation_activite">Cessation définitive d&apos;activité ou fermeture de cabinet</option>
                    <option value="rectification">Données erronées ou coordonnées obsolètes</option>
                    <option value="autre">Autre motif légitime</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label small fw-bold text-secondary">Précisions complémentaires *</label>
                  <textarea
                    name="justificatifTexte"
                    value={form.justificatifTexte}
                    onChange={handleChange}
                    rows={4}
                    className="form-control"
                    placeholder="Veuillez préciser tout élément permettant de valider l'exactitude de votre requête (ex: n° ICE, adresse exacte, qualité pour agir)..."
                    required
                  />
                </div>
              </div>

              <div className="mt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary fw-bold w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: 'var(--qh-blue)', borderColor: 'var(--qh-blue)' }}
                >
                  <Send size={16} />
                  <span>{loading ? 'Envoi en cours...' : 'Transmettre la demande de suppression'}</span>
                </button>
              </div>

            </form>
          )}

          <div className="mt-4 pt-3 border-top text-center text-muted" style={{ fontSize: '0.78rem' }}>
            <span>CNDP (Commission Nationale de contrôle de la protection des Données à caractère Personnel) — Déclaration n° [à compléter]. Traitement sous 48h.</span>
          </div>

        </div>
      </div>
    </div>
  );
}

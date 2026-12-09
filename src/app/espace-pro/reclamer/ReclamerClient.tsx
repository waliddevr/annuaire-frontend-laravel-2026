'use client';
// src/app/espace-pro/reclamer/page.tsx
// Formulaire de revendication de fiche professionnelle – Quartier des Hôpitaux, Casablanca

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Building2,
  User,
  Phone,
  Mail,
  MessageSquare,
  Clock,
  ArrowLeft,
  Lock,
} from 'lucide-react';

function ReclamerFormContent() {
  const searchParams = useSearchParams();
  const ficheSlug = searchParams.get('fiche') || '';

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [societe, setSociete] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [fetchingListing, setFetchingListing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Pré-remplir le nom de l'établissement si ficheSlug est fourni
  useEffect(() => {
    if (!ficheSlug) return;
    setFetchingListing(true);
    fetch(`/api/listings/${encodeURIComponent(ficheSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.nom) {
          setSociete(data.nom);
        } else {
          // Formater le slug en titre par défaut
          const formatted = ficheSlug
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());
          setSociete(formatted);
        }
      })
      .catch(() => {
        const formatted = ficheSlug
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        setSociete(formatted);
      })
      .finally(() => setFetchingListing(false));
  }, [ficheSlug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!nom.trim() || !telephone.trim() || !email.trim()) {
      setErrorMessage('Veuillez renseigner votre nom, téléphone et adresse email.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/claims', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: nom.trim(),
          prenom: prenom.trim(),
          telephone: telephone.trim(),
          email: email.trim(),
          societe: societe.trim(),
          message: message.trim(),
          ficheSlug: ficheSlug || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de l\'envoi du formulaire.');
      }

      setSuccess(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 text-center bg-white">
        <div
          className="mx-auto d-flex align-items-center justify-content-center rounded-circle mb-3"
          style={{ width: '64px', height: '64px', background: '#dcfce7', color: '#16a34a' }}
        >
          <CheckCircle2 size={36} />
        </div>
        <h2 className="fw-bold fs-3 text-dark mb-2">Demande envoyée avec succès</h2>
        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '480px', lineHeight: '1.6' }}>
          Merci pour votre démarche. Un conseiller de l&apos;annuaire du <strong>Quartier des Hôpitaux</strong> vous contactera sous <strong>24h</strong> pour valider votre identité et activer vos coordonnées professionnelles.
        </p>

        <div className="p-3 bg-light rounded-3 text-start small mb-4 mx-auto" style={{ maxWidth: '420px' }}>
          <div className="d-flex justify-content-between py-1 border-bottom">
            <span className="text-muted">Établissement :</span>
            <span className="fw-semibold text-dark">{societe || ficheSlug || 'Non spécifié'}</span>
          </div>
          <div className="d-flex justify-content-between py-1 border-bottom">
            <span className="text-muted">Contact :</span>
            <span className="fw-semibold text-dark">{prenom} {nom}</span>
          </div>
          <div className="d-flex justify-content-between py-1">
            <span className="text-muted">Téléphone :</span>
            <span className="fw-semibold text-dark">{telephone}</span>
          </div>
        </div>

        <div>
          {ficheSlug ? (
            <Link
              href={`/fiche/${ficheSlug}`}
              className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 me-2"
            >
              Retour à la fiche
            </Link>
          ) : (
            <Link
              href="/"
              className="btn btn-outline-dark fw-bold px-4 py-2 rounded-3 me-2"
            >
              Retour à l&apos;accueil
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card border shadow-sm rounded-4 p-4 p-md-5 bg-white">
      {ficheSlug && (
        <div className="mb-3">
          <Link
            href={`/fiche/${ficheSlug}`}
            className="small text-muted text-decoration-none d-inline-flex align-items-center gap-1 hover-primary"
          >
            <ArrowLeft size={14} /> Retour à la fiche
          </Link>
        </div>
      )}

      <div className="d-flex align-items-center gap-2 mb-2 text-primary">
        <Lock size={20} style={{ color: 'var(--qh-blue, #083567)' }} />
        <span className="small fw-bold text-uppercase tracking-wider" style={{ color: 'var(--qh-blue, #083567)' }}>
          Espace Professionnel
        </span>
      </div>

      <h1 className="fw-bold fs-2 text-dark mb-2">
        Réclamer votre fiche professionnelle
      </h1>

      {/* Message officiel obligatoire */}
      <div
        className="d-flex align-items-start gap-3 p-3 rounded-3 mb-4"
        style={{ background: '#fefce8', border: '1px solid #fef08a' }}
      >
        <Clock size={20} className="text-warning flex-shrink-0 mt-1" />
        <div className="small text-dark">
          <strong>Validation rapide :</strong> Un conseiller vous contactera sous <strong>24h</strong> pour valider votre identité et activer vos coordonnées sur l&apos;annuaire du Quartier des Hôpitaux.
        </div>
      </div>

      {errorMessage && (
        <div className="alert alert-danger d-flex align-items-center gap-2 py-2 mb-4" role="alert">
          <AlertCircle size={18} className="flex-shrink-0" />
          <div className="small">{errorMessage}</div>
        </div>
      )}

      {/* CONTACT DIRECT WHATSAPP */}
      <div className="text-center py-4 my-2">
        <div
          className="mx-auto d-flex align-items-center justify-content-center rounded-circle mb-3"
          style={{ width: '72px', height: '72px', background: '#dcfce7', color: '#16a34a' }}
        >
          <Phone size={36} />
        </div>
        <h2 className="fw-bold fs-4 text-dark mb-2">
          Contact direct avec l&apos;administrateur
        </h2>
        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '480px', lineHeight: '1.6' }}>
          Pour réclamer, vérifier ou mettre à jour les coordonnées de votre établissement {societe ? `(« ${societe} »)` : ''}, contactez directement l&apos;administrateur sur WhatsApp. Vos modifications seront traitées rapidement.
        </p>
        <a
          href={`https://wa.me/212661934524?text=${encodeURIComponent(`Bonjour, je souhaite réclamer et mettre à jour la fiche de mon établissement ${societe ? `« ${societe} »` : ''} sur l'annuaire du Quartier des Hôpitaux.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-success btn-lg fw-bold px-4 py-3 d-inline-flex align-items-center gap-2 shadow-sm"
          style={{ backgroundColor: '#25d366', borderColor: '#25d366', borderRadius: '10px' }}
        >
          <Phone size={20} />
          <span>Contacter sur WhatsApp</span>
        </a>
      </div>

      {/* DÉSACTIVÉ — pas de formulaire de réclamation pour l'instant, contact direct WhatsApp */}
      {/*
      <form id="claim-form" onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-12">
            <label htmlFor="societe" className="form-label small fw-bold text-dark">
              Nom de l&apos;établissement <span className="text-muted fw-normal">(pré-rempli)</span>
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light text-muted border-end-0">
                <Building2 size={16} />
              </span>
              <input
                type="text"
                id="societe"
                className="form-control border-start-0"
                placeholder="Cabinet Médical, Clinique, Commerce..."
                value={societe}
                onChange={(e) => setSociete(e.target.value)}
                disabled={fetchingListing}
              />
            </div>
          </div>

          <div className="col-md-6">
            <label htmlFor="prenom" className="form-label small fw-bold text-dark">
              Prénom
            </label>
            <input
              type="text"
              id="prenom"
              className="form-control"
              placeholder="Ex : Karim"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="nom" className="form-label small fw-bold text-dark">
              Nom <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="nom"
              className="form-control"
              placeholder="Ex : Benjelloun"
              required
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="telephone" className="form-label small fw-bold text-dark">
              Numéro de téléphone direct <span className="text-danger">*</span>
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light text-muted border-end-0">
                <Phone size={16} />
              </span>
              <input
                type="tel"
                id="telephone"
                className="form-control border-start-0"
                placeholder="+212 6 XX XX XX XX"
                required
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
              />
            </div>
            <div className="form-text" style={{ fontSize: '0.75rem' }}>
              Utilisé par notre équipe pour vérifier votre identité.
            </div>
          </div>

          <div className="col-md-6">
            <label htmlFor="email" className="form-label small fw-bold text-dark">
              Email professionnel <span className="text-danger">*</span>
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light text-muted border-end-0">
                <Mail size={16} />
              </span>
              <input
                type="email"
                id="email"
                className="form-control border-start-0"
                placeholder="contact@votre-domaine.ma"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="col-12">
            <label htmlFor="message" className="form-label small fw-bold text-dark">
              Message ou précisions <span className="text-muted fw-normal">(optionnel)</span>
            </label>
            <textarea
              id="message"
              rows={3}
              className="form-control"
              placeholder="Précisez votre rôle (dirigeant, médecin titulaire, gérant) ou vos horaires de contact préférés..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="col-12 mt-4">
            <button
              type="submit"
              id="claim-submit-btn"
              disabled={loading}
              className="btn w-100 fw-bold py-2 d-flex align-items-center justify-content-center gap-2"
              style={{
                backgroundColor: '#ffce00',
                color: '#000000',
                border: 'none',
                fontSize: '1rem',
              }}
            >
              <ShieldCheck size={18} />
              <span>Envoyer ma demande de revendication</span>
            </button>
          </div>
        </div>
      </form>
      */}
    </div>
  );
}

export default function ReclamerPage() {
  return (
    <div className="min-vh-100 py-5" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: '640px' }}>
        <Suspense
          fallback={
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          }
        >
          <ReclamerFormContent />
        </Suspense>
      </div>
    </div>
  );
}

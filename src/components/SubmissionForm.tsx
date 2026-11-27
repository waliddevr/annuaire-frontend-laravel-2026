'use client';
import { useState } from 'react';
import { postSubmission } from '@/lib/api';
import { HoneypotField } from '@/components/ui/HoneypotField';

export function SubmissionForm({ endpoint, title, ficheId }: { endpoint: '/demandes-devis' | '/claims' | '/contact'; title: string; ficheId?: number }) {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const res = await postSubmission(endpoint, {
      nom,
      email,
      telephone,
      entreprise: entreprise || undefined,
      message,
      fiche_id: ficheId,
      website_url: websiteUrl || undefined,
    });
    setStatus(res.ok ? 'success' : 'error');
    if (res.ok) { setNom(''); setEmail(''); setTelephone(''); setEntreprise(''); setMessage(''); setWebsiteUrl(''); }
  };

  return (
    <form onSubmit={onSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <HoneypotField value={websiteUrl} onChange={setWebsiteUrl} />
      <h2 className="text-xl font-bold text-[#222]">{title}</h2>
      {status === 'success' && <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">Votre demande a été envoyée avec succès.</div>}
      {status === 'error' && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium">Une erreur est survenue. Veuillez réessayer.</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input type="text" required placeholder="Nom complet *" value={nom} onChange={(e) => setNom(e.target.value)} className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm outline-none focus:border-[#ffce00]" />
        <input type="email" required placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm outline-none focus:border-[#ffce00]" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input type="tel" required placeholder="Téléphone *" value={telephone} onChange={(e) => setTelephone(e.target.value)} className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm outline-none focus:border-[#ffce00]" />
        <input type="text" placeholder="Entreprise / Sujet" value={entreprise} onChange={(e) => setEntreprise(e.target.value)} className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm outline-none focus:border-[#ffce00]" />
      </div>
      <textarea required rows={4} placeholder="Votre message *" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm outline-none focus:border-[#ffce00]" />
      <button type="submit" disabled={status === 'loading'} className="bg-[#ffce00] hover:bg-[#e6b800] text-[#222] font-bold px-6 py-3 rounded-lg transition cursor-pointer">
        {status === 'loading' ? 'Envoi en cours...' : 'Envoyer'}
      </button>
    </form>
  );
}

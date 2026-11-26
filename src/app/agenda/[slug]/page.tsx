import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getEvent } from '@/lib/api';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ev = await getEvent(slug);
  if (!ev) return { title: 'Événement introuvable' };
  return { title: ev.title, description: ev.description || undefined };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const ev = await getEvent(slug);
  if (!ev) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/agenda" className="text-sm text-teal-700 hover:underline">
        ← Retour à l&apos;agenda
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{ev.title}</h1>
      <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
        <span>Début : {new Date(ev.start_date).toLocaleDateString('fr-FR')}</span>
        {ev.end_date && <span>Fin : {new Date(ev.end_date).toLocaleDateString('fr-FR')}</span>}
        {ev.location && <span>Lieu : {ev.location}</span>}
      </div>
      {ev.image && <img src={ev.image} alt={ev.title} className="mt-6 w-full rounded-xl object-cover max-h-96" />}
      {ev.description && (
        <div className="mt-8 whitespace-pre-line text-slate-700 leading-relaxed">{ev.description}</div>
      )}
    </div>
  );
}

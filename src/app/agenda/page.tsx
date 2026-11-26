import Link from 'next/link';
import type { Metadata } from 'next';
import { getEvents } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Agenda & Événements — Quartier des Hôpitaux',
  description: 'Congrès médicaux, salons professionnels et événements au Quartier des Hôpitaux à Casablanca.',
};

export default async function AgendaPage() {
  const events = await getEvents();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Agenda &amp; Événements</h1>
      <p className="mt-2 text-slate-600">Conférences, congrès médicaux et rencontres professionnelles à Casablanca.</p>

      {events.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Aucun événement programmé pour le moment.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => (
            <Link
              key={ev.id}
              href={`/agenda/${ev.slug}`}
              className="group rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {ev.image && <img src={ev.image} alt={ev.title} className="h-44 w-full object-cover" />}
              <div className="p-5">
                <p className="text-xs font-semibold text-teal-700">
                  {new Date(ev.start_date).toLocaleDateString('fr-FR')}
                </p>
                <h2 className="mt-1 font-bold text-slate-900 group-hover:text-teal-700">{ev.title}</h2>
                {ev.location && <p className="mt-2 text-sm text-slate-600">{ev.location}</p>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

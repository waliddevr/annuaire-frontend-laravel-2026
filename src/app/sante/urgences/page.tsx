export default function UrgencesPage() {
  const urgences = [{ label: 'SAMU', num: '141 / 15' }, { label: 'Police Secours', num: '19' }, { label: 'Gendarmerie Royale', num: '177' }, { label: 'Protection Civile / Pompiers', num: '150' }, { label: 'CHU Ibn Rochd Casablanca', num: '+212 522 22 41 09' }];
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#222] mb-6">Numéros d&apos;Urgence — Casablanca</h1>
      <div className="space-y-3">{urgences.map((u) => <div key={u.label} className="bg-white rounded-xl border p-4 flex justify-between items-center"><span className="font-bold text-[#222]">{u.label}</span><span className="bg-[#ffce00] text-[#222] font-extrabold px-4 py-1.5 rounded-lg">{u.num}</span></div>)}</div>
    </div>
  );
}

// src/components/ui/MedicalDisclaimer.tsx
// Avertissement médical – affiché sur toutes les pages Santé

interface Props {
  compact?: boolean;
}

export function MedicalDisclaimer({ compact = false }: Props) {
  if (compact) {
    return (
      <div className="medical-disclaimer mb-3">
        <strong>⚠️</strong> Les informations médicales de ce site ne remplacent pas un avis médical.{' '}
        <strong>En cas d&apos;urgence : <a href="tel:15">15</a></strong>
      </div>
    );
  }

  return (
    <div className="medical-disclaimer" role="note">
      <strong>⚠️ Avertissement médical important :</strong>
      <ul className="mb-0 mt-1" style={{ paddingLeft: '1.2rem' }}>
        <li>
          Les informations présentes sur ce site ne constituent <strong>pas un avis médical</strong>{' '}
          et ne remplacent en aucun cas une consultation avec un professionnel de santé qualifié.
        </li>
        <li>
          Ce site <strong>ne vérifie pas</strong> les qualifications, diplômes ou informations{' '}
          communiqués par les professionnels référencés.
        </li>
        <li>
          En cas d&apos;urgence médicale, appelez immédiatement le{' '}
          <a href="tel:15"><strong>15</strong></a> (Protection civile) ou le{' '}
          <a href="tel:141"><strong>141</strong></a> (SAMU).
        </li>
      </ul>
    </div>
  );
}

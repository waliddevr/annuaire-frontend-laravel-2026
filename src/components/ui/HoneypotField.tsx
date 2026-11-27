'use client';

/**
 * Champ honeypot invisible destiné à bloquer les soumissions automatisées de bots.
 */
export function HoneypotField({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (val: string) => void;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '-9999px',
        opacity: 0,
        height: 0,
        overflow: 'hidden',
      }}
    >
      <label htmlFor="website_url">Ne pas remplir</label>
      <input
        type="text"
        id="website_url"
        name="website_url"
        tabIndex={-1}
        autoComplete="off"
        {...(onChange ? { value: value ?? '', onChange: (e) => onChange(e.target.value) } : {})}
      />
    </div>
  );
}

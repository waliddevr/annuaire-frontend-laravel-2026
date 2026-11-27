// src/config/urgences.ts
// Numéros d'urgence officiels du Maroc

export interface UrgenceNumber {
  label: string;
  number: string;
  href: string;
}

export const URGENCE_NUMBERS: UrgenceNumber[] = [
  { label: 'Protection civile', number: '15', href: 'tel:15' },
  { label: 'Police secours', number: '19', href: 'tel:19' },
  { label: 'Gendarmerie royale', number: '177', href: 'tel:177' },
  { label: 'SAMU', number: '141', href: 'tel:141' },
];

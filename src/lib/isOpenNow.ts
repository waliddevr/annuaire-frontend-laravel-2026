// src/lib/isOpenNow.ts
// Calcule si un établissement est ouvert en ce moment (Fuseau Africa/Casablanca)

import type { Horaires, JourSemaine } from '@/types';

const JOURS: JourSemaine[] = [
  'dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'
];

/**
 * Retourne la date et l'heure courante dans le fuseau Africa/Casablanca
 */
export function getCasablancaNow(): { now: Date; dayName: JourSemaine; minutesNow: number } {
  const casaStr = new Date().toLocaleString('en-US', { timeZone: 'Africa/Casablanca' });
  const casaDate = new Date(casaStr);
  const dayIndex = casaDate.getDay(); // 0 = dimanche, 1 = lundi...
  const dayName = JOURS[dayIndex];
  const minutesNow = casaDate.getHours() * 60 + casaDate.getMinutes();
  return { now: casaDate, dayName, minutesNow };
}

/**
 * Parse une heure au format "9h30", "9h", "09:30", "18:00" → minutes depuis minuit
 */
function parseHeure(str: string): number {
  if (!str) return -1;
  const clean = str.trim().toLowerCase();
  // Format "9h30" ou "9h"
  const matchH = clean.match(/^(\d{1,2})h(\d{2})?$/);
  if (matchH) {
    return parseInt(matchH[1], 10) * 60 + (matchH[2] ? parseInt(matchH[2], 10) : 0);
  }
  // Format "09:30" ou "9:30"
  const matchColon = clean.match(/^(\d{1,2}):(\d{2})$/);
  if (matchColon) {
    return parseInt(matchColon[1], 10) * 60 + parseInt(matchColon[2], 10);
  }
  return -1;
}

function formatMinutesToH(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (m === 0) return `${h}h00`;
  return `${h}h${m < 10 ? '0' + m : m}`;
}

export interface OpenStatusResult {
  isOpen: boolean;
  statusText: string; // Ex: "Ouvert · ferme à 12h30", "Fermé · ouvre à 09h00"
  badgeClass: 'open' | 'closed';
}

/**
 * Calcule l'état précis d'ouverture pour l'affichage Telecontact
 * @param horairesJson JSON string des horaires ou objet
 * @returns OpenStatusResult ou null si pas d'horaires
 */
export function getOpenStatus(horairesJson: string | Horaires | null | undefined): OpenStatusResult | null {
  if (!horairesJson) return null;

  let horaires: Horaires;
  try {
    horaires = typeof horairesJson === 'string' ? JSON.parse(horairesJson) : horairesJson;
  } catch {
    return null;
  }

  if (!horaires || typeof horaires !== 'object' || Object.keys(horaires).length === 0) {
    return null;
  }

  const { dayName, minutesNow } = getCasablancaNow();
  const creneau = horaires[dayName];
  if (!creneau || typeof creneau !== 'string') return null;

  const creneauClean = creneau.trim().toLowerCase();
  if (!creneauClean) return null;

  if (creneauClean === '24h/24' || creneauClean === '24h' || creneauClean === 'ouvert 24h/24') {
    return {
      isOpen: true,
      statusText: 'Ouvert 24h/24',
      badgeClass: 'open',
    };
  }

  if (creneauClean === 'fermé' || creneauClean === 'ferme' || creneauClean === 'closed') {
    return {
      isOpen: false,
      statusText: 'Fermé aujourd’hui',
      badgeClass: 'closed',
    };
  }

  // Découper les créneaux (ex: "09:00 - 12:30 / 14:30 - 18:00")
  const slots = creneau.split(/\s*[\/|]\s*/);
  const parsedSlots: { start: number; end: number }[] = [];

  for (const s of slots) {
    const parts = s.split(/\s*[-–]\s*/);
    if (parts.length === 2) {
      const start = parseHeure(parts[0]);
      const end = parseHeure(parts[1]);
      if (start !== -1 && end !== -1 && end > start) {
        parsedSlots.push({ start, end });
      }
    }
  }

  if (parsedSlots.length === 0) {
    return null;
  }

  // Vérifier si nous sommes dans un créneau ouvert
  for (const slot of parsedSlots) {
    if (minutesNow >= slot.start && minutesNow < slot.end) {
      return {
        isOpen: true,
        statusText: `Ouvert · ferme à ${formatMinutesToH(slot.end)}`,
        badgeClass: 'open',
      };
    }
  }

  // Si fermé actuellement, chercher le prochain créneau aujourd'hui
  for (const slot of parsedSlots) {
    if (minutesNow < slot.start) {
      return {
        isOpen: false,
        statusText: `Fermé · ouvre à ${formatMinutesToH(slot.start)}`,
        badgeClass: 'closed',
      };
    }
  }

  // Sinon, fermé pour le reste de la journée
  return {
    isOpen: false,
    statusText: 'Fermé · réouvre demain',
    badgeClass: 'closed',
  };
}

/**
 * Détermine si un établissement est ouvert maintenant (booléen).
 */
export function isOpenNow(horairesJson: string | Horaires | null | undefined): boolean | null {
  const status = getOpenStatus(horairesJson);
  if (!status) return null;
  return status.isOpen;
}

/**
 * Retourne le libellé des horaires du jour courant
 */
export function getHorairesAujourdhui(horairesJson: string | Horaires | null | undefined): string | null {
  if (!horairesJson) return null;
  let horaires: Horaires;
  try {
    horaires = typeof horairesJson === 'string' ? JSON.parse(horairesJson) : horairesJson;
  } catch {
    return null;
  }
  const { dayName } = getCasablancaNow();
  return horaires[dayName] ?? null;
}

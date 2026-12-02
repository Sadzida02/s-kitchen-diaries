import type { Locale } from "./i18n";

// Dates written the same way everywhere. The month names are listed here on purpose: many browsers have no
// Bosnian month names and would print a code instead ("2026 M11 19").
const MONTHS: Record<Locale, readonly string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  bs: ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"],
};

// "19 Nov" / "19. nov"
export function formatDayMonth(iso: string, lang: Locale): string {
  const date = new Date(iso);
  // a plain date like "2026-11-19" is read as that day everywhere; a full time shows the visitor's own day
  const plain = iso.length === 10;
  const day = plain ? date.getUTCDate() : date.getDate();
  const month = MONTHS[lang][plain ? date.getUTCMonth() : date.getMonth()];
  return lang === "bs" ? `${day}. ${month}` : `${day} ${month}`;
}

// "19 Nov 2026" / "19. nov 2026."
export function formatDate(iso: string, lang: Locale): string {
  const date = new Date(iso);
  const year = iso.length === 10 ? date.getUTCFullYear() : date.getFullYear();
  return lang === "bs" ? `${formatDayMonth(iso, lang)} ${year}.` : `${formatDayMonth(iso, lang)} ${year}`;
}

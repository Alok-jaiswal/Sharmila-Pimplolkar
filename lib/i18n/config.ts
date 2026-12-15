export const locales = ["mr", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "mr";

export const localeNames: Record<Locale, { native: string; label: string }> = {
  mr: { native: "मराठी", label: "Marathi" },
  en: { native: "English", label: "English" },
};

export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Strip the locale prefix from a pathname, e.g. /en/about -> /about */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (parts[1] && (locales as readonly string[]).includes(parts[1])) {
    return "/" + parts.slice(2).join("/");
  }
  return pathname;
}

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

const MARATHI_MONTHS = [
  "जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून",
  "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर",
];

const ENGLISH_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDevanagari(value: string | number): string {
  return String(value).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
}

/** Format an ISO date (YYYY-MM-DD) for the given locale. */
export function formatDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  if (locale === "mr") {
    return `${toDevanagari(d)} ${MARATHI_MONTHS[m - 1]} ${toDevanagari(y)}`;
  }
  return `${d} ${ENGLISH_MONTHS[m - 1]} ${y}`;
}

/** Short variant, e.g. "१४ फेब्रुवारी" / "14 Feb" */
export function formatDateShort(iso: string, locale: Locale): string {
  const [, m, d] = iso.split("-").map(Number);
  if (locale === "mr") return `${toDevanagari(d)} ${MARATHI_MONTHS[(m ?? 1) - 1]}`;
  return `${d} ${ENGLISH_MONTHS[(m ?? 1) - 1].slice(0, 3)}`;
}

/** ISO date for machine-readable markup */
export function isoDate(iso: string): string {
  return iso;
}

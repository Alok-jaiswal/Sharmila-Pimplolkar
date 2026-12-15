"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { stripLocale } from "@/lib/i18n/config";

interface Props {
  lang: string; // accessible label for "Language"
  compact?: boolean;
}

/** Instant switch between मराठी and English on the same page. The choice is remembered by middleware via cookie. */
export default function LanguageSwitcher({ lang, compact }: Props) {
  const pathname = usePathname();
  const rest = stripLocale(pathname);
  const current = pathname.split("/")[1];
  const target: Locale = current === "en" ? "mr" : "en";
  const href = `/${target}${rest === "/" ? "" : rest}`;

  return (
    <Link
      href={href}
      onClick={() => { document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`; }}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition ${compact ? "h-11 w-11 border border-ink-200 text-navy-900 hover:border-saffron-400 hover:bg-saffron-50" : "text-white/85 hover:text-white"}`}
      lang={target}
      aria-label={lang}
      title={target === "en" ? "English" : "मराठी"}
    >
      <Languages className={compact ? "h-4 w-4" : "h-3.5 w-3.5"} aria-hidden />
      {!compact && <span className="hidden sm:inline">{target === "en" ? "English" : "मराठी"}</span>}
    </Link>
  );
}

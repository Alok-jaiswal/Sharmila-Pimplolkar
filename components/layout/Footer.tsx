import Link from "next/link";
import { MapPin, Phone, Globe, ShieldAlert, ExternalLink, HeartHandshake, AlertTriangle } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { navItems, tmcContact } from "@/lib/data/profile";
import { BrandMark } from "@/components/ui/BrandMark";

interface Props {
  lang: Locale;
  dict: Dictionary;
}

export default function Footer({ lang, dict }: Props) {
  const href = (p: string) => `/${lang}${p ? `/${p}` : ""}`;
  const year = new Date().getFullYear();
  const yearLabel = lang === "mr" ? String(year).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]) : String(year);

  return (
    <footer className="relative mt-24 bg-navy-950 text-white/80">
      {/* Gold hairline */}
      <div className="h-1 w-full bg-gradient-to-r from-saffron-500 via-gold-400 to-saffron-500" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="h-12 w-12" />
              <div>
                <p className="font-display text-xl font-semibold text-white">{dict.home.heroTitle}</p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.16em] text-gold-300">{dict.common.mayor}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{dict.footer.intro}</p>
            <p className="mt-4 border-l-2 border-saffron-500 pl-3 font-display text-[15px] italic text-gold-300">{dict.meta.taglineSecondary}</p>
          </div>

          {/* Quick links */}
          <nav aria-label={dict.footer.quickLinks}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{dict.footer.quickLinks}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={href(item.href)} className="inline-flex min-h-6 items-center gap-2 py-0.5 text-white/75 transition hover:text-saffron-400">
                    <span className="h-1 w-1 rounded-full bg-gold-500" aria-hidden />
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Citizen links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{dict.footer.citizenLinks}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={tmcContact.website} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-2.5 text-white/75 transition hover:text-saffron-400">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                  <span>
                    {dict.contact.tmcSite}
                    <ExternalLink className="ml-1 inline h-3 w-3 opacity-60 group-hover:opacity-100" aria-hidden />
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <span>
                  {dict.citizen.disaster}: <span dir="ltr">{tmcContact.disasterCell}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <Link href={href("citizen-connect")} className="inline-flex min-h-6 items-center py-0.5 transition hover:text-saffron-400">
                  {dict.nav.citizen}
                </Link>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <Link href={href("development-works")} className="inline-flex min-h-6 items-center py-0.5 transition hover:text-saffron-400">
                  {dict.nav.works}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{dict.footer.contact}</h3>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <span>
                  <span className="block text-white">{dict.contact.officeName}</span>
                  <span className="block text-white/70">{dict.contact.officeAddress}</span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <span>
                  {dict.citizen.helpline}: <span dir="ltr">{tmcContact.helpline}</span>
                </span>
              </p>
              <p className="text-xs leading-relaxed text-white/55">{dict.contact.verifiedNote}</p>
            </address>
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{dict.contact.socialTitle}</h4>
              <a
                href={tmcContact.officialX}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-saffron-400 hover:text-saffron-400"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
                </svg>
                {dict.contact.tmcX}
              </a>
            </div>
          </div>
        </div>

        {/* Independence statement */}
        <div className="mt-14 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-start">
          <AlertTriangle className="h-5 w-5 shrink-0 text-gold-400" aria-hidden />
          <p className="text-sm leading-relaxed text-white/70">
            <span className="font-semibold text-white">{dict.disclaimer.title}: </span>
            {dict.footer.independence}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {yearLabel} {dict.home.heroTitle}. {dict.footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={href("privacy")} className="inline-flex min-h-6 items-center py-0.5 transition hover:text-white">
              {dict.footer.privacy}
            </Link>
            <Link href={href("disclaimer")} className="inline-flex min-h-6 items-center py-0.5 transition hover:text-white">
              {dict.footer.disclaimer}
            </Link>
            <a href="/sitemap.xml" className="inline-flex min-h-6 items-center py-0.5 transition hover:text-white">
              {dict.footer.sitemap}
            </a>
          </div>
        </div>
        <p className="mt-4 text-[11px] text-white/40">{dict.footer.credits}</p>
      </div>
    </footer>
  );
}

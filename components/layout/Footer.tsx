import Link from "next/link";
import { MapPin, Phone, Globe, ShieldAlert, ExternalLink, HeartHandshake } from "lucide-react";
import SocialIcons from "@/components/layout/SocialIcons";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { navItems, tmcContact } from "@/lib/data/profile";
import Image from "next/image";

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
              <Image src="/images/logo.png" alt="शिवसेना" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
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
            </address>
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{dict.footer.follow}</h4>
              <SocialIcons lang={lang} />
            </div>
          </div>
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
      </div>
    </footer>
  );
}

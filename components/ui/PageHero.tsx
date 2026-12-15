import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Container } from "./Container";

interface Crumb {
  label: string;
  path: string; // locale-stripped
}

interface Props {
  lang: Locale;
  dict: Dictionary;
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  image?: { src: string; alt: string; credit?: string };
}

/** Page header band: breadcrumb, title and lead, optionally over a soft city image. */
export default function PageHero({ lang, dict, title, lead, crumbs = [], image }: Props) {
  const items = [{ label: dict.common.home, path: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/50" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent" aria-hidden />
        </>
      )}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-saffron-500/15 blur-3xl" aria-hidden />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-5 text-[12.5px] text-white/60">
          <ol className="flex flex-wrap items-center gap-1.5">
            {items.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 opacity-50" aria-hidden />}
                {i === 0 ? (
                  <Link href={`/${lang}`} className="inline-flex items-center gap-1 transition hover:text-white">
                    <Home className="h-3.5 w-3.5" aria-hidden />
                    {c.label}
                  </Link>
                ) : i === items.length - 1 ? (
                  <span className="text-white/85" aria-current="page">
                    {c.label}
                  </span>
                ) : (
                  <Link href={`/${lang}${c.path}`} className="transition hover:text-white">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="font-display max-w-4xl text-[32px] font-semibold leading-[1.15] sm:text-[40px] lg:text-[48px]">{title}</h1>
        {lead && <p className="mt-5 max-w-3xl text-[15.5px] leading-relaxed text-white/75 sm:text-[17px]">{lead}</p>}
        {image?.credit && <p className="mt-6 text-[11px] text-white/40">{dict.common.photoCredit}: {image.credit}</p>}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(lang, items.map((c) => ({ name: c.label, path: c.path })))) }} />
      </Container>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ExternalLink, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatDate } from "@/lib/i18n/config";
import { newsPublications } from "@/lib/data/news";
import type { NewsItem } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface Props {
  lang: Locale;
  dict: Dictionary;
  items: NewsItem[];
}

export default function NewsGrid({ lang, dict, items }: Props) {
  const [pub, setPub] = useState<string>("all");
  const reduce = useReducedMotion();
  const sorted = useMemo(() => [...items].sort((a, b) => (a.date < b.date ? 1 : -1)), []);
  const list = pub === "all" ? sorted : sorted.filter((n) => n.publication === pub);
  const [featured, ...rest] = list;

  return (
    <div>
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-400">{dict.news.filters}</p>
        <div className="chip-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {["all", ...newsPublications].map((p) => {
            const active = pub === p;
            return (
              <button key={p} type="button" onClick={() => setPub(p)} aria-pressed={active} className={cn("shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-semibold ring-1 transition", active ? "bg-navy-900 text-white ring-navy-900" : "bg-white text-ink-600 ring-ink-200 hover:ring-navy-900/40")}>
                {p === "all" ? dict.common.all : p}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        {featured && (
          <motion.article key={featured.id} layout={!reduce} initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} className="mb-8">
            <a href={featured.url} target="_blank" rel="noopener noreferrer" className="group grid overflow-hidden rounded-3xl bg-navy-900 text-white ring-1 ring-navy-900 lg:grid-cols-2">
              {featured.image ? (
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
                  <Image src={featured.image} alt={featured.imageAlt?.[lang] ?? ""} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
              ) : (
                <div className="flex min-h-[240px] items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 p-8">
                  <p className="font-display text-center text-3xl text-gold-300">{featured.publication}</p>
                </div>
              )}
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                  <span className="rounded-full bg-white/10 px-2.5 py-1 font-semibold text-gold-300 ring-1 ring-white/15">{featured.publication}</span>
                  <span className="inline-flex items-center gap-1 text-white/60">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                    <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/70 ring-1 ring-white/15">{featured.publicationLanguage === "mr" ? dict.news.languageMr : dict.news.languageEn}</span>
                </div>
                <h2 className="font-display mt-4 text-[22px] font-semibold leading-snug sm:text-[26px]">{featured.title[lang]}</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/75">{featured.summary[lang]}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">
                  {dict.news.readOriginal}
                  <ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </div>
            </a>
          </motion.article>
        )}

        <motion.div layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((n) => (
            <motion.article key={n.id} layout={!reduce} initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} className="h-full">
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(11,31,63,0.4)]">
                {n.image ? (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={n.image} alt={n.imageAlt?.[lang] ?? ""} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 p-6">
                    <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-saffron-500/20 blur-2xl" aria-hidden />
                    <p className="font-display text-center text-2xl text-gold-300">{n.publication}</p>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-400">
                    <span className="font-semibold text-saffron-600">{n.publication}</span>
                    <span className="h-1 w-1 rounded-full bg-ink-300" aria-hidden />
                    <time dateTime={n.date}>{formatDate(n.date, lang)}</time>
                  </div>
                  <h3 className="font-display mt-2.5 text-[16.5px] font-semibold leading-snug text-navy-900">{n.title[lang]}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-ink-500">{n.summary[lang]}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-navy-900 group-hover:text-saffron-600">
                    {dict.common.readMore}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>

      {list.length === 0 && <p className="rounded-2xl bg-ink-50 p-8 text-center text-sm text-ink-500">{dict.news.noResults}</p>}

      <p className="mt-8 text-[12px] leading-relaxed text-ink-400">{dict.news.disclaimer}</p>
      <p className="mt-2 text-[12px] text-ink-400">
        <Link href={`/${lang}/gallery`} className="text-navy-900 underline decoration-gold-400 underline-offset-4 hover:text-saffron-600">
          {dict.nav.gallery}
        </Link>
      </p>
    </div>
  );
}

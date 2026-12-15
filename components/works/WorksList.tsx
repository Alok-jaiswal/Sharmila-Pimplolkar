"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MapPin, ExternalLink, UserCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Work, WorkStatus } from "@/lib/data/types";
import { formatDate } from "@/lib/i18n/config";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

interface Props {
  lang: Locale;
  dict: Dictionary;
  works: Work[];
}

const order: WorkStatus[] = ["ongoing", "completed", "approved", "announced"];

export default function WorksList({ lang, dict, works }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const initial = params.get("status");
  const [filter, setFilter] = useState<WorkStatus | "all">(order.includes(initial as WorkStatus) ? (initial as WorkStatus) : "all");

  const list = useMemo(() => works.filter((w) => filter === "all" || w.status === filter), [filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: works.length };
    for (const w of works) c[w.status] = (c[w.status] ?? 0) + 1;
    return c;
  }, []);

  const select = (next: WorkStatus | "all") => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("status");
    else url.searchParams.set("status", next);
    router.replace(`${pathname}${url.search}`, { scroll: false });
  };

  const chips: { key: WorkStatus | "all"; label: string }[] = [
    { key: "all", label: dict.common.all },
    ...order.map((s) => ({ key: s, label: dict.status[s] })),
  ];

  return (
    <div>
      {/* Legend / filter */}
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-400">{dict.works.legendTitle}</p>
        <div className="chip-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {chips.map((c) => {
            const active = filter === c.key;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => select(c.key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold ring-1 transition",
                  active ? "bg-navy-900 text-white ring-navy-900" : "bg-white text-ink-600 ring-ink-200 hover:ring-navy-900/40 hover:text-navy-900",
                )}
              >
                {c.label}
                <span className={cn("rounded-full px-1.5 text-[11px]", active ? "bg-white/15" : "bg-ink-100")}>{counts[c.key] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout={!reduce} className="space-y-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((w: Work) => (
            <motion.article
              key={w.id}
              id={w.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-28 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 shadow-[0_24px_60px_-36px_rgba(11,31,63,0.35)]"
            >
              <div className="grid lg:grid-cols-12">
                <div className="relative lg:col-span-5">
                  <Photo src={w.image} alt={w.imageAlt[lang]} credit={w.imageCredit[lang]} ratio="aspect-[16/10] lg:aspect-auto lg:h-full" rounded="rounded-none" sizes="(max-width: 1024px) 100vw, 40vw" />
                  <div className="absolute left-4 top-4"><StatusBadge status={w.status} lang={lang} className="bg-white/90 shadow-sm" /></div>
                </div>
                <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-ink-500">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-saffron-600" aria-hidden />
                      <time dateTime={w.date}>{w.dateLabel ? w.dateLabel[lang] : formatDate(w.date, lang)}</time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-saffron-600" aria-hidden />
                      {w.location[lang]}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-[22px] font-semibold leading-snug text-navy-900 sm:text-[26px]">{w.title[lang]}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{w.summary[lang]}</p>

                  <div className="mt-5 flex gap-3 rounded-2xl bg-navy-50 p-4 ring-1 ring-navy-900/10">
                    <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" aria-hidden />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-800/70">{dict.works.role}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-navy-900">{w.role[lang]}</p>
                    </div>
                  </div>

                  <h3 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-400">{dict.works.keyPoints}</h3>
                  <ul className="mt-3 grid gap-2.5">
                    {w.keyPoints.map((p) => (
                      <li key={p.en} className="flex items-start gap-3 text-[14px] leading-relaxed text-ink-600">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" aria-hidden />
                        {p[lang]}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-ink-100 pt-5">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-400">{dict.works.sourceLabel}</span>
                    {w.sources.map((s) => (
                      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-navy-900 ring-1 ring-ink-200 transition hover:ring-saffron-400 hover:text-saffron-700">
                        {s.label}
                        <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

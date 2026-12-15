"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, CalendarDays, MapPin, ExternalLink, Camera } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { GalleryPhoto } from "@/lib/data/types";
import { formatDate } from "@/lib/i18n/config";
import { galleryCategories } from "@/lib/data/gallery";
import { cn } from "@/lib/utils";

interface Props {
  lang: Locale;
  dict: Dictionary;
  photos: GalleryPhoto[];
}

export default function GalleryGrid({ lang, dict, photos }: Props) {
  const [category, setCategory] = useState<(typeof galleryCategories)[number] | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const list = category === "all" ? photos : photos.filter((p) => p.categories.includes(category));
  const open = openIndex !== null ? list[openIndex] : null;
  const dialogRef = useRef<HTMLDivElement>(null);

  // Keyboard support works regardless of where focus sits; focus moves into the dialog on open.
  useEffect(() => {
    if (!open) return;
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, list.length]);

  const close = () => setOpenIndex(null);
  const step = (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + list.length) % list.length));

  return (
    <div>
      {/* Filters */}
      <div className="chip-scroll -mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <FilterChip active={category === "all"} onClick={() => { setCategory("all"); setOpenIndex(null); }} label={`${dict.gallery.all} (${photos.length})`} />
        {galleryCategories.map((c) => {
          const count = photos.filter((p) => p.categories.includes(c)).length;
          if (!count) return null;
          return <FilterChip key={c} active={category === c} onClick={() => { setCategory(c); setOpenIndex(null); }} label={`${dict.gallery.categories[c]} (${count})`} />;
        })}
      </div>

      {/* Masonry */}
      <motion.div layout={!reduce} className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        <AnimatePresence initial={false}>
          {list.map((p, i) => (
            <motion.button
              key={p.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left ring-1 ring-ink-100"
              aria-label={`${p.title[lang]} — ${dict.gallery.openLightbox}`}
            >
              <div className="relative w-full" style={{ aspectRatio: p.ratio }}>
                <Image src={p.src} alt={p.caption[lang]} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.05]" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 transition group-hover:opacity-100" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="font-display text-[15px] font-semibold leading-snug">{p.title[lang]}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-white/70">
                  {p.date && (
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3 w-3" aria-hidden />
                      <time dateTime={p.date}>{formatDate(p.date, lang)}</time>
                    </span>
                  )}
                  {p.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" aria-hidden />
                      {p.location[lang]}
                    </span>
                  )}
                </p>
              </div>
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Camera className="h-4 w-4" aria-hidden />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mt-8 text-[12px] leading-relaxed text-ink-400">{dict.gallery.copyrightNote}</p>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] outline-none flex items-center justify-center bg-navy-950/95 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={open.title[lang]}
            tabIndex={-1}
          >
            <button type="button" className="absolute inset-0 -z-10 cursor-default" onClick={close} aria-label={dict.gallery.lightboxClose} />
            <div className="relative flex max-h-full w-full max-w-6xl flex-col gap-3 overflow-hidden rounded-2xl bg-navy-900 text-white shadow-2xl lg:flex-row">
              <div className="relative flex min-h-[50vh] flex-1 items-center justify-center bg-navy-950 lg:min-h-[70vh]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={open.id}
                    src={open.src}
                    alt={open.caption[lang]}
                    initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="max-h-[50vh] w-auto max-w-full object-contain lg:max-h-[70vh]"
                  />
                </AnimatePresence>
                <button type="button" onClick={() => step(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 backdrop-blur-sm transition hover:bg-white/20" aria-label={dict.gallery.lightboxPrev}>
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => step(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 backdrop-blur-sm transition hover:bg-white/20" aria-label={dict.gallery.lightboxNext}>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="w-full shrink-0 p-5 sm:p-6 lg:w-[360px]">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                    {(openIndex ?? 0) + 1} / {list.length}
                  </p>
                  <button type="button" onClick={close} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label={dict.gallery.lightboxClose}>
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="font-display mt-3 text-[20px] font-semibold leading-snug">{open.title[lang]}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/75">{open.caption[lang]}</p>
                <dl className="mt-5 space-y-2 text-[13px]">
                  {open.date && (
                    <div className="flex gap-3">
                      <dt className="w-20 shrink-0 text-white/50">{dict.common.date}</dt>
                      <dd><time dateTime={open.date}>{formatDate(open.date, lang)}</time></dd>
                    </div>
                  )}
                  {open.location && (
                    <div className="flex gap-3">
                      <dt className="w-20 shrink-0 text-white/50">{dict.common.location}</dt>
                      <dd>{open.location[lang]}</dd>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 text-white/50">{dict.common.photoCredit}</dt>
                    <dd>{open.credit[lang]}</dd>
                  </div>
                </dl>
                {open.source && (
                  <a href={open.source.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[12.5px] font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20">
                    {dict.common.source}: {open.source.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cn("shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-semibold ring-1 transition", active ? "bg-navy-900 text-white ring-navy-900" : "bg-white text-ink-600 ring-ink-200 hover:ring-navy-900/40")}>
      {label}
    </button>
  );
}

export type { GalleryPhoto };

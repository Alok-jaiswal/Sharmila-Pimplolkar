"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Building2, Award, MapPinned, ChevronDown } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ButtonLink } from "@/components/ui/Button";
import { profile } from "@/lib/data/profile";

interface Props {
  lang: Locale;
  dict: Dictionary;
}

export default function Hero({ lang, dict }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const ease = [0.16, 1, 0.3, 1] as const;
  const up = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <section ref={ref} className="relative isolate min-h-[calc(100svh-72px)] overflow-hidden bg-navy-950 text-white">
      {/* Thane city backdrop */}
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0 -z-10">
        <Image src="/images/photos/upvan-sunrise.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[60%_30%]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" aria-hidden />
      <div className="absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-saffron-500/15 blur-3xl" aria-hidden />

      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-16">
        {/* Copy */}
        <motion.div style={reduce ? undefined : { opacity: fade }} className="lg:col-span-6 xl:col-span-6">
          <motion.div {...up(0.05)} className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-3.5 py-1.5 text-[12px] font-medium text-gold-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-saffron-500" aria-hidden />
            {dict.home.heroBadge}
          </motion.div>

          <motion.h1 {...up(0.15)} className="font-display mt-5 text-[40px] font-semibold leading-[1.08] sm:text-[52px] lg:text-[58px] xl:text-[64px]">
            {dict.home.heroTitle}
          </motion.h1>
          <motion.p {...up(0.25)} className="mt-3 flex items-center gap-2 text-[15px] font-medium text-gold-300 sm:text-[17px]">
            <span className="h-px w-8 bg-gold-400" aria-hidden />
            {dict.home.heroRole}
          </motion.p>
          <motion.p {...up(0.35)} className="font-display mt-6 max-w-xl text-[19px] italic leading-snug text-white/85 sm:text-[22px]">
            “{dict.meta.heroQuote}”
          </motion.p>

          <motion.div {...up(0.45)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={`/${lang}/about`} variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />}>
              {dict.home.heroCtaJourney}
            </ButtonLink>
            <ButtonLink href={`/${lang}/development-works`} variant="white" size="lg">
              {dict.home.heroCtaWorks}
            </ButtonLink>
          </motion.div>

          <motion.ul {...up(0.55)} className="mt-10 grid gap-3 text-[13px] text-white/75 sm:grid-cols-3">
            <li className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gold-300 ring-1 ring-white/15">
                <Building2 className="h-4 w-4" aria-hidden />
              </span>
              {dict.home.heroStat1}
            </li>
            <li className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gold-300 ring-1 ring-white/15">
                <Award className="h-4 w-4" aria-hidden />
              </span>
              {dict.home.heroStat2}
            </li>
            <li className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gold-300 ring-1 ring-white/15">
                <MapPinned className="h-4 w-4" aria-hidden />
              </span>
              {dict.home.heroStat3}
            </li>
          </motion.ul>
        </motion.div>

        {/* Portrait */}
        <motion.div style={reduce ? undefined : { y: photoY }} className="relative lg:col-span-6">
          <motion.div initial={reduce ? false : { opacity: 0, scale: 0.96, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2, ease }} className="relative mx-auto max-w-[640px]">
            {/* Gold frame */}
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-400/60 via-saffron-500/30 to-transparent opacity-70 blur-sm" aria-hidden />
            <div className="absolute -inset-2 rounded-[1.9rem] border border-gold-400/40" aria-hidden />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
              <Image
                src={profile.heroImage}
                alt={profile.heroImageAlt[lang]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[50%_55%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
                <p className="max-w-[70%] text-[11.5px] leading-snug text-white/70">{dict.common.photoCredit}: {profile.heroImageCredit[lang]}</p>
                <Link href={`/${lang}/gallery`} className="rounded-full bg-white/15 px-3 py-1.5 text-[11.5px] font-semibold text-white backdrop-blur-sm ring-1 ring-white/30 transition hover:bg-white/25">
                  {dict.nav.gallery}
                </Link>
              </div>
            </div>

            {/* Floating chips */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-3 top-6 rounded-2xl bg-white px-4 py-3 text-navy-900 shadow-xl shadow-navy-950/30 sm:-left-8"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-saffron-600">{dict.nav.office}</p>
              <p className="font-display text-[15px] font-semibold">{dict.home.heroStat1}</p>
            </motion.div>
            <motion.div
              animate={reduce ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-3 bottom-16 rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-xl shadow-navy-950/40 ring-1 ring-gold-400/40 sm:-right-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">{dict.nav.office}</p>
              <p className="font-display text-[15px] font-semibold">{dict.home.heroStat2}</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a href="#intro" style={reduce ? undefined : { opacity: fade }} className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] text-white/50 transition hover:text-white lg:flex" aria-label={dict.common.next}>
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden />
      </motion.a>
    </section>
  );
}

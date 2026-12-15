import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatDate } from "@/lib/i18n/config";
import { works } from "@/lib/data/works";
import { Container } from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";

const featuredIds = ["deep-clean-drive", "rabies-free-thane", "emergency-utility-vehicles", "monsoon-preparedness"];

export default function LatestActivities({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = featuredIds.map((id) => works.find((w) => w.id === id)).filter(Boolean);
  const [first, ...rest] = items;

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={dict.home.activitiesEyebrow} title={dict.home.activitiesTitle} lead={dict.home.activitiesLead} />
          <Link href={`/${lang}/development-works`} className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 transition hover:text-saffron-600">
            {dict.common.viewAll}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {first && (
            <Reveal className="lg:row-span-2">
              <Link href={`/${lang}/development-works#${first.slug}`} className="group relative flex h-full min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl">
                <Image src={first.image} alt={first.imageAlt[lang]} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent" aria-hidden />
                <div className="relative p-6 text-white sm:p-8">
                  <StatusBadge status={first.status} lang={lang} className="bg-white/15 text-white ring-white/30 [&>span]:bg-saffron-400" />
                  <h3 className="font-display mt-4 text-[22px] font-semibold leading-snug sm:text-[26px]">{first.title[lang]}</h3>
                  <p className="mt-2 line-clamp-2 max-w-xl text-[14px] text-white/75">{first.summary[lang]}</p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/70">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                      <time dateTime={first.date}>{first.dateLabel ? first.dateLabel[lang] : formatDate(first.date, lang)}</time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {first.location[lang]}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] text-white/45">{dict.common.photoCredit}: {first.imageCredit[lang]}</p>
                </div>
              </Link>
            </Reveal>
          )}

          <Stagger className="grid gap-6">
            {rest.map((w) =>
              w ? (
                <StaggerItem key={w.id}>
                  <Link href={`/${lang}/development-works#${w.slug}`} className="group grid gap-5 overflow-hidden rounded-3xl bg-cream-50 ring-1 ring-ink-100 transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(11,31,63,0.4)] sm:grid-cols-[1.1fr_1fr]">
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[220px]">
                      <Image src={w.image} alt={w.imageAlt[lang]} fill sizes="(max-width: 640px) 100vw, 30vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute left-3 top-3"><StatusBadge status={w.status} lang={lang} className="bg-white/90" /></span>
                    </div>
                    <div className="flex flex-col justify-center p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-saffron-600">
                        <time dateTime={w.date}>{w.dateLabel ? w.dateLabel[lang] : formatDate(w.date, lang)}</time>
                      </p>
                      <h3 className="font-display mt-2 text-[18px] font-semibold leading-snug text-navy-900">{w.title[lang]}</h3>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-ink-500">{w.summary[lang]}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-navy-900 group-hover:text-saffron-600">
                        {dict.common.learnMore}
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ) : null,
            )}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

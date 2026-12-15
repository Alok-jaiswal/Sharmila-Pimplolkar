import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, Clock, MapPin, Landmark, CalendarClock, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { locales, formatDate, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";
export const revalidate = 0;
import type { EventItem } from "@/lib/data/types";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionCta from "@/components/ui/SectionCta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/events", title: dict.events.title, description: dict.events.lead, image: "/images/photos/samvidhan.jpg" });
}

export default async function EventsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const { events } = await getContent();
  const upcomingEvents = events.filter((e) => e.status === "upcoming");
  const pastEvents = events.filter((e) => e.status === "past").sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHero lang={locale} dict={dict} title={dict.events.title} lead={dict.events.lead} crumbs={[{ label: dict.nav.events, path: "/events" }]} image={{ src: "/images/photos/samvidhan.jpg", alt: "", credit: "Free Press Journal" }} />

      <section className="py-14 sm:py-16">
        <Container>
          {/* Upcoming */}
          <Reveal className="mb-12">
            <h2 className="font-display flex items-center gap-3 text-[22px] font-semibold text-navy-900">
              <CalendarClock className="h-6 w-6 text-saffron-600" aria-hidden />
              {dict.events.upcoming}
            </h2>
            {upcomingEvents.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-ink-200 bg-cream-50 p-6 text-center">
                <p className="text-sm text-ink-500">{dict.events.noUpcoming}</p>
                <p className="mt-2 text-[12px] text-ink-400">
                  {dict.citizen.infoNote}{" "}
                  <a href="https://thanecity.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-900 underline decoration-gold-400 underline-offset-4">
                    thanecity.gov.in
                  </a>
                </p>
              </div>
            ) : (
              <div className="mt-4 grid gap-5 md:grid-cols-2">
                {upcomingEvents.map((e) => <EventCard key={e.id} e={e} lang={locale} dict={dict} />)}
              </div>
            )}
          </Reveal>

          {/* Past */}
          <h2 className="font-display flex items-center gap-3 text-[22px] font-semibold text-navy-900">
            <CalendarDays className="h-6 w-6 text-navy-800" aria-hidden />
            {dict.events.past}
          </h2>
          <Stagger className="mt-6 grid gap-6 md:grid-cols-2">
            {pastEvents.map((e) => (
              <StaggerItem key={e.id} className="h-full">
                <EventCard e={e} lang={locale} dict={dict} id={e.id} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <SectionCta lang={locale} title={dict.home.ctaTitle} text={dict.home.ctaText} buttonLabel={dict.home.ctaButton} href="/citizen-connect" />
    </>
  );
}

function EventCard({ e, lang, dict, id }: { e: EventItem; lang: Locale; dict: ReturnType<typeof getDictionary>; id?: string }) {
  const dateLabel = e.endDate ? `${formatDate(e.date, lang)} – ${formatDate(e.endDate, lang)}` : formatDate(e.date, lang);
  return (
    <article id={id} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(11,31,63,0.4)]">
      {e.image && (
        <Link href={`/${lang}/gallery`} className="relative block aspect-[16/8] overflow-hidden">
          <Image src={e.image} alt={e.imageAlt?.[lang] ?? ""} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" aria-hidden />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy-900 shadow-sm">{dict.events.types[e.type]}</span>
          {e.imageCredit && <span className="absolute bottom-2 right-3 text-[11px] text-white/75">{e.imageCredit[lang]}</span>}
        </Link>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-saffron-600">
          <time dateTime={e.date}>{dateLabel}</time>
        </p>
        <h3 className="font-display mt-2 text-[19px] font-semibold leading-snug text-navy-900">{e.title[lang]}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{e.description[lang]}</p>
        <dl className="mt-4 grid gap-2 text-[13px] text-ink-600">
          {e.time && (
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-ink-400" aria-hidden />
              <dt className="sr-only">{dict.events.time}</dt>
              <dd>{e.time[lang]}</dd>
            </div>
          )}
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-ink-400" aria-hidden />
            <dt className="sr-only">{dict.events.venue}</dt>
            <dd>{e.venue[lang]}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Landmark className="h-3.5 w-3.5 text-ink-400" aria-hidden />
            <dt className="sr-only">{dict.events.organisedBy}</dt>
            <dd>{e.organiser[lang]}</dd>
          </div>
        </dl>
        {e.source && (
          <a href={e.source.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-navy-900 hover:text-saffron-600">
            {dict.common.source}: {e.source.label}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}


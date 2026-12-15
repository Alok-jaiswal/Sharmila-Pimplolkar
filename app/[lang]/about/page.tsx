import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, Landmark, MapPinned, Vote, Info, ArrowRight, Quote } from "lucide-react";
import { locales, formatDate, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { profile, timeline } from "@/lib/data/profile";
import { works } from "@/lib/data/works";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionCta from "@/components/ui/SectionCta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/about", title: dict.about.title, description: dict.about.lead, image: "/images/photos/takes-charge.jpg" });
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const a = dict.about;

  const socialLinks = [
    { href: "/development-works#deep-clean-drive", title: works[0].title[locale] },
    { href: "/development-works#rabies-free-thane", title: works[1].title[locale] },
    { href: "/development-works#divyang-welfare-review", title: works[4].title[locale] },
    { href: "/events#evt-womens-day", title: dict.events.types.cultural + " — " + dict.events.types.social },
  ];

  return (
    <>
      <PageHero lang={locale} dict={dict} title={a.title} lead={a.lead} crumbs={[{ label: dict.nav.about, path: "/about" }]} image={{ src: "/images/photos/takes-charge.jpg", alt: "", credit: "Free Press Journal" }} />

      {/* Personal introduction */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative lg:col-span-5">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-gold-400/20" aria-hidden />
              <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(11,31,63,0.45)] ring-1 ring-navy-900/10">
                <div className="aspect-[16/11]">
                  <Image src="/images/photos/pudhari-oath.jpg" alt={profile.heroImageAlt[locale]} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-4 pt-12">
                  <p className="text-[11px] text-white/75">{dict.common.photoCredit}: {profile.heroImageCredit[locale]}</p>
                </div>
              </div>
              <dl className="mt-6 grid gap-3 rounded-2xl bg-white p-5 ring-1 ring-ink-100 sm:grid-cols-2">
                {[
                  { icon: Landmark, k: dict.nav.office, v: profile.designation[locale] },
                  { icon: Vote, k: dict.about.journeyItems.nominated.split(" — ")[0].replace(/^\S+ /, ""), v: profile.party[locale] },
                  { icon: MapPinned, k: dict.common.location, v: profile.ward[locale] },
                  { icon: CalendarCheck, k: dict.about.journeyItems.elected.split(" — ")[0], v: formatDate(profile.electedOn, locale) },
                ].map(({ icon: Icon, k, v }) => (
                  <div key={k} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-saffron-50 text-saffron-600">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">{k}</dt>
                      <dd className="text-[13.5px] font-medium text-navy-900">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div className="lg:col-span-7">
              <SectionHeading eyebrow={a.personalTitle} title={profile.name[locale]} lead={a.personalText} />
              <Reveal delay={0.1} className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <Info className="h-5 w-5 shrink-0 text-amber-600" aria-hidden />
                <div>
                  <p className="text-[13.5px] font-semibold text-amber-900">{a.pendingTitle}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-amber-800/90">{a.pendingText}</p>
                </div>
              </Reveal>

              <Reveal delay={0.15} className="mt-10">
                <h3 className="font-display text-[22px] font-semibold text-navy-900">{a.municipalTitle}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{a.municipalText}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[a.municipalPoints.preside, a.municipalPoints.represent, a.municipalPoints.shape, a.municipalPoints.engage].map((p) => (
                    <li key={p} className="flex items-start gap-3 rounded-xl bg-cream-50 px-4 py-3 text-[14px] text-ink-700 ring-1 ring-ink-100">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="paper py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={dict.nav.about} title={a.journeyTitle} lead={a.journeyLead} />
          <ol className="relative mt-14 grid gap-10 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-saffron-500 before:via-gold-400 before:to-navy-900/20 lg:before:left-1/2 lg:before:-translate-x-1/2">
            {timeline.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <li key={item.date} className="relative grid gap-4 pl-14 lg:grid-cols-2 lg:gap-16 lg:pl-0" >
                  <span className="absolute left-[8px] top-1.5 inline-flex h-3 w-3 rounded-full bg-saffron-500 ring-4 ring-white lg:left-1/2 lg:-translate-x-1/2" aria-hidden />
                  <Reveal className={left ? "lg:col-start-1 lg:text-right" : "lg:col-start-2"}>
                    <div className={`inline-block rounded-2xl bg-white p-5 shadow-[0_18px_40px_-24px_rgba(11,31,63,0.35)] ring-1 ring-ink-100 lg:max-w-md ${left ? "lg:ml-auto" : ""}`}>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-saffron-600">
                        <time dateTime={item.date}>{item.dateLabel[locale]}</time>
                      </p>
                      <h3 className="font-display mt-1.5 text-[18px] font-semibold text-navy-900">{item.title[locale]}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{item.text[locale]}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Corporator + social contributions */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl">
                <div className="aspect-[4/3]">
                  <Image src="/images/photos/pti-election.jpg" alt={locale === "mr" ? "निवडीनंतर महापौर शर्मिला पिंपळोलकर आणि उपमहापौर कृष्णा पाटील" : "Mayor Sharmila Pimplolkar and Deputy Mayor Krishna Patil after the election"} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                </div>
                <p className="absolute bottom-2 right-3 rounded bg-navy-950/50 px-2 py-0.5 text-[11px] text-white/80">{dict.common.photoCredit}: PTI / The Tribune</p>
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <SectionHeading title={a.corporatorTitle} lead={a.corporatorText} />
              <Reveal delay={0.1} className="mt-10">
                <h3 className="font-display text-[22px] font-semibold text-navy-900">{a.socialTitle}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{a.socialText}</p>
                <Stagger className="mt-6 grid gap-3 sm:grid-cols-2">
                  {socialLinks.map((s) => (
                    <StaggerItem key={s.href}>
                      <Link href={`/${locale}${s.href}`} className="group flex h-full items-start gap-3 rounded-2xl border border-ink-100 p-4 transition hover:-translate-y-0.5 hover:border-saffron-200 hover:shadow-md">
                        <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gold-500" aria-hidden />
                        <span className="text-[13.5px] font-medium leading-snug text-navy-900 group-hover:text-saffron-700">{s.title}</span>
                        <ArrowRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-saffron-600" aria-hidden />
                      </Link>
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Philosophy quotes */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <Container>
          <SectionHeading eyebrow={a.quotesTitle} title={a.philosophyTitle} tone="dark" align="center" />
          <p className="mx-auto mt-4 max-w-3xl text-center text-[15px] text-white/70">{a.philosophyText}</p>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {a.philosophyQuotes.map((q) => (
              <StaggerItem key={q.text}>
                <figure className="flex h-full flex-col justify-between rounded-3xl bg-white/5 p-6 ring-1 ring-white/15">
                  <Quote className="h-7 w-7 text-gold-400" aria-hidden />
                  <blockquote className="font-display mt-4 text-[18px] italic leading-snug">“{q.text}”</blockquote>
                  <figcaption className="mt-5 text-[12px] text-white/55">{q.source}</figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mx-auto mt-14 max-w-3xl text-center">
            <h3 className="font-display text-[24px] font-semibold">{a.leadershipTitle}</h3>
            <p className="mt-3 text-[15px] text-white/70">{a.leadershipText}</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
              {a.leadershipPoints.map((p) => (
                <li key={p} className="rounded-full bg-white/10 px-4 py-2 text-[13px] ring-1 ring-white/15">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <div className="mt-20 sm:mt-24">
        <SectionCta lang={locale} title={dict.works.ctaTitle} text={dict.works.ctaText} buttonLabel={dict.nav.works} href="/development-works" />
      </div>
    </>
  );
}

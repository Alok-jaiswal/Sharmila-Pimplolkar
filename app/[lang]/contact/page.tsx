import type { Metadata } from "next";
import { MapPin, Clock, Phone, Globe, ShieldCheck, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { tmcContact } from "@/lib/data/profile";
import { Container } from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return {};
  const dict = getDictionary(lang as Locale);
  return buildMetadata({ lang: lang as Locale, path: "/contact", title: dict.contact.title, description: dict.contact.lead });
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const c = dict.contact;

  return (
    <>
      <PageHero lang={locale} dict={dict} title={c.title} lead={c.lead} crumbs={[{ label: dict.nav.contact, path: "/contact" }]} image={{ src: "/images/photos/upvan-lake.jpg", alt: "", credit: "Wikimedia Commons (CC0)" }} />

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            {/* Office details */}
            <Reveal>
              <div className="space-y-5">
                <div className="rounded-3xl bg-navy-900 p-6 text-white sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">{c.officeTitle}</p>
                  <h2 className="font-display mt-2 text-[22px] font-semibold">{c.officeName}</h2>
                  <address className="mt-5 space-y-3 not-italic">
                    <p className="flex gap-3 text-[14.5px]">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden />
                      <span>
                        {tmcContact.addressLines[locale].map((l) => (
                          <span key={l} className="block">
                            {l}
                          </span>
                        ))}
                      </span>
                    </p>
                    <p className="flex gap-3 text-[14.5px]">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden />
                      <span>
                        <span className="block text-white/60">{c.timings}</span>
                        {c.timingsText}
                      </span>
                    </p>
                    <p className="flex gap-3 text-[14.5px]">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden />
                      <span>
                        <span className="block text-white/60">{dict.citizen.helpline} ({dict.nav.office})</span>
                        <a href="tel:+912225331590" dir="ltr" className="font-semibold hover:text-gold-300">
                          {tmcContact.helpline}
                        </a>
                      </span>
                    </p>
                  </address>
                </div>

                <div className="rounded-3xl bg-white p-6 ring-1 ring-ink-100">
                  <h3 className="font-display text-[18px] font-semibold text-navy-900">{c.socialTitle}</h3>
                  <p className="mt-1 text-[12.5px] text-ink-400">{c.socialNote}</p>
                  <ul className="mt-4 space-y-2.5 text-[14px]">
                    <li>
                      <a href={tmcContact.officialX} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 font-medium text-navy-900 hover:text-saffron-600">
                        <Globe className="h-4 w-4 text-navy-700" aria-hidden />
                        {c.tmcX}
                        <ExternalLink className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" aria-hidden />
                      </a>
                    </li>
                    <li>
                      <a href={tmcContact.website} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 font-medium text-navy-900 hover:text-saffron-600">
                        <Globe className="h-4 w-4 text-navy-700" aria-hidden />
                        {c.tmcSite}
                        <ExternalLink className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" aria-hidden />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex gap-3 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-[13px] leading-relaxed text-sky-900">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden />
                  {c.verifiedNote}
                </div>
              </div>
            </Reveal>

            {/* Form + map */}
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-white p-6 ring-1 ring-ink-100 shadow-[0_24px_60px_-40px_rgba(11,31,63,0.35)] sm:p-8">
                <ContactForm lang={locale} dict={dict} />
              </div>
              <div className="mt-6 overflow-hidden rounded-3xl ring-1 ring-ink-100">
                <div className="flex items-center justify-between bg-cream-50 px-5 py-3">
                  <h3 className="font-display text-[16px] font-semibold text-navy-900">{c.mapTitle}</h3>
                  <a href={tmcContact.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-navy-900 hover:text-saffron-600">
                    OpenStreetMap
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
                <iframe
                  src={tmcContact.mapEmbed}
                  title={c.mapTitle}
                  loading="lazy"
                  className="h-[320px] w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <p className="px-5 py-2 text-[11.5px] text-ink-400">{c.mapFallback}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

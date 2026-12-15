import Image from "next/image";
import { Route, Users, Landmark, HeartHandshake, Eye } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";

const pointIcons = [Route, Users, Landmark, HeartHandshake, Eye];

export default function Intro({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const points = [
    { icon: pointIcons[0], title: dict.home.introPoints.journey, text: dict.home.introPoints.journeyText },
    { icon: pointIcons[1], title: dict.home.introPoints.political, text: dict.home.introPoints.politicalText },
    { icon: pointIcons[2], title: dict.home.introPoints.leadership, text: dict.home.introPoints.leadershipText },
    { icon: pointIcons[3], title: dict.home.introPoints.social, text: dict.home.introPoints.socialText },
    { icon: pointIcons[4], title: dict.home.introPoints.vision, text: dict.home.introPoints.visionText },
  ];

  return (
    <section id="intro" className="relative bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo */}
          <Reveal className="relative lg:col-span-5">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-saffron-100" aria-hidden />
            <div className="absolute -bottom-4 -right-4 h-2/3 w-2/3 rounded-3xl bg-gold-400/30" aria-hidden />
            <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(11,31,63,0.45)] ring-1 ring-navy-900/10">
              <div className="aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]">
                <Image
                  src="/images/photos/takes-charge.jpg"
                  alt={lang === "mr" ? "महापौर कार्यालयात महापौर शर्मिला पिंपळोलकर, उपमुख्यमंत्री एकनाथ शिंदे आणि अधिकारी उपस्थित" : "Mayor Sharmila Pimplolkar at the Mayor's office with Deputy CM Eknath Shinde and officials"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_40%]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-5 pt-16">
                <p className="text-[11px] text-white/70">{dict.common.photoCredit}: Free Press Journal · 11 Feb 2026</p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-saffron-600">
                <span className="h-px w-6 bg-saffron-500" aria-hidden />
                {dict.home.introEyebrow}
              </p>
              <h2 className="font-display text-[30px] font-semibold leading-tight text-navy-900 sm:text-[38px] lg:text-[44px]">{dict.home.introTitle}</h2>
              <p className="mt-5 text-[16px] leading-relaxed text-ink-600 sm:text-[17px]">{dict.home.introLead}</p>
            </Reveal>

            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map(({ icon: Icon, title, text }, i) => (
                <StaggerItem key={title} className={i === 4 ? "sm:col-span-2" : undefined}>
                  <div className="group flex h-full gap-4 rounded-2xl border border-ink-100 bg-cream-50/60 p-4 transition hover:-translate-y-0.5 hover:border-saffron-200 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(11,31,63,0.35)]">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300 transition group-hover:bg-saffron-500 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-semibold text-navy-900">{title}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink-500">{text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="mt-8">
              <blockquote className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-white sm:p-7">
                <span className="font-display absolute -right-2 -top-6 text-[120px] leading-none text-white/10" aria-hidden>
                  ”
                </span>
                <p className="font-display relative text-[18px] italic leading-snug sm:text-[20px]">“{dict.home.introQuote}”</p>
                <footer className="relative mt-3 text-[12px] text-gold-300">— {dict.home.introQuoteAttribution}</footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

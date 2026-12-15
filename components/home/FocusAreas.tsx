import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { focusAreas } from "@/lib/data/focus";
import { Container } from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export default function FocusAreas({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="paper py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={dict.home.focusEyebrow} title={dict.home.focusTitle} lead={dict.home.focusLead} align="center" />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => (
            <StaggerItem key={area.id} className="h-full">
              <Link
                href={`/${lang}${area.href}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100 transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(11,31,63,0.4)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={area.image} alt={area.imageAlt[lang]} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" aria-hidden />
                  <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-navy-900 shadow-md backdrop-blur-sm transition group-hover:bg-saffron-500 group-hover:text-white">
                    <Icon name={area.icon} className="h-5 w-5" />
                  </span>
                  <span className="absolute bottom-2 right-3 text-[11px] text-white/70">{area.imageCredit[lang]}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[17px] font-semibold leading-snug text-navy-900">{area.title[lang]}</h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-500">{area.text[lang]}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-saffron-600">
                    {dict.common.learnMore}
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

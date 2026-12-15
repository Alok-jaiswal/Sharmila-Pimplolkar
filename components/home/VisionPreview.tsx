import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Route, Droplets, Sparkles, HeartPulse, Cpu, Trees, ShieldCheck, Leaf, Building2, Waves } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";

/** Homepage vision: clearly separates verified (completed/ongoing) initiatives from proposed priorities. */
export default function VisionPreview({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const verified = [
    { icon: Sparkles, title: { mr: "स्वच्छता व कचरा व्यवस्थापन", en: "Cleanliness and waste management" }, text: { mr: "वार्ड क्र. १ मधून सुरू झालेली डीप क्लीन ड्राइव्ह; इतर वार्डांत विस्ताराचे नियोजन.", en: "Deep Clean Drive begun in Ward No. 1, with plans to extend to other wards." }, status: "ongoing" as const, href: "/development-works#deep-clean-drive" },
    { icon: Building2, title: { mr: "सुधारित नागरी पायाभूत सुविधा", en: "Improved civic infrastructure" }, text: { mr: "अग्निशमन व उपयुक्त वाहनांचा ताफा लोकार्पित.", en: "Fleet of emergency and utility vehicles commissioned." }, status: "completed" as const, href: "/development-works#emergency-utility-vehicles" },
    { icon: Waves, title: { mr: "गटार व ड्रेनेज सुधारणा", en: "Drainage improvements" }, text: { mr: "पूर्व-मान्सून नाला सफाई मोहीम; खोल भागांत डीवाटरिंग पंप.", en: "Pre-monsoon drain desilting and dewatering pumps in low-lying areas." }, status: "ongoing" as const, href: "/development-works#monsoon-preparedness" },
    { icon: Droplets, title: { mr: "पाणीपुरवठा नियोजन", en: "Water supply planning" }, text: { mr: "पाणीटंचीवर समीक्षा बैठक आणि बीएमसीसोबत चर्चा.", en: "Water scarcity review and ongoing discussions with the BMC." }, status: "ongoing" as const, href: "/development-works#water-scarcity-review" },
  ];
  const priorities = [
    { icon: Route, title: { mr: "उत्तम रस्ते व परिवहन", en: "Better roads and transportation" } },
    { icon: HeartPulse, title: { mr: "उत्तम सार्वजनिक आरोग्यसेवा", en: "Better public healthcare" } },
    { icon: Cpu, title: { mr: "स्मार्ट नागरी पायाभूत सुविधा", en: "Smart civic infrastructure" } },
    { icon: Trees, title: { mr: "सार्वजनिक बागा व मनोरंजन स्थळे", en: "Public gardens and recreational spaces" } },
    { icon: ShieldCheck, title: { mr: "महिला सुरक्षा", en: "Women's safety" } },
    { icon: Leaf, title: { mr: "शाश्वत शहर विकास", en: "Sustainable urban development" } },
  ];

  return (
    <section className="paper relative overflow-hidden py-20 sm:py-24">
      <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-gold-400/20 blur-3xl" aria-hidden />
      <div className="absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-saffron-400/15 blur-3xl" aria-hidden />
      <Container className="relative">
        <SectionHeading eyebrow={dict.home.visionEyebrow} title={dict.home.visionTitle} lead={dict.home.visionLead} align="center" />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Completed & ongoing */}
          <Reveal>
            <div className="h-full rounded-3xl bg-white p-6 text-navy-900 shadow-[0_30px_60px_-30px_rgba(11,31,63,0.35)] ring-1 ring-ink-100 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="font-display text-[20px] font-semibold">{dict.home.visionInProgress}</h3>
              </div>
              <ul className="mt-5 divide-y divide-ink-100">
                {verified.map((v) => (
                  <li key={v.title.en} className="py-4 first:pt-0 last:pb-0">
                    <Link href={`/${lang}${v.href}`} className="group flex gap-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800 transition group-hover:bg-navy-900 group-hover:text-gold-300">
                        <v.icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-semibold leading-snug">{v.title[lang]}</h4>
                          <StatusBadge status={v.status} lang={lang} />
                        </div>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-ink-500">{v.text[lang]}</p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-300 transition group-hover:translate-x-1 group-hover:text-saffron-600" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Proposed priorities */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl bg-navy-900 p-6 text-white ring-1 ring-navy-900 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-500/20 text-saffron-400">
                  <Compass className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="font-display text-[20px] font-semibold">{dict.home.visionPriorities}</h3>
              </div>
              <p className="mt-2 text-[12.5px] text-white/55">{dict.vision.note}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {priorities.map((p) => (
                  <li key={p.title.en} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3.5 ring-1 ring-white/10 transition hover:bg-white/10">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold-300">
                      <p.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-[14px] font-medium leading-snug">{p.title[lang]}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/${lang}/vision`} className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 transition hover:text-white">
                {dict.nav.vision}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  titleAs?: "h1" | "h2";
}

export default function SectionHeading({ eyebrow, title, lead, align = "left", tone = "light", className, titleAs = "h2" }: Props) {
  const Heading = titleAs;
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em]", dark ? "text-gold-300" : "text-saffron-600")}>
          <span className={cn("h-px w-6", dark ? "bg-gold-300" : "bg-saffron-500")} aria-hidden />
          {eyebrow}
          {align === "center" && <span className={cn("h-px w-6", dark ? "bg-gold-300" : "bg-saffron-500")} aria-hidden />}
        </p>
      )}
      <Heading className={cn("font-display text-[26px] font-semibold leading-tight sm:text-[32px] lg:text-[38px]", dark ? "text-white" : "text-navy-900")}>
        {title}
      </Heading>
      {lead && <p className={cn("mt-4 text-[15px] leading-relaxed sm:text-[16px]", dark ? "text-white/70" : "text-ink-500")}>{lead}</p>}
    </Reveal>
  );
}

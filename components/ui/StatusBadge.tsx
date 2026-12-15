import type { WorkStatus } from "@/lib/data/types";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

export const statusStyles: Record<WorkStatus, { badge: string; dot: string }> = {
  announced: { badge: "bg-sky-50 text-sky-800 ring-sky-200", dot: "bg-sky-500" },
  approved: { badge: "bg-violet-50 text-violet-800 ring-violet-200", dot: "bg-violet-500" },
  ongoing: { badge: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  completed: { badge: "bg-emerald-50 text-emerald-800 ring-emerald-200", dot: "bg-emerald-500" },
};

export function StatusBadge({ status, lang, className }: { status: WorkStatus; lang: Locale; className?: string }) {
  const dict = getDictionary(lang);
  const s = statusStyles[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset", s.badge, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} aria-hidden />
      {dict.status[status]}
    </span>
  );
}

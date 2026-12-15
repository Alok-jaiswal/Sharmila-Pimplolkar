import Link from "next/link";
import { Newspaper, CalendarDays, Construction, Images, Inbox, ArrowUpRight } from "lucide-react";
import { readDb } from "@/lib/store";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const CARDS = [
  { key: "news", label: "News items", href: "/admin/news", icon: Newspaper },
  { key: "events", label: "Events", href: "/admin/events", icon: CalendarDays },
  { key: "works", label: "Development works", href: "/admin/works", icon: Construction },
  { key: "gallery", label: "Photographs", href: "/admin/gallery", icon: Images },
  { key: "submissions", label: "Citizen submissions", href: "/admin/submissions", icon: Inbox },
] as const;

export default async function AdminDashboard() {
  const db = await readDb();
  const user = await getSession();
  const newSubs = db.submissions.filter((s) => s.status === "new").length;
  const counts = { news: db.news.length, events: db.events.length, works: db.works.length, gallery: db.gallery.length, submissions: db.submissions.length };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-[26px] font-semibold text-navy-900">Dashboard</h1>
        <p className="text-[13.5px] text-ink-500">
          Welcome, {user?.username}. Manage content and review citizen submissions. Changes go live immediately.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5">
        {CARDS.map((c) => {
          const hidden = c.key === "submissions" && user?.role !== "admin";
          return (
            <Link key={c.key} href={hidden ? "/admin" : c.href} className="group rounded-2xl bg-white p-5 ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                  <c.icon className="h-5 w-5" aria-hidden />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-300 transition group-hover:text-saffron-600" aria-hidden />
              </div>
              <p className="mt-4 text-[28px] font-semibold leading-none text-navy-900">{counts[c.key]}</p>
              <p className="mt-1 text-[12.5px] text-ink-500">{c.label}</p>
              {c.key === "submissions" && newSubs > 0 && <span className="mt-2 inline-block rounded-full bg-saffron-100 px-2 py-0.5 text-[11px] font-semibold text-saffron-700">{newSubs} new</span>}
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="min-w-0 rounded-2xl bg-white p-5 ring-1 ring-ink-100 lg:col-span-2">
          <h2 className="text-[15px] font-semibold text-navy-900">Recent submissions</h2>
          <ul className="mt-3 divide-y divide-ink-100">
            {db.submissions.slice(0, 6).map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 py-2.5 text-[13px]">
                <div className="min-w-0">
                  <p className="truncate font-medium text-navy-900">{s.name}</p>
                  <p className="truncate text-ink-400">
                    {s.type} · {s.subject || s.category || ""} · {s.ward || ""}
                  </p>
                </div>
                <span className="shrink-0 text-ink-400">{new Date(s.createdAt).toLocaleString()}</span>
              </li>
            ))}
            {db.submissions.length === 0 && <li className="py-4 text-[13px] text-ink-400">No submissions yet.</li>}
          </ul>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-100">
          <h2 className="text-[15px] font-semibold text-navy-900">Integration status</h2>
          <dl className="mt-3 space-y-2 text-[13px]">
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">Grievance API</dt>
              <dd className={db.settings.grievanceApiUrl ? "font-semibold text-emerald-600" : "font-semibold text-ink-400"}>{db.settings.grievanceApiUrl ? "Configured" : "Not configured"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">Submissions stored</dt>
              <dd className="font-semibold text-navy-900">{db.submissions.length}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-ink-500">Your role</dt>
              <dd className="font-semibold capitalize text-navy-900">{user?.role}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11.5px] leading-relaxed text-ink-400">Set GRIEVANCE_API_URL and GRIEVANCE_API_KEY to forward grievances to the authorised system.</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Download, Eye, Inbox, Loader2, Trash2, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Submission {
  id: string;
  reference: string;
  type: string;
  name: string;
  mobile?: string;
  email?: string;
  ward?: string;
  category?: string;
  subject?: string;
  message: string;
  preferredDate?: string;
  preferredTime?: string;
  rating?: number;
  attachment?: { filename: string; storedName: string; size: number; mime: string };
  status: "new" | "reviewed";
  createdAt: string;
  lang: "mr" | "en";
}

const TYPES: Record<string, string> = { grievance: "Grievance", suggestion: "Suggestion", appointment: "Appointment", feedback: "Feedback", contact: "Contact" };

export default function SubmissionsTable() {
  const [items, setItems] = useState<Submission[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "new" | "reviewed">("all");
  const [selected, setSelected] = useState<Submission | null>(null);
  const [exporting, setExporting] = useState(false);

  const load = async () => {
    const res = await fetch("/api/admin/submissions", { cache: "no-store" });
    const json = (await res.json()) as { ok?: boolean; items?: Submission[]; error?: string };
    if (json.ok) setItems(json.items ?? []);
    else setError(json.error === "forbidden" ? "Only administrators can view citizen submissions." : "Could not load submissions.");
  };
  useEffect(() => {
    load();
  }, []);

  const markReviewed = async (s: Submission) => {
    await fetch(`/api/admin/submissions/${s.id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status: s.status === "new" ? "reviewed" : "new" }) });
    await load();
    setSelected((cur) => (cur && cur.id === s.id ? { ...cur, status: cur.status === "new" ? "reviewed" : "new" } : cur));
  };

  const remove = async (s: Submission) => {
    if (!window.confirm(`Delete submission ${s.reference}?`)) return;
    await fetch(`/api/admin/submissions/${s.id}`, { method: "DELETE" });
    setSelected(null);
    await load();
  };

  const exportCsv = () => {
    if (!items) return;
    setExporting(true);
    const rows = [
      ["reference", "type", "name", "mobile", "email", "ward", "category", "subject", "message", "status", "createdAt", "lang"],
      ...items.map((s) => [s.reference, s.type, s.name, s.mobile ?? "", s.email ?? "", s.ward ?? "", s.category ?? "", s.subject ?? "", s.message.replace(/\n/g, " "), s.status, s.createdAt, s.lang]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `citizen-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
    setExporting(false);
  };

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-red-50 p-5 text-[14px] text-red-700 ring-1 ring-red-200">
        <AlertTriangle className="h-5 w-5" aria-hidden /> {error}
      </div>
    );
  }

  const list = (items ?? []).filter((s) => filter === "all" || s.status === filter);

  return (
    <div>
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[26px] font-semibold text-navy-900">Citizen Submissions</h1>
          <p className="text-[13.5px] text-ink-500">Grievances, suggestions, appointment requests, feedback and contact messages received through the website.</p>
        </div>
        <div className="flex items-center gap-2">
          {(["all", "new", "reviewed"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={cn("rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold capitalize ring-1", filter === f ? "bg-navy-900 text-white ring-navy-900" : "bg-white text-ink-600 ring-ink-200")}>
              {f}
            </button>
          ))}
          <Button variant="secondary" size="sm" onClick={exportCsv} disabled={!items?.length || exporting}>
            {exporting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Download className="h-4 w-4" aria-hidden />} CSV
          </Button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 overflow-hidden rounded-2xl bg-white ring-1 ring-ink-100">
          {items === null ? (
            <p className="flex items-center gap-2 p-6 text-[13.5px] text-ink-400"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…</p>
          ) : list.length === 0 ? (
            <p className="flex items-center gap-2 p-6 text-[13.5px] text-ink-400"><Inbox className="h-4 w-4" aria-hidden /> No submissions yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-ink-50 text-[11.5px] uppercase tracking-wide text-ink-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Reference</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Citizen</th>
                    <th className="px-4 py-3 font-semibold">Summary</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {list.map((s) => (
                    <tr key={s.id} onClick={() => setSelected(s)} className={cn("cursor-pointer transition hover:bg-saffron-50/50", selected?.id === s.id && "bg-saffron-50")}>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px] text-navy-900">{s.reference}</td>
                      <td className="px-4 py-3"><span className="rounded-full bg-navy-50 px-2 py-0.5 text-[11.5px] font-semibold text-navy-800">{TYPES[s.type] ?? s.type}</span></td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-navy-900">{s.name}</p>
                        <p className="text-[11.5px] text-ink-400" dir="ltr">{s.mobile || s.email}</p>
                      </td>
                      <td className="max-w-[280px] px-4 py-3">
                        <p className="truncate text-ink-600">{s.subject || s.category || s.message}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={cn("rounded-full px-2 py-0.5 text-[11.5px] font-semibold", s.status === "new" ? "bg-saffron-100 text-saffron-700" : "bg-emerald-100 text-emerald-700")}>{s.status}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-ink-400">{new Date(s.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="h-fit min-w-0 rounded-2xl bg-white p-5 ring-1 ring-ink-100">
          {!selected ? (
            <p className="flex items-center gap-2 py-8 text-center text-[13px] text-ink-400"><Eye className="h-4 w-4" aria-hidden /> Select a submission to view details.</p>
          ) : (
            <div className="space-y-3 text-[13.5px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[12px] text-ink-400">{selected.reference}</p>
                  <h2 className="font-display text-[19px] font-semibold text-navy-900">{selected.name}</h2>
                </div>
                <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[11.5px] font-semibold text-navy-800">{TYPES[selected.type]}</span>
              </div>
              <dl className="grid grid-cols-[90px_1fr] gap-y-2 gap-x-3 rounded-xl bg-ink-50 p-3 text-[13px]">
                {selected.mobile && (<><dt className="text-ink-400">Mobile</dt><dd dir="ltr">{selected.mobile}</dd></>)}
                {selected.email && (<><dt className="text-ink-400">Email</dt><dd dir="ltr">{selected.email}</dd></>)}
                {selected.ward && (<><dt className="text-ink-400">Ward</dt><dd>{selected.ward}</dd></>)}
                {selected.category && (<><dt className="text-ink-400">Category</dt><dd>{selected.category}</dd></>)}
                {selected.subject && (<><dt className="text-ink-400">Subject</dt><dd>{selected.subject}</dd></>)}
                {selected.preferredDate && (<><dt className="text-ink-400">Preferred</dt><dd>{selected.preferredDate} {selected.preferredTime}</dd></>)}
                {selected.rating && (<><dt className="text-ink-400">Rating</dt><dd>{"★".repeat(selected.rating)}{"☆".repeat(5 - selected.rating)}</dd></>)}
                <dt className="text-ink-400">Language</dt><dd>{selected.lang === "mr" ? "मराठी" : "English"}</dd>
                <dt className="text-ink-400">Received</dt><dd>{new Date(selected.createdAt).toLocaleString()}</dd>
              </dl>
              <div className="rounded-xl border border-ink-100 p-3">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-ink-400">Message</p>
                <p className="whitespace-pre-wrap leading-relaxed text-ink-700">{selected.message}</p>
              </div>
              {selected.attachment && (
                <a href={`/api/admin/attachment/${selected.attachment.storedName}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-navy-50 px-3 py-2.5 text-[13px] font-medium text-navy-900 ring-1 ring-navy-900/10 hover:bg-navy-100">
                  <span className="truncate" dir="ltr">{selected.attachment.filename}</span>
                  <span className="ml-3 shrink-0 text-[11px] text-ink-400">{(selected.attachment.size / 1024).toFixed(0)} KB</span>
                </a>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <Button size="sm" variant="secondary" onClick={() => markReviewed(selected)}>
                  <CheckCircle2 className="h-4 w-4" aria-hidden /> {selected.status === "new" ? "Mark reviewed" : "Reopen"}
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => remove(selected)}>
                  <Trash2 className="h-4 w-4" aria-hidden /> Delete
                </Button>
              </div>
              <p className="text-[11.5px] leading-relaxed text-ink-400">Submissions are stored only in this website's system and are not automatically sent to the TMC grievance portal.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

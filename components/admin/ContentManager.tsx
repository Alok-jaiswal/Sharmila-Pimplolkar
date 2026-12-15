"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Search, Trash2, Save, Loader2, Upload, Check, AlertTriangle, X, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { SessionUser } from "@/lib/auth";

export type FieldDef =
  | { key: string; label: string; type: "text" | "textarea" | "date" | "number" }
  | { key: string; label: string; type: "bi" }
  | { key: string; label: string; type: "bi-area" }
  | { key: string; label: string; type: "select"; options: { value: string; label: string }[] }
  | { key: string; label: string; type: "multiselect"; options: { value: string; label: string }[] }
  | { key: string; label: string; type: "image" };

interface Props {
  collection: "news" | "events" | "works" | "gallery";
  title: string;
  description: string;
  fields: FieldDef[];
  titleKey: (item: Record<string, unknown>) => string; // path like "title.mr"
  subtitleKey?: (item: Record<string, unknown>) => string;
  template: () => Record<string, unknown>;
  user: SessionUser;
}

type Item = Record<string, unknown> & { id: string };

const get = (obj: Record<string, unknown>, path: string) => path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], obj);
const set = (obj: Record<string, unknown>, path: string, value: unknown) => {
  const keys = path.split(".");
  let cur: Record<string, unknown> = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (typeof cur[keys[i]] !== "object" || cur[keys[i]] === null) cur[keys[i]] = {};
    cur = cur[keys[i]] as Record<string, unknown>;
  }
  cur[keys[keys.length - 1]] = value;
};

export default function ContentManager({ collection, title, description, fields, titleKey, subtitleKey, template, user }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Item | null>(null);
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: "saved" | "error" | "deleted"; text?: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadFor, setUploadFor] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/content/${collection}`, { cache: "no-store" });
      const json = (await res.json()) as { ok?: boolean; items?: Item[] };
      if (json.ok) setItems(json.items ?? []);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collection]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => JSON.stringify(i).toLowerCase().includes(s));
  }, [items, q]);

  const open = (item: Item | null) => {
    setSelected(item);
    setDraft(item ? structuredClone(item) : template());
    setStatus(null);
  };

  const update = (key: string, value: unknown) => setDraft((d) => { const n = structuredClone(d); set(n, key, value); return n; });

  const save = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const isNew = !items.some((i) => i.id === draft.id);
      const res = await fetch(isNew ? `/api/admin/content/${collection}` : `/api/admin/content/${collection}/${draft.id}`, {
        method: isNew ? "POST" : "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ item: draft }),
      });
      const json = (await res.json()) as { ok?: boolean; item?: Item; error?: string };
      if (res.ok && json.ok) {
        await load();
        if (json.item) { setSelected(json.item); setDraft(structuredClone(json.item)); }
        setStatus({ kind: "saved" });
      } else {
        setStatus({ kind: "error", text: json.error });
      }
    } catch {
      setStatus({ kind: "error" });
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!selected || !window.confirm("Delete this item? This cannot be undone.")) return;
    const res = await fetch(`/api/admin/content/${collection}/${selected.id}`, { method: "DELETE" });
    if (res.ok) {
      setStatus({ kind: "deleted" });
      setSelected(null);
      setDraft({});
      await load();
    } else setStatus({ kind: "error", text: res.status === 403 ? "Only administrators can delete" : undefined });
  };

  const upload = async (key: string, file: File) => {
    setUploadFor(key);
    const fd = new FormData();
    fd.set("file", file);
    try {
      const res = await fetch("/api/uploads", { method: "POST", body: fd });
      const json = (await res.json()) as { ok?: boolean; url?: string };
      if (json.ok && json.url) update(key, json.url);
    } finally {
      setUploadFor(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[26px] font-semibold text-navy-900">{title}</h1>
          <p className="text-[13.5px] text-ink-500">{description}</p>
        </div>
        <Button onClick={() => open(null)}>
          <Plus className="h-4 w-4" aria-hidden /> Add new
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr]">
        {/* List */}
        <div className="min-w-0 rounded-2xl bg-white ring-1 ring-ink-100">
          <div className="relative border-b border-ink-100 p-3">
            <Search className="absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="w-full rounded-xl border border-ink-200 bg-ink-50 py-2 pl-9 pr-3 text-[13px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" />
          </div>
          <ul className="max-h-[70vh] overflow-y-auto p-2">
            
            {loading && <li className="p-4 text-[13px] text-ink-400">Loading…</li>}
            {!loading && filtered.length === 0 && <li className="p-4 text-[13px] text-ink-400">No items.</li>}
            {filtered.map((i) => (
              <li key={i.id}>
                <button type="button" onClick={() => open(i)} className={cn("w-full min-w-0 rounded-xl px-3 py-2.5 text-left transition", selected?.id === i.id ? "bg-saffron-50 ring-1 ring-saffron-200" : "hover:bg-ink-50")}>
                  <p className="truncate text-[13.5px] font-medium text-navy-900">{titleKey(i) || "(untitled)"}</p>
                  <p className="truncate text-[11.5px] text-ink-400">{subtitleKey?.(i)}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Editor */}
        <div className="min-w-0 rounded-2xl bg-white p-5 ring-1 ring-ink-100 sm:p-6">
          <AnimatePresence mode="wait">
            {!selected && Object.keys(draft).length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-64 flex-col items-center justify-center text-center text-[13.5px] text-ink-400">
                <ImageIcon className="h-8 w-8 text-ink-200" aria-hidden />
                <p className="mt-3">Select an item to edit, or add a new one.</p>
              </motion.div>
            ) : (
              <motion.div key={(draft.id as string) ?? "new"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <p className="text-[12px] text-ink-400">{draft.id ? `ID: ${String(draft.id)}` : "New item"}</p>
                  <div className="flex items-center gap-2">
                    {user.role === "admin" && Boolean(draft.id) && (
                      <Button variant="ghost" size="sm" onClick={remove} className="text-red-600 hover:bg-red-50">
                        <Trash2 className="h-4 w-4" aria-hidden /> Delete
                      </Button>
                    )}
                    <Button onClick={save} disabled={saving} size="sm">
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />}
                      Save
                    </Button>
                  </div>
                </div>
                {status?.kind === "saved" && <p className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[13px] text-emerald-700"><Check className="h-4 w-4" aria-hidden /> Saved. Changes are live on the website.</p>}
                {status?.kind === "error" && <p className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-[13px] text-red-700"><AlertTriangle className="h-4 w-4" aria-hidden /> {status.text || "Could not save."}</p>}
                {status?.kind === "deleted" && <p className="mb-4 rounded-xl bg-ink-50 px-3 py-2 text-[13px] text-ink-600">Item deleted.</p>}

                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => {
                    const val = get(draft, f.key);
                    if (f.type === "bi" || f.type === "bi-area") {
                      const bi = (val as { mr?: string; en?: string } | undefined) ?? {};
                      return (
                        <div key={f.key} className="sm:col-span-2 rounded-2xl bg-ink-50/60 p-3 ring-1 ring-ink-100">
                          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-ink-500">{f.label}</p>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {(["mr", "en"] as const).map((l) => (
                              <label key={l} className="block">
                                <span className="mb-1 block text-[11.5px] font-medium text-ink-400">{l === "mr" ? "मराठी" : "English"}</span>
                                {f.type === "bi" ? (
                                  <input dir={l === "mr" ? "ltr" : undefined} className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13.5px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" value={bi[l] ?? ""} onChange={(e) => update(`${f.key}.${l}`, e.target.value)} />
                                ) : (
                                  <textarea rows={4} className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13.5px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" value={bi[l] ?? ""} onChange={(e) => update(`${f.key}.${l}`, e.target.value)} />
                                )}
                              </label>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    if (f.type === "select") {
                      return (
                        <label key={f.key} className="block">
                          <span className="mb-1 block text-[12px] font-semibold text-ink-600">{f.label}</span>
                          <select className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13.5px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" value={(val as string) ?? ""} onChange={(e) => update(f.key, e.target.value)}>
                            <option value="">—</option>
                            {f.options.map((o) => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                        </label>
                      );
                    }
                    if (f.type === "multiselect") {
                      const arr = Array.isArray(val) ? (val as string[]) : [];
                      return (
                        <div key={f.key} className="sm:col-span-2">
                          <span className="mb-1 block text-[12px] font-semibold text-ink-600">{f.label}</span>
                          <div className="flex flex-wrap gap-2">
                            {f.options.map((o) => {
                              const on = arr.includes(o.value);
                              return (
                                <button key={o.value} type="button" onClick={() => update(f.key, on ? arr.filter((x) => x !== o.value) : [...arr, o.value])} className={cn("rounded-full px-3 py-1.5 text-[12px] font-medium ring-1", on ? "bg-navy-900 text-white ring-navy-900" : "bg-white text-ink-600 ring-ink-200")}>
                                  {o.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }
                    if (f.type === "image") {
                      return (
                        <div key={f.key} className="sm:col-span-2">
                          <span className="mb-1 block text-[12px] font-semibold text-ink-600">{f.label}</span>
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            {typeof val === "string" && val ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={val} alt="" className="h-20 w-32 rounded-lg object-cover ring-1 ring-ink-200" />
                            ) : (
                              <div className="flex h-20 w-32 items-center justify-center rounded-lg bg-ink-100 text-ink-400"><ImageIcon className="h-5 w-5" aria-hidden /></div>
                            )}
                            <div className="flex-1 space-y-2">
                              <input className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" value={(val as string) ?? ""} onChange={(e) => update(f.key, e.target.value)} placeholder="/images/photos/… or /api/uploads/…" />
                              <div className="flex items-center gap-2">
                                <input ref={fileRef} type="file" accept="image/*" className="sr-only" id={`up-${f.key}`} onChange={(e) => { const file = e.target.files?.[0]; if (file) upload(f.key, file); }} />
                                <label htmlFor={`up-${f.key}`} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-[12px] font-semibold text-navy-900 hover:border-saffron-400 hover:bg-saffron-50">
                                  {uploadFor === f.key ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Upload className="h-3.5 w-3.5" aria-hidden />} Upload photo
                                </label>
                                {val ? <button type="button" onClick={() => update(f.key, "")} className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline"><X className="h-3.5 w-3.5" aria-hidden /> Clear</button> : null}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return (
                      <label key={f.key} className={cn("block", f.type === "textarea" && "sm:col-span-2")}>
                        <span className="mb-1 block text-[12px] font-semibold text-ink-600">{f.label}</span>
                        {f.type === "textarea" ? (
                          <textarea rows={4} className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13.5px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" value={(val as string) ?? ""} onChange={(e) => update(f.key, e.target.value)} />
                        ) : (
                          <input type={f.type} dir="ltr" className="w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13.5px] focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200" value={(val as string | number) ?? ""} onChange={(e) => update(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)} />
                        )}
                      </label>
                    );
                  })}
                </div>
                <div className="mt-6 flex justify-end">
                  <Button onClick={save} disabled={saving}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />}
                    Save changes
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

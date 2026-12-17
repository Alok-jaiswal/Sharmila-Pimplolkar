"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, Send, Info } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export default function ContactForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const c = dict.contact;
  const PREVIEW_ONLY = STATIC && !FORM_ENDPOINT;
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "preview">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (v.name.trim().length < 3) er.name = dict.citizen.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) er.email = dict.citizen.errors.email;
    if (!v.subject) er.subject = dict.citizen.errors.required;
    if (v.message.trim().length < 10) er.message = dict.citizen.errors.description;
    setErrors(er);
    if (Object.keys(er).length) return;
    if (PREVIEW_ONLY) {
      setStatus("preview");
      return;
    }
    setStatus("submitting");
    try {
      const fd = new FormData();
      fd.set("type", "contact");
      fd.set("lang", lang);
      fd.set("name", v.name);
      fd.set("email", v.email);
      fd.set("subject", v.subject);
      fd.set("message", v.message);
      const res = await fetch(STATIC ? FORM_ENDPOINT : "/api/citizen", { method: "POST", body: fd, headers: STATIC ? { Accept: "application/json" } : undefined });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "preview") {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-8 text-center" role="status">
        <Info className="mx-auto h-12 w-12 text-amber-600" aria-hidden />
        <p className="font-display mt-4 text-[20px] font-semibold text-navy-900">{dict.citizen.previewTitle}</p>
        <p className="mx-auto mt-2 max-w-sm text-[14px] leading-relaxed text-ink-500">{c.previewText}</p>
        <div className="mt-5">
          <Button variant="secondary" onClick={() => setStatus("idle")}>{c.previewBack}</Button>
        </div>
      </motion.div>
    );
  }

  if (status === "success") {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-emerald-600" aria-hidden />
        <p className="font-display mt-4 text-[20px] font-semibold text-navy-900">{c.sent}</p>
      </motion.div>
    );
  }

  const input = (err?: string) => cn("w-full rounded-xl border bg-white px-3.5 py-2.5 text-[16px] text-navy-900 transition focus:outline-none focus:ring-2", err ? "border-red-400 focus:ring-red-200" : "border-ink-200 focus:border-saffron-500 focus:ring-saffron-200");

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <h2 className="font-display text-[22px] font-semibold text-navy-900">{c.formTitle}</h2>
      <p className="text-[13px] text-ink-500">{c.formNote}</p>
      {status === "error" && (
        <div role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700 ring-1 ring-red-200">
          <AlertCircle className="h-4 w-4" aria-hidden />
          {dict.citizen.errors.submit}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{dict.citizen.fields.name} *</span>
          <input className={input(errors.name)} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} autoComplete="name" />
          {errors.name && <span role="alert" className="mt-1 block text-[12px] text-red-600">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{dict.citizen.fields.email} *</span>
          <input type="email" dir="ltr" className={input(errors.email)} value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} autoComplete="email" placeholder={dict.citizen.fields.emailPh} />
          {errors.email && <span role="alert" className="mt-1 block text-[12px] text-red-600">{errors.email}</span>}
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{dict.citizen.fields.subject} *</span>
        <input className={input(errors.subject)} value={v.subject} onChange={(e) => setV({ ...v, subject: e.target.value })} placeholder={dict.citizen.fields.subjectPh} />
        {errors.subject && <span role="alert" className="mt-1 block text-[12px] text-red-600">{errors.subject}</span>}
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{dict.citizen.fields.message} *</span>
        <textarea rows={5} className={input(errors.message)} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} placeholder={dict.citizen.fields.messagePh} />
        {errors.message && <span role="alert" className="mt-1 block text-[12px] text-red-600">{errors.message}</span>}
      </label>
      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        {c.submit}
      </Button>
    </form>
  );
}

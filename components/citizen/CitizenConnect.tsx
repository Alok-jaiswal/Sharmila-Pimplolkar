"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  CheckCircle,
  ClipboardList,
  Lightbulb,
  CalendarCheck,
  MessageSquareHeart,
  Info,
  Phone,
  ShieldCheck,
  Bus,
  Droplets,
  Clock,
  ExternalLink,
  Loader2,
  Star,
  Upload,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { wardOptions, tmcContact } from "@/lib/data/profile";
import { normaliseDigits } from "@/lib/validate";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type Tab = "grievance" | "suggestion" | "appointment" | "feedback" | "info";
type Values = Record<string, string>;

const TABS: { key: Tab; icon: typeof ClipboardList }[] = [
  { key: "grievance", icon: ClipboardList },
  { key: "suggestion", icon: Lightbulb },
  { key: "appointment", icon: CalendarCheck },
  { key: "feedback", icon: MessageSquareHeart },
  { key: "info", icon: Info },
];

const CATEGORY_KEYS = ["water", "roads", "drainage", "waste", "streetlight", "gardens", "health", "encroachment", "property_tax", "other"] as const;

export default function CitizenConnect({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const c = dict.citizen;
  const [tab, setTab] = useState<Tab>("grievance");
  const reduce = useReducedMotion();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Tab;
    if (TABS.some((t) => t.key === hash)) setTab(hash);
    const onHash = () => {
      const h = window.location.hash.replace("#", "") as Tab;
      if (TABS.some((t) => t.key === h)) setTab(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const errMsg = (k: string) => (c.errors as Record<string, string>)[k] ?? (k === "message" ? c.errors.description : c.errors.required);

  return (
    <Container className="py-14 sm:py-16">
      {/* Notice */}
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
        <p className="text-[13.5px] leading-relaxed text-amber-900">{c.grievanceNote}</p>
      </motion.div>

      {/* Tabs */}
      <div role="tablist" aria-label={dict.nav.citizen} className="chip-scroll -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {TABS.map(({ key, icon: Icon }) => {
          const active = tab === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${key}`}
              id={`tab-${key}`}
              type="button"
              onClick={() => {
                setTab(key);
                history.replaceState(null, "", `#${key}`);
              }}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold ring-1 transition",
                active ? "bg-navy-900 text-white ring-navy-900 shadow-md" : "bg-white text-ink-600 ring-ink-200 hover:ring-navy-900/40 hover:text-navy-900",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {c.tabs[key]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              id={`panel-${tab}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-white p-6 ring-1 ring-ink-100 shadow-[0_24px_60px_-40px_rgba(11,31,63,0.35)] sm:p-8"
            >
              {tab === "grievance" && <GrievanceForm lang={lang} dict={dict} errMsg={errMsg} />}
              {tab === "suggestion" && <SimpleForm lang={lang} dict={dict} type="suggestion" title={c.tabs.suggestion} fields={["name", "email", "subject", "message"]} errMsg={errMsg} />}
              {tab === "appointment" && <SimpleForm lang={lang} dict={dict} type="appointment" title={c.tabs.appointment} fields={["name", "mobile", "email", "subject", "preferredDate", "preferredTime", "message"]} errMsg={errMsg} />}
              {tab === "feedback" && <SimpleForm lang={lang} dict={dict} type="feedback" title={c.tabs.feedback} fields={["name", "email", "rating", "subject", "message"]} errMsg={errMsg} />}
              {tab === "info" && <InfoPanel dict={dict} lang={lang} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Side panel */}
        <aside className="space-y-5">
          <div className="rounded-3xl bg-navy-900 p-6 text-white">
            <h3 className="font-display text-[20px] font-semibold">{c.infoTitle}</h3>
            <p className="mt-1 text-[12px] text-white/55">{c.infoNote}</p>
            <ul className="mt-5 space-y-3 text-[13.5px]">
              <InfoRow icon={Phone} label={c.helpline} value={tmcContact.helpline} href="tel:+912225331590" />
              <InfoRow icon={ShieldCheck} label={c.disaster} value={tmcContact.disasterCell} href="tel:1800222108" />
              <InfoRow icon={Bus} label={c.transport} value={tmcContact.transport} href="tel:1800229901" />
              <InfoRow icon={Droplets} label={c.waterBill} value={tmcContact.waterBill} />
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                <div>
                  <p className="text-white/55">{c.office}</p>
                  <p className="text-white">{c.officeHours}</p>
                </div>
              </li>
            </ul>
            <a
              href={tmcContact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[12.5px] font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
            >
              {c.officialSite}: {dict.contact.tmcSite}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
          <div className="rounded-3xl bg-cream-50 p-6 ring-1 ring-ink-100">
            <h3 className="font-display text-[18px] font-semibold text-navy-900">{dict.nav.works}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">{dict.works.attributionNote}</p>
            <Link href={`/${lang}/development-works`} className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-saffron-600 hover:text-saffron-700">
              {dict.common.viewAll} →
            </Link>
          </div>
        </aside>
      </div>
    </Container>
  );
}

function InfoRow({ icon: Icon, label, value, href }: { icon: typeof Phone; label: string; value: string; href?: string }) {
  const content = (
    <>
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
      <div>
        <p className="text-white/55">{label}</p>
        <p className="font-medium text-white" dir="ltr">
          {value}
        </p>
      </div>
    </>
  );
  return href ? (
    <li>
      <a href={href} className="flex gap-3 transition hover:text-saffron-300">
        {content}
      </a>
    </li>
  ) : (
    <li className="flex gap-3">{content}</li>
  );
}

/* ---------- shared field helpers ---------- */

function Field({ label, error, children, hint, required }: { label: string; error?: string; children: React.ReactNode; hint?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">
        {label}
        {required && <span className="text-saffron-600"> *</span>}
      </span>
      {children}
      {hint && !error && <span className="mt-1 block text-[11.5px] text-ink-400">{hint}</span>}
      {error && (
        <span role="alert" className="mt-1 block text-[12px] font-medium text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

const inputCls = (err?: string) =>
  cn(
    "w-full rounded-xl border bg-white px-3.5 py-2.5 text-[16px] text-navy-900 placeholder:text-ink-300 transition focus:outline-none focus:ring-2",
    err ? "border-red-400 focus:ring-red-200" : "border-ink-200 focus:border-saffron-500 focus:ring-saffron-200",
  );

type Err = (k: string) => string;

interface FormProps {
  lang: Locale;
  dict: Dictionary;
  errMsg: Err;
}

type SubmitState = { status: "idle" | "submitting" | "success" | "error" | "unavailable"; reference?: string; forwarded?: boolean };

/** Static builds have no API: submit to a form service when NEXT_PUBLIC_FORM_ENDPOINT is set, otherwise show a notice. */
const STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

function useSubmit(lang: Locale) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const submit = async (form: FormData) => {
    if (STATIC && !FORM_ENDPOINT) {
      setState({ status: "unavailable" });
      return;
    }
    setState({ status: "submitting" });
    form.set("lang", lang);
    try {
      const res = await fetch(STATIC ? FORM_ENDPOINT : "/api/citizen", {
        method: "POST",
        body: form,
        headers: STATIC ? { Accept: "application/json" } : undefined,
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; forwarded?: boolean };
      if (res.ok) setState({ status: "success", reference: STATIC ? undefined : json.reference, forwarded: STATIC ? false : json.forwarded });
      else setState({ status: "error" });
    } catch {
      setState({ status: "error" });
    }
  };
  return { state, submit, reset: () => setState({ status: "idle" }) };
}

function SuccessPanel({ state, dict, onAgain }: { state: SubmitState; dict: Dictionary; onAgain: () => void }) {
  const c = dict.citizen;
  const ref = state.reference ?? "";
  if (state.status === "unavailable") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center" role="status" aria-live="polite">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600 ring-8 ring-amber-50/60">
          <Info className="h-8 w-8" aria-hidden />
        </span>
        <h3 className="font-display mt-5 text-[22px] font-semibold text-navy-900">{dict.contact.officeTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-ink-500">{c.staticNotice}</p>
        <div className="mx-auto mt-5 inline-flex flex-col items-center gap-1 rounded-2xl bg-navy-900 px-6 py-4 text-white">
          <span className="text-[11px] uppercase tracking-[0.16em] text-gold-300">{c.helpline}</span>
          <a href="tel:+912225331590" className="font-mono text-[18px] tracking-wider" dir="ltr">{tmcContact.helpline}</a>
        </div>
      </motion.div>
    );
  }
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center" role="status" aria-live="polite">
      <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
        <CheckCircle2 className="h-8 w-8" aria-hidden />
      </span>
      <h3 className="font-display mt-5 text-[24px] font-semibold text-navy-900">{c.success.title}</h3>
      <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-ink-500">{ref ? c.success.text : c.success.textNoReference}</p>
      {ref && <div className="mx-auto mt-5 inline-flex flex-col items-center rounded-2xl bg-navy-900 px-6 py-4 text-white">
        <span className="text-[11px] uppercase tracking-[0.16em] text-gold-300">{c.success.reference}</span>
        <span className="mt-1 font-mono text-[20px] tracking-wider" dir="ltr">
          {ref}
        </span>
      </div>}
      {state.forwarded && <p className="mt-3 text-[12px] text-emerald-700">✓ {langForwarded(dict)}</p>}
      <div className="mt-6">
        <Button variant="secondary" onClick={onAgain}>
          {c.success.another}
        </Button>
      </div>
    </motion.div>
  );
}

function langForwarded(dict: Dictionary) {
  return dict.nav.home === "Home" ? "Also forwarded to the authorised grievance system." : "अधिकृत तक्रार व्यवस्थेकडेही पाठवले.";
}

function ErrorPanel({ dict }: { dict: Dictionary }) {
  return (
    <div role="alert" className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700 ring-1 ring-red-200">
      <AlertCircle className="h-4 w-4" aria-hidden />
      {dict.citizen.errors.submit}
    </div>
  );
}

/* ---------- Grievance ---------- */

function GrievanceForm({ lang, dict, errMsg }: FormProps) {
  const c = dict.citizen;
  const f = c.fields;
  const [v, setV] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { state, submit, reset } = useSubmit(lang);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!v.name || v.name.trim().length < 3) e.name = errMsg("name");
    const digits = normaliseDigits(v.mobile || "").replace(/\D/g, "");
    if (!digits) e.mobile = errMsg("required");
    else if (!/^[6-9]\d{9}$/.test(digits)) e.mobile = errMsg("mobile");
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = errMsg("email");
    if (!v.ward) e.ward = errMsg("ward");
    if (!v.category) e.category = errMsg("category");
    if (!v.description || v.description.trim().length < 20) e.description = errMsg("description");
    if (file && (file.size > 5 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp", "application/pdf"].includes(file.type))) e.attachment = errMsg("attachment");
    if (!v.consent) e.consent = errMsg("required");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const fd = new FormData();
    fd.set("type", "grievance");
    for (const k of ["name", "mobile", "email", "ward", "category"]) fd.set(k, v[k] || "");
    fd.set("message", v.description || "");
    if (file) fd.set("attachment", file);
    fd.set("consent", "1");
    await submit(fd);
  };

  if (state.status === "success" || state.status === "unavailable") return <SuccessPanel state={state} dict={dict} onAgain={() => { reset(); setV({}); setFile(null); }} />;
  if (STATIC && !FORM_ENDPOINT) return <SuccessPanel state={{ status: "unavailable" }} dict={dict} onAgain={() => undefined} />;

  return (
    <form onSubmit={onSubmit} noValidate>
      <h2 className="font-display text-[24px] font-semibold text-navy-900">{c.grievanceTitle}</h2>
      <p className="mt-1 text-[13.5px] text-ink-500">{c.grievanceNote}</p>
      {state.status === "error" && <div className="mt-4"><ErrorPanel dict={dict} /></div>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={f.name} required error={errors.name}>
          <input className={inputCls(errors.name)} value={v.name || ""} onChange={set("name")} placeholder={f.namePh} autoComplete="name" />
        </Field>
        <Field label={f.mobile} required error={errors.mobile}>
          <input className={inputCls(errors.mobile)} value={v.mobile || ""} onChange={set("mobile")} placeholder={f.mobilePh} inputMode="tel" autoComplete="tel" dir="ltr" />
        </Field>
        <Field label={f.email} error={errors.email}>
          <input className={inputCls(errors.email)} type="email" value={v.email || ""} onChange={set("email")} placeholder={f.emailPh} autoComplete="email" dir="ltr" />
        </Field>
        <Field label={f.ward} required error={errors.ward}>
          <select className={inputCls(errors.ward)} value={v.ward || ""} onChange={set("ward")}>
            <option value="">{f.wardPh}</option>
            {wardOptions.map((w) => (
              <option key={w.en} value={w[lang]}>
                {w[lang]}
              </option>
            ))}
          </select>
        </Field>
        <Field label={f.category} required error={errors.category}>
          <select className={inputCls(errors.category)} value={v.category || ""} onChange={set("category")}>
            <option value="">{f.categoryPh}</option>
            {CATEGORY_KEYS.map((k) => (
              <option key={k} value={k}>
                {c.categories[k]}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label={f.description} required error={errors.description}>
            <textarea rows={5} className={inputCls(errors.description)} value={v.description || ""} onChange={set("description")} placeholder={f.descriptionPh} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{f.attachment}</span>
          <input
            ref={fileRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            className="sr-only"
            id="grievance-attachment"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
          <div className={cn("flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition", errors.attachment ? "border-red-300 bg-red-50" : file ? "border-emerald-300 bg-emerald-50" : "border-ink-200 bg-cream-50 hover:border-saffron-400")}>
            {file ? (
              <>
                <CheckCircle className="h-6 w-6 text-emerald-600" aria-hidden />
                <p className="text-[13px] font-medium text-navy-900" dir="ltr">
                  {file.name} ({(file.size / 1024).toFixed(0)} KB)
                </p>
                <button type="button" onClick={() => { setFile(null); if (fileRef.current) fileRef.current.value = ""; }} className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline">
                  <X className="h-3 w-3" aria-hidden /> {dict.nav.close}
                </button>
              </>
            ) : (
              <>
                <Upload className="h-6 w-6 text-ink-400" aria-hidden />
                <label htmlFor="grievance-attachment" className="cursor-pointer text-[13px] font-semibold text-navy-900 hover:text-saffron-600">
                  {f.attachment}
                </label>
                <span className="text-[11.5px] text-ink-400">{f.attachmentHelp}</span>
              </>
            )}
          </div>
          {errors.attachment && <span role="alert" className="mt-1 block text-[12px] font-medium text-red-600">{errors.attachment}</span>}
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-600">
            <input type="checkbox" checked={!!v.consent} onChange={(e) => setV((s) => ({ ...s, consent: e.target.checked ? "1" : "" }))} className="mt-1 h-5 w-5 rounded border-ink-300 accent-saffron-500" />
            {f.consent}
          </label>
          {errors.consent && <span role="alert" className="mt-1 block text-[12px] font-medium text-red-600">{errors.consent}</span>}
        </div>
      </div>
      <div className="mt-7 flex justify-end">
        <Button type="submit" size="lg" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {dict.common.loading}
            </>
          ) : (
            <>
              {f.submit}
              <ClipboardList className="h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

/* ---------- Suggestion / Appointment / Feedback ---------- */

type SimpleType = "suggestion" | "appointment" | "feedback";
type SimpleField = "name" | "mobile" | "email" | "subject" | "message" | "preferredDate" | "preferredTime" | "rating";

function SimpleForm({ lang, dict, type, title, fields, errMsg }: FormProps & { type: SimpleType; title: string; fields: SimpleField[]; errMsg: Err }) {
  const c = dict.citizen;
  const f = c.fields;
  const [v, setV] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { state, submit, reset } = useSubmit(lang);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!v.name || v.name.trim().length < 3) e.name = errMsg("name");
    if (fields.includes("mobile")) {
      const digits = normaliseDigits(v.mobile || "").replace(/\D/g, "");
      if (!digits) e.mobile = errMsg("required");
      else if (!/^[6-9]\d{9}$/.test(digits)) e.mobile = errMsg("mobile");
    }
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = errMsg("email");
    if (fields.includes("subject") && !v.subject) e.subject = errMsg("subject");
    if (fields.includes("preferredDate") && !v.preferredDate) e.preferredDate = errMsg("required");
    if (!v.message || v.message.trim().length < 10) e.message = errMsg("message");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const fd = new FormData();
    fd.set("type", type);
    for (const k of ["name", "mobile", "email", "subject", "message", "preferredDate", "preferredTime", "rating"]) fd.set(k, v[k] || "");
    await submit(fd);
  };

  if (state.status === "success" || state.status === "unavailable") return <SuccessPanel state={state} dict={dict} onAgain={() => { reset(); setV({}); }} />;
  if (STATIC && !FORM_ENDPOINT) return <SuccessPanel state={{ status: "unavailable" }} dict={dict} onAgain={() => undefined} />;

  const labelFor = (k: SimpleField) =>
    k === "subject" && type === "appointment" ? f.purpose : k === "subject" && type === "suggestion" ? f.subject : (f as Record<string, string>)[k];

  return (
    <form onSubmit={onSubmit} noValidate>
      <h2 className="font-display text-[24px] font-semibold text-navy-900">{title}</h2>
      <p className="mt-1 text-[13.5px] text-ink-500">{dict.contact.formNote}</p>
      {state.status === "error" && <div className="mt-4"><ErrorPanel dict={dict} /></div>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.includes("rating") && (
          <div className="sm:col-span-2">
            <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{f.rating}</span>
            <div className="flex gap-1" role="radiogroup" aria-label={f.rating}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={Number(v.rating) === n} aria-label={`${n} / 5`} onClick={() => setV((s) => ({ ...s, rating: String(n) }))} className="rounded-md p-0.5 transition hover:scale-110">
                  <Star className={cn("h-7 w-7", Number(v.rating) >= n ? "fill-gold-500 text-gold-500" : "text-ink-300")} />
                </button>
              ))}
            </div>
          </div>
        )}
        {fields.map((k) => {
          if (k === "rating") return null;
          const err = errors[k];
          const required = k === "name" || k === "mobile" || (k === "subject" && type !== "feedback") || k === "preferredDate" || k === "message";
          const span = k === "message" ? "sm:col-span-2" : "";
          return (
            <div key={k} className={span}>
              <Field label={labelFor(k)} required={required} error={err}>
                {k === "message" ? (
                  <textarea rows={5} className={inputCls(err)} value={v[k] || ""} onChange={set(k)} placeholder={f.messagePh} />
                ) : k === "preferredDate" ? (
                  <input type="date" className={inputCls(err)} value={v[k] || ""} onChange={set(k)} />
                ) : k === "preferredTime" ? (
                  <select className={inputCls(err)} value={v[k] || ""} onChange={set(k)}>
                    <option value="">—</option>
                    {(lang === "mr" ? ["सकाळी १०:०० – १२:००", "दुपारी १२:०० – २:००", "संध्याकाळी २:०० – ४:००"] : ["10:00 AM – 12:00 PM", "12:00 PM – 2:00 PM", "2:00 PM – 4:00 PM"]).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input className={inputCls(err)} type={k === "email" ? "email" : "text"} inputMode={k === "mobile" ? "tel" : undefined} value={v[k] || ""} onChange={set(k)} placeholder={(f as Record<string, string>)[`${k}Ph`]} dir={k === "mobile" || k === "email" ? "ltr" : undefined} />
                )}
              </Field>
            </div>
          );
        })}
      </div>
      <div className="mt-7 flex justify-end">
        <Button type="submit" size="lg" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {dict.common.loading}
            </>
          ) : (
            f.submit
          )}
        </Button>
      </div>
    </form>
  );
}

/* ---------- Info ---------- */

function InfoPanel({ dict, lang }: { lang: Locale; dict: Dictionary }) {
  const c = dict.citizen;
  return (
    <div>
      <h2 className="font-display text-[24px] font-semibold text-navy-900">{c.infoTitle}</h2>
      <p className="mt-1 text-[13.5px] text-ink-500">{c.infoNote}</p>
      <ul className="mt-6 divide-y divide-ink-100 rounded-2xl ring-1 ring-ink-100">
        {[
          { icon: Phone, label: c.helpline, value: tmcContact.helpline, href: "tel:+912225331590" },
          { icon: ShieldCheck, label: c.disaster, value: tmcContact.disasterCell, href: "tel:1800222108" },
          { icon: Bus, label: c.transport, value: tmcContact.transport, href: "tel:1800229901" },
          { icon: Droplets, label: c.waterBill, value: tmcContact.waterBill },
        ].map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex items-center gap-4 px-5 py-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] text-ink-400">{label}</p>
              {href ? (
                <a href={href} className="block truncate text-[15px] font-semibold text-navy-900 hover:text-saffron-600" dir="ltr">
                  {value}
                </a>
              ) : (
                <p className="truncate text-[15px] font-semibold text-navy-900" dir="ltr">
                  {value}
                </p>
              )}
            </div>
          </li>
        ))}
        <li className="flex items-start gap-4 px-5 py-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
            <Clock className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[12px] text-ink-400">{c.office}</p>
            <p className="text-[14px] font-medium text-navy-900">{c.officeHours}</p>
          </div>
        </li>
      </ul>
      <a
        href={tmcContact.website}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-navy-800"
      >
        {c.officialSite}: {dict.contact.tmcSite}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      </a>
      <p className="mt-6 text-[12px] text-ink-400">{lang === "mr" ? "अधिकृत तक्रार व्यवस्थेसाठी महानगरपालिकेच्या संकेतस्थळाला भेट द्या." : "For the official grievance system, visit the Municipal Corporation website."}</p>
    </div>
  );
}

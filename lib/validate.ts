/** Field-level validation returning message *keys* so the client can localise them. */
export type ErrorKey = "required" | "name" | "mobile" | "email" | "ward" | "category" | "description" | "attachment" | "subject" | "message" | "date";
export type FieldErrors = Record<string, ErrorKey>;

export const ALLOWED_ATTACHMENT_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

const MOBILE_RE = /^[6-9]\d{9}$/;
const DEVANAGARI_DIGITS = "०१२३४५६७८९";
/** Accept Devanagari or Arabic-Indic digits typed on Indic keyboards. */
export const normaliseDigits = (v: string) => v.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d))).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
const digitsOf = (v?: string) => normaliseDigits(v || "").replace(/\D/g, "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type CitizenPayload = {
  type: "grievance" | "suggestion" | "appointment" | "feedback" | "contact";
  name: string;
  mobile?: string;
  email?: string;
  ward?: string;
  category?: string;
  subject?: string;
  message: string;
  preferredDate?: string;
  preferredTime?: string;
  rating?: string;
  consent?: string;
  lang?: string;
};

export function validateCitizen(p: CitizenPayload): FieldErrors {
  const e: FieldErrors = {};
  if (!p.name || p.name.trim().length < 3) e.name = "name";
  if (!p.message || p.message.trim().length < 10) e.message = "message";

  if (p.type === "grievance") {
    const digits = digitsOf(p.mobile);
    if (!digits) e.mobile = "required";
    else if (!MOBILE_RE.test(digits)) e.mobile = "mobile";
    if (p.email && !EMAIL_RE.test(p.email)) e.email = "email";
    if (!p.ward) e.ward = "ward";
    if (!p.category) e.category = "category";
    if (p.message.trim().length < 20) e.message = "description";
  }
  if (p.type === "suggestion" || p.type === "contact") {
    if (p.email && !EMAIL_RE.test(p.email)) e.email = "email";
    if (p.type === "contact" && !p.email) e.email = "required";
    if (!p.subject) e.subject = "subject";
  }
  if (p.type === "appointment") {
    const digits = digitsOf(p.mobile);
    if (!digits || !MOBILE_RE.test(digits)) e.mobile = "mobile";
    if (p.email && !EMAIL_RE.test(p.email)) e.email = "email";
    if (!p.subject) e.subject = "subject";
    if (!p.preferredDate) e.date = "date";
  }
  if (p.type === "feedback") {
    if (p.email && !EMAIL_RE.test(p.email)) e.email = "email";
    if (!p.subject) e.subject = "required";
  }
  return e;
}

export function validateAttachment(file: File | null): ErrorKey | null {
  if (!file) return null;
  if (file.size === 0) return "attachment";
  if (file.size > MAX_ATTACHMENT_BYTES) return "attachment";
  if (!ALLOWED_ATTACHMENT_TYPES.includes(file.type)) return "attachment";
  return null;
}

export function sanitizeFilename(name: string): string {
  const base = name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
  return base || "attachment";
}

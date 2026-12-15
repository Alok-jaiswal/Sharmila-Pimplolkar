import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { mutateDb, makeReference, UPLOAD_DIR, type Submission, type SubmissionType } from "@/lib/store";
import { validateCitizen, validateAttachment, sanitizeFilename, type CitizenPayload } from "@/lib/validate";

export const runtime = "nodejs";

/**
 * Public endpoint for Citizen Connect / Contact forms.
 * Stores the submission (and any attachment) in the site's own store and returns a
 * reference number. If an authorised grievance API is configured (GRIEVANCE_API_URL +
 * GRIEVANCE_API_KEY), grievances are forwarded there as well — see forwardToGrievanceApi().
 */
export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, errors: { _form: "submit" } }, { status: 400 });
  }

  const payload: CitizenPayload = {
    type: (String(form.get("type") || "grievance") as SubmissionType),
    name: String(form.get("name") || ""),
    mobile: String(form.get("mobile") || ""),
    email: String(form.get("email") || ""),
    ward: String(form.get("ward") || ""),
    category: String(form.get("category") || ""),
    subject: String(form.get("subject") || ""),
    message: String(form.get("message") || ""),
    preferredDate: String(form.get("preferredDate") || ""),
    preferredTime: String(form.get("preferredTime") || ""),
    rating: String(form.get("rating") || ""),
    consent: String(form.get("consent") || ""),
    lang: String(form.get("lang") || "mr"),
  };

  const errors = validateCitizen(payload);
  const file = form.get("attachment");
  const attachmentError = validateAttachment(file instanceof File ? file : null);
  if (attachmentError) errors.attachment = attachmentError;
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  let stored: Submission["attachment"];
  if (file instanceof File) {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const storedName = `${Date.now()}-${sanitizeFilename(file.name)}`;
    await fs.writeFile(path.join(UPLOAD_DIR, storedName), Buffer.from(await file.arrayBuffer()));
    stored = { filename: file.name, storedName, size: file.size, mime: file.type };
  }

  const reference = makeReference();
  const submission: Submission = {
    id: reference,
    reference,
    type: payload.type,
    name: payload.name.trim(),
    mobile: payload.mobile || undefined,
    email: payload.email || undefined,
    ward: payload.ward || undefined,
    category: payload.category || undefined,
    subject: payload.subject || undefined,
    message: payload.message.trim(),
    preferredDate: payload.preferredDate || undefined,
    preferredTime: payload.preferredTime || undefined,
    rating: payload.rating ? Number(payload.rating) : undefined,
    attachment: stored,
    status: "new",
    createdAt: new Date().toISOString(),
    lang: payload.lang === "en" ? "en" : "mr",
  };

  await mutateDb((db) => {
    db.submissions.unshift(submission);
  });

  // Integration point for the authorised grievance management system
  const forwarded = payload.type === "grievance" ? await forwardToGrievanceApi(submission) : false;

  return NextResponse.json({ ok: true, reference, forwarded }, { status: 201 });
}

/**
 * Forward a grievance to an authorised grievance-management API when configured.
 * Replace the payload mapping with the vendor's schema. Failures never block the
 * local record — the submission remains stored and visible in the admin panel.
 */
async function forwardToGrievanceApi(s: Submission): Promise<boolean> {
  const url = process.env.GRIEVANCE_API_URL;
  const key = process.env.GRIEVANCE_API_KEY;
  if (!url || !key) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({
        reference: s.reference,
        citizenName: s.name,
        mobile: s.mobile,
        email: s.email,
        ward: s.ward,
        category: s.category,
        description: s.message,
        receivedAt: s.createdAt,
      }),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

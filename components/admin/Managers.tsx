"use client";

import ContentManager, { type FieldDef } from "@/components/admin/ContentManager";
import type { SessionUser } from "@/lib/auth";

/* Field schemas live in this client module so the server pages never pass functions across the boundary. */

const STATUS = [
  { value: "announced", label: "Announced" },
  { value: "approved", label: "Approved" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

const NEWS_FIELDS: FieldDef[] = [
  { key: "title", label: "Headline", type: "bi" },
  { key: "summary", label: "Summary", type: "bi-area" },
  { key: "publication", label: "Publication", type: "text" },
  { key: "publicationLanguage", label: "Publication language", type: "select", options: [{ value: "mr", label: "Marathi" }, { value: "en", label: "English" }] },
  { key: "date", label: "Date", type: "date" },
  { key: "url", label: "Original article URL", type: "text" },
  { key: "category", label: "Category", type: "select", options: [
    { value: "civic", label: "Civic / Mayor's office" }, { value: "water", label: "Water" }, { value: "sanitation", label: "Sanitation" }, { value: "health", label: "Health" }, { value: "women", label: "Women" }, { value: "infrastructure", label: "Infrastructure" }, { value: "monsoon", label: "Monsoon" }, { value: "cultural", label: "Cultural" }, { value: "disability", label: "Disability welfare" }, { value: "roads", label: "Roads" },
  ] },
  { key: "image", label: "Thumbnail (optional)", type: "image" },
  { key: "imageAlt", label: "Alt text", type: "bi" },
];

const EVENT_FIELDS: FieldDef[] = [
  { key: "title", label: "Title", type: "bi" },
  { key: "description", label: "Description", type: "bi-area" },
  { key: "type", label: "Type", type: "select", options: [
    { value: "public_meeting", label: "Public meeting" }, { value: "inspection", label: "Site inspection" }, { value: "inauguration", label: "Inauguration" }, { value: "social", label: "Social initiative" }, { value: "cultural", label: "Cultural programme" }, { value: "review", label: "Review meeting" }, { value: "civic", label: "Civic function" },
  ] },
  { key: "status", label: "Status", type: "select", options: [{ value: "upcoming", label: "Upcoming" }, { value: "past", label: "Past" }] },
  { key: "date", label: "Start date", type: "date" },
  { key: "endDate", label: "End date (optional)", type: "date" },
  { key: "time", label: "Time", type: "bi" },
  { key: "venue", label: "Venue", type: "bi" },
  { key: "organiser", label: "Organiser", type: "bi" },
  { key: "image", label: "Photograph", type: "image" },
  { key: "imageCredit", label: "Photo credit", type: "bi" },
  { key: "source.url", label: "Source URL", type: "text" },
  { key: "source.label", label: "Source label", type: "text" },
];

const WORK_FIELDS: FieldDef[] = [
  { key: "title", label: "Title", type: "bi" },
  { key: "summary", label: "Summary", type: "bi-area" },
  { key: "role", label: "Mayor's role (what she actually did)", type: "bi-area" },
  { key: "status", label: "Status", type: "select", options: STATUS },
  { key: "date", label: "Date", type: "date" },
  { key: "category", label: "Category", type: "select", options: [
    { value: "sanitation", label: "Sanitation" }, { value: "health", label: "Health" }, { value: "monsoon", label: "Monsoon" }, { value: "disability", label: "Disability welfare" }, { value: "infrastructure", label: "Infrastructure" }, { value: "roads", label: "Roads" }, { value: "water", label: "Water" },
  ] },
  { key: "location", label: "Location", type: "bi" },
  { key: "image", label: "Photograph", type: "image" },
  { key: "imageAlt", label: "Alt text", type: "bi" },
  { key: "imageCredit", label: "Photo credit", type: "bi" },
];

const CATS = ["public-meetings", "development-works", "site-inspections", "social-activities", "womens-empowerment", "public-events", "inaugurations", "government-meetings", "cultural-programmes", "media-coverage"];

const GALLERY_FIELDS: FieldDef[] = [
  { key: "src", label: "Photograph", type: "image" },
  { key: "title", label: "Title", type: "bi" },
  { key: "caption", label: "Caption", type: "bi-area" },
  { key: "date", label: "Date (only if verified)", type: "date" },
  { key: "location", label: "Location (only if verified)", type: "bi" },
  { key: "credit", label: "Photo credit / source", type: "bi" },
  { key: "source.url", label: "Source URL", type: "text" },
  { key: "source.label", label: "Source label", type: "text" },
  { key: "categories", label: "Categories", type: "multiselect", options: CATS.map((c) => ({ value: c, label: c.replace(/-/g, " ") })) },
  { key: "ratio", label: "Aspect ratio (w/h, e.g. 1.78)", type: "number" },
];

const title = (i: Record<string, unknown>) => (i.title as { mr?: string } | undefined)?.mr ?? "";

export function NewsManager({ user }: { user: SessionUser }) {
  return (
    <ContentManager
      collection="news"
      title="News & Media"
      description="Every item must link to the original publication. Do not invent headlines or dates."
      fields={NEWS_FIELDS}
      titleKey={title}
      subtitleKey={(i) => `${String(i.publication ?? "")} · ${String(i.date ?? "")}`}
      template={() => ({ title: { mr: "", en: "" }, summary: { mr: "", en: "" }, publication: "", publicationLanguage: "en", date: new Date().toISOString().slice(0, 10), url: "", category: "civic" })}
      user={user}
    />
  );
}

export function EventsManager({ user }: { user: SessionUser }) {
  return (
    <ContentManager
      collection="events"
      title="Events & Public Programmes"
      description="Only add upcoming programmes once they are officially announced."
      fields={EVENT_FIELDS}
      titleKey={title}
      subtitleKey={(i) => `${String(i.status ?? "")} · ${String(i.date ?? "")}`}
      template={() => ({ title: { mr: "", en: "" }, description: { mr: "", en: "" }, type: "civic", status: "upcoming", date: new Date().toISOString().slice(0, 10), venue: { mr: "", en: "" }, organiser: { mr: "", en: "" }, imageAlt: { mr: "", en: "" } })}
      user={user}
    />
  );
}

export function WorksManager({ user }: { user: SessionUser }) {
  return (
    <ContentManager
      collection="works"
      title="Development Works"
      description="Each item must show the correct status. Do not present approved or announced projects as completed."
      fields={WORK_FIELDS}
      titleKey={title}
      subtitleKey={(i) => `${String(i.status ?? "")} · ${String(i.date ?? "")}`}
      template={() => ({ title: { mr: "", en: "" }, summary: { mr: "", en: "" }, role: { mr: "", en: "" }, status: "announced", date: new Date().toISOString().slice(0, 10), category: "infrastructure", location: { mr: "", en: "" }, image: "", imageAlt: { mr: "", en: "" }, imageCredit: { mr: "", en: "" }, keyPoints: [{ mr: "", en: "" }], sources: [], slug: `work-${Date.now()}` })}
      user={user}
    />
  );
}

export function GalleryManager({ user }: { user: SessionUser }) {
  return (
    <ContentManager
      collection="gallery"
      title="Photo Gallery"
      description="Use authentic photographs only, with the photographer or publication credited. Never upload AI-generated or unrelated images."
      fields={GALLERY_FIELDS}
      titleKey={title}
      subtitleKey={(i) => `${String(i.date ?? "")} ${String((i.credit as { en?: string } | undefined)?.en ?? "")}`}
      template={() => ({ src: "", ratio: 1.5, title: { mr: "", en: "" }, caption: { mr: "", en: "" }, location: { mr: "", en: "" }, credit: { mr: "", en: "" }, categories: [], featured: false })}
      user={user}
    />
  );
}

# सौ. शर्मिला पिंपळोलकर — महापौर, ठाणे महानगरपालिका | Official-style public information website

A premium, Marathi-first (English secondary), fully responsive public-leadership website for **Smt. Sharmila Pimplolkar, Mayor of Thane Municipal Corporation**, built with Next.js 15, TypeScript, Tailwind CSS v4 and Framer Motion.

> **Status of the site:** an **independent public information website**. It is not the official website of the Thane Municipal Corporation or the Government of Maharashtra and claims no government endorsement. See `/disclaimer`.

## Deployment

### Frontend-only (static) — recommended for free hosting

```bash
npm run export:static   # writes the static site to ./out
```

The export pre-renders every public page in both languages, keeps the gallery/lightbox, navigation and language memory, and emits `sitemap.xml`, `robots.txt` and `og.png`. It contains **no server code**: the admin panel and API are excluded, and the Citizen Connect / Contact forms show an honest "not available on the static version" notice with the official TMC helplines. To receive submissions on a static host, set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service (Formspree, Getform, Basin…) before building.

**Render Static Site:** the repository's `render.yaml` is a Blueprint for this mode — build command `npm install && npm run export:static`, publish directory `out`. Create it with *New → Blueprint* and connect the repository.

### Full application (server)

Deploy with `npm run build` + `npm run start` (e.g. Render Web Service — see `render.web-service.yaml`). This keeps the admin panel, content editing, image uploads and the citizen submission store. Note that ephemeral filesystems reset stored submissions on restart; connect a database via `lib/store.ts` for persistence.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000  (redirects / -> /mr)
npm run build && npm run start   # production
npm run typecheck
```

| Path | What |
|---|---|
| `/mr` | Marathi site (default) |
| `/en` | English site |
| `/admin` | Admin panel (login required) |
| `/sitemap.xml`, `/robots.txt`, `/og` | SEO assets |

### Admin accounts (demo)

| Role | Username | Password | Access |
|---|---|---|---|
| Administrator | `admin` | `admin123` | Everything, including citizen submissions and delete |
| Editor | `editor` | `editor123` | Create/edit news, events, development works, gallery |

Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `EDITOR_USERNAME`, `EDITOR_PASSWORD` and `SESSION_SECRET` in production — the login page shows a warning while demo credentials are in use.

## Architecture

```
app/
  [lang]/                 Marathi/English pages (lang = mr | en)
    page.tsx              Home: hero, introduction, 8 focus areas, latest activities, vision (priorities vs verified), CTA
    about/                Biography (verified facts only), timeline, municipal leadership, philosophy
    development-works/    7 initiatives with Announced/Approved/Ongoing/Completed status + Mayor's actual role + sources
    vision/               10 vision areas, explicitly labelled as priorities, not executed projects
    gallery/              Masonry gallery, 10 category filters, lightbox, captions, dates, locations, credits
    news/                 19 sourced news items, publication filter, links to originals
    events/               Past programmes (verified); upcoming section shows a notice until announced
    citizen-connect/      Grievance / suggestion / appointment / feedback forms + TMC citizen helplines
    contact/              Mayor's Office (TMC HQ), map, contact form, verified official links
    privacy/, disclaimer/ Legal pages
  admin/                  Role-based admin panel (own root layout)
  api/citizen/            Public form endpoint (multipart, validated, stores to DB, forwards if configured)
  api/admin/*             Login/session, content CRUD, submissions, attachments
  api/uploads/*           Admin image upload + public serving
  sitemap.ts, robots.ts, og/route.tsx
components/               Header/Footer, home sections, gallery, forms, admin, UI primitives
lib/
  i18n/                   Locale config, Devanagari date formatting, full mr/en dictionary (type-checked mirror)
  data/                   Verified content: works, news, events, gallery, vision, focus, profile
  store.ts                JSON persistence layer (single integration point for a CMS/database)
  auth.ts                 Signed-cookie sessions, roles
  validate.ts             Field validation with localisable message keys
  seo.ts                  Metadata/hreflang/JSON-LD builders
docs/CONTENT-APPROVAL.md  Source register, image credits, pending approvals
data/store/               Runtime JSON DB + uploads (git-ignored, auto-seeded on first run)
public/images/photos/     Authentic photographs with credits
```

### Content management

All news, events, development works and gallery items live in `data/store/db.json` (seeded from `lib/data/*` on first run). The admin panel edits them through `/api/admin/content/[collection]`, and the public pages read from the store with `force-dynamic`, so changes go live immediately. To use a real CMS or database, replace `readDb`/`writeDb` in `lib/store.ts`.

### Citizen submissions

- `POST /api/citizen` (multipart) validates each form type, stores the submission (and attachment under `data/store/uploads`) and returns a reference such as `CC-20261215-7F3A`.
- The UI states clearly that this is **not** the TMC's official grievance system and links the official TMC helplines. No fake tracking is shown.
- **Integration point:** set `GRIEVANCE_API_URL` and `GRIEVANCE_API_KEY` to forward grievances to an authorised grievance-management API (see `forwardToGrievanceApi`). Failures never block the local record.
- Submissions and attachments are visible to administrators only; editors receive 403.

### Photography policy

Only authentic photographs of the Mayor from published coverage and TMC's official X account are used, each credited. Thane city ambience photographs are CC0 / CC BY-SA from Wikimedia Commons. No AI-generated or unrelated stock images of the Mayor are used. See `docs/CONTENT-APPROVAL.md` for the credit register.

### Performance & SEO

- Next/Image with AVIF/WebP, lazy loading, explicit sizes; sticky header, mobile menu and gallery are touch-friendly; no horizontal scroll.
- Unique titles/descriptions per language, hreflang alternates, canonical URLs, Open Graph (`/og` dynamic 1200×630 card), Twitter cards, `Person` and `BreadcrumbList` JSON-LD, XML sitemap (both languages), robots.txt.
- `NEXT_PUBLIC_SITE_URL` sets the canonical origin (default `https://www.sharmilapimplolkar.in`).

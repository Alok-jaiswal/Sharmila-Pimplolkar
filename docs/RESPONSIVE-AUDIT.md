# Responsive audit

**Method.** Headless Chromium (Playwright) loaded every public page in both languages plus the admin panel at 13 viewports and measured, per page: horizontal overflow (document width vs. viewport, with the offending elements listed), broken images, console/page errors, interactive elements smaller than 40×40px, form controls with a font size under 16px (iOS Safari auto-zooms on focus), and text under 11px. Visual screenshots were then reviewed at the smallest and largest sizes. Final run: **260 page loads, 0 issues.**

| Viewport | Size (px) | Devices represented | Result |
|---|---|---|---|
| Small phone | 320 × 568 | iPhone SE (1st gen), small Android | Pass |
| Android | 360 × 740 | Galaxy / Pixel mid-size | Pass |
| iPhone SE | 375 × 667 | iPhone SE 2/3 | Pass |
| iPhone 14/15 | 390 × 844 | iPhone 13–16 | Pass |
| Pixel / iPhone 11 | 414 × 896 | Pixel 7, iPhone 11 | Pass |
| Pro Max | 430 × 932 | iPhone Pro Max | Pass |
| Phone landscape | 640 × 360 | Any phone rotated (also ≈ 200% zoom on desktop) | Pass |
| iPad portrait | 768 × 1024 | iPad mini / classic | Pass |
| iPad Air portrait | 834 × 1194 | iPad Air / Pro 11" | Pass |
| iPad landscape | 1024 × 768 | iPad landscape | Pass |
| Laptop | 1280 × 720 | 13" laptops | Pass |
| Desktop | 1440 × 900 | Standard desktop | Pass |
| Full HD | 1920 × 1080 | Large monitors | Pass |

Pages covered: Home, About, Development Works, Vision, Gallery, News, Events, Citizen Connect, Contact, Privacy, Disclaimer (Marathi); Home, About, Development Works, Gallery, News, Events, Citizen Connect, Contact (English); Admin login, Dashboard, News, Events, Development Works, Gallery and Submissions managers.

## Issues found and fixed

| # | Issue | Where | Fix |
|---|---|---|---|
| 1 | Header overflowed horizontally on phones ≤ 375px: brand name forced to one line + text label on the language switcher did not fit beside the menu button | All pages | Language switcher is a 44×44 icon button on small screens (text label returns on tablets/desktops); brand name may wrap and the right-hand group no longer shrinks |
| 2 | Form controls used 14.5px text, below the 16px threshold that prevents iOS Safari from zooming the page on focus | Citizen Connect, Contact, Admin login | All inputs, selects and textareas use 16px text |
| 3 | Footer text links were ~16–20px tall (under the 24px touch-target minimum) | Footer | Footer links are at least 24px tall |
| 4 | Some photo credits and badges rendered at 10–10.5px | Hero, cards, page heroes, events, about, vision | Minimum text size raised to 11px |
| 5 | Admin dashboard's own header row was hidden under the fixed mobile menu bar | Admin (phone) | Content column is offset below the fixed bar |
| 6 | Admin content lists expanded to the width of the longest unbroken headline, causing 848px-wide overflow | Admin managers (phone) | Grid children constrained with `min-w-0`; list items truncate |
| 7 | Admin content pages crashed ("Functions cannot be passed to Client Components") | Admin → News / Events / Works / Gallery | Field schemas moved into client-side manager components |
| 8 | English navigation (nine items) wrapped or overflowed between 1280 and 1440px | Header | Full desktop navigation appears from 1536px; the slide-in menu is used below that |

## Behaviour verified

- No horizontal scrolling at any tested width in either language; decorative elements are clipped by their sections.
- Images use `object-cover` with explicit crop positions; no distortion on phones, tablets or desktops.
- Gallery switches to a single column on phones and two on tablets; the lightbox stacks image and caption on phones and supports keyboard navigation on desktops.
- Forms stack to one column on phones; validation messages, the attachment picker and the success panel fit at 320px.
- The sticky header, mobile slide-in menu, language switcher (which keeps the current page) and tap-to-call helplines are touch-friendly.
- Footer columns stack on phones and tablets and expand to four columns on desktops.
- Admin panel: sidebar collapses to a menu bar on phones; dashboards, lists, editors and the submissions table adapt to a single column with internal horizontal scrolling where needed.

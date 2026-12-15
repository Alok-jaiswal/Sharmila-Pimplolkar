export type Bilingual = { mr: string; en: string };

export type WorkStatus = "announced" | "approved" | "ongoing" | "completed";

export interface Work {
  id: string;
  slug: string;
  title: Bilingual;
  summary: Bilingual;
  /** What the Mayor's role was — kept honest and specific */
  role: Bilingual;
  status: WorkStatus;
  date: string; // ISO date of the reported event
  dateLabel?: Bilingual; // optional override e.g. "फेब्रुवारी २०२६"
  location: Bilingual;
  image: string;
  imageAlt: Bilingual;
  imageCredit: Bilingual;
  keyPoints: Bilingual[];
  sources: { label: string; url: string }[];
  category: "sanitation" | "health" | "monsoon" | "disability" | "infrastructure" | "roads" | "water";
}

export interface NewsItem {
  id: string;
  title: Bilingual;
  summary: Bilingual;
  publication: string;
  publicationLanguage: "mr" | "en";
  date: string;
  url: string;
  image?: string;
  imageAlt?: Bilingual;
  category: string;
}

export type EventType =
  | "public_meeting"
  | "inspection"
  | "inauguration"
  | "social"
  | "cultural"
  | "review"
  | "civic";

export interface EventItem {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: string;
  endDate?: string;
  time?: Bilingual;
  venue: Bilingual;
  organiser: Bilingual;
  type: EventType;
  image?: string;
  imageAlt?: Bilingual;
  imageCredit?: Bilingual;
  source?: { label: string; url: string };
  status: "upcoming" | "past";
}

export type GalleryCategory =
  | "public-meetings"
  | "development-works"
  | "site-inspections"
  | "social-activities"
  | "womens-empowerment"
  | "public-events"
  | "inaugurations"
  | "government-meetings"
  | "cultural-programmes"
  | "media-coverage";

export interface GalleryPhoto {
  id: string;
  src: string;
  /** Intrinsic aspect ratio (width / height) for the masonry layout */
  ratio: number;
  title: Bilingual;
  caption: Bilingual;
  date?: string;
  location?: Bilingual;
  credit: Bilingual;
  source?: { label: string; url: string };
  categories: GalleryCategory[];
  featured?: boolean;
}

export interface VisionArea {
  id: string;
  title: Bilingual;
  text: Bilingual;
  points: Bilingual[];
  image?: string;
  imageAlt?: Bilingual;
  imageCredit?: Bilingual;
  icon: string; // icon key resolved in the component
}

export interface FocusArea {
  id: string;
  title: Bilingual;
  text: Bilingual;
  image: string;
  imageAlt: Bilingual;
  imageCredit: Bilingual;
  icon: string;
  href: string;
}

export interface TimelineItem {
  date: string;
  dateLabel: Bilingual;
  title: Bilingual;
  text: Bilingual;
}

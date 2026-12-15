import {
  Building2,
  Leaf,
  HeartHandshake,
  HeartPulse,
  BookOpen,
  Users,
  Globe2,
  Accessibility,
  Cpu,
  Route,
  Sparkles,
  Droplets,
  Waves,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  infrastructure: Building2,
  leaf: Leaf,
  women: HeartHandshake,
  heart: HeartPulse,
  book: BookOpen,
  users: Users,
  globe: Globe2,
  accessibility: Accessibility,
  smart: Cpu,
  roads: Route,
  clean: Sparkles,
  health: HeartPulse,
  water: Droplets,
  flood: Waves,
  inclusive: Accessibility,
  amenities: Building2,
  education: GraduationCap,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden />;
}

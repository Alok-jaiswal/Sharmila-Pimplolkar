import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "gold" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-saffron-500 text-white shadow-[0_10px_24px_-10px_rgba(244,130,31,0.8)] hover:bg-saffron-600 hover:shadow-[0_14px_28px_-10px_rgba(244,130,31,0.9)] hover:-translate-y-0.5",
  secondary: "bg-white text-navy-900 ring-1 ring-navy-900/15 hover:ring-navy-900/40 hover:bg-navy-50 hover:-translate-y-0.5",
  ghost: "text-navy-900 hover:bg-navy-50",
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 hover:-translate-y-0.5 shadow-[0_10px_24px_-10px_rgba(201,162,74,0.8)]",
  white: "bg-white/10 text-white ring-1 ring-white/40 backdrop-blur-sm hover:bg-white/20 hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  icon?: React.ReactNode;
}

export function ButtonLink({ href, children, variant = "primary", size = "md", className, external, icon }: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-y-0",
    variants[variant],
    sizes[size],
    className,
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      type={props.type ?? "button"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

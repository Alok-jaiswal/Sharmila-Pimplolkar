import type { SVGProps } from "react";

/** Brand mark: a gold sun rising over Thane's lakes — two navy waves beneath. */
export function BrandMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Sunrise over Thane's lakes" {...props}>
      <defs>
        <linearGradient id="bm-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9a3c" />
          <stop offset="100%" stopColor="#d9b85f" />
        </linearGradient>
        <linearGradient id="bm-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b1f3f" />
          <stop offset="100%" stopColor="#17356b" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22.5" fill="url(#bm-ring)" />
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="#d9b85f" strokeWidth="1.5" />
      <path d="M13 27a11 11 0 0 1 22 0z" fill="url(#bm-sun)" />
      <path d="M9 31c4-2.6 8-2.6 12 0s8 2.6 12 0 4-1.5 6-1" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M11 36c4-2.4 7.5-2.4 11 0s7 2.4 11 0" fill="none" stroke="#d9b85f" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

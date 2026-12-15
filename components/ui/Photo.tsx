import Image from "next/image";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  credit?: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  ratio?: string; // tailwind aspect utility e.g. "aspect-[4/3]"
  rounded?: string;
}

/** Next/Image with an optional small credit line in the corner. */
export function Photo({ src, alt, credit, caption, className, imgClassName, priority, sizes = "(max-width: 768px) 100vw, 50vw", ratio = "aspect-[4/3]", rounded = "rounded-2xl" }: Props) {
  return (
    <figure className={cn("group relative overflow-hidden", ratio, rounded, className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover transition duration-700 ease-out group-hover:scale-[1.04]", imgClassName)} />
      {credit && (
        <figcaption className="absolute bottom-0 right-0 rounded-tl-lg bg-navy-950/60 px-2 py-1 text-[11px] text-white/80 backdrop-blur-sm">
          {credit}
        </figcaption>
      )}
      {caption && <figcaption className="sr-only">{caption}</figcaption>}
    </figure>
  );
}

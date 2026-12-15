import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale } from "@/lib/i18n/config";

export default async function NotFound() {
  // The locale is not available here; render a bilingual page.
  const mr = getDictionary("mr");
  const en = getDictionary(defaultLocale);

  return (
    <section className="relative overflow-hidden bg-navy-950 py-28 text-white">
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-saffron-500/15 blur-3xl" aria-hidden />
      <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" aria-hidden />
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-[96px] font-semibold leading-none text-gradient-gold sm:text-[140px]">404</p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:text-left">
            <div>
              <h1 className="font-display text-[26px] font-semibold">{mr.notFound.title}</h1>
              <p className="mt-2 text-[14.5px] text-white/70">{mr.notFound.text}</p>
              <Link href="/mr" className="mt-5 inline-flex items-center gap-2 rounded-full bg-saffron-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-600">
                <Home className="h-4 w-4" aria-hidden />
                {mr.notFound.home}
              </Link>
            </div>
            <div className="border-t border-white/10 pt-8 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <h1 className="font-display text-[26px] font-semibold">{en.notFound.title}</h1>
              <p className="mt-2 text-[14.5px] text-white/70">{en.notFound.text}</p>
              <Link href="/en" className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
                <Search className="h-4 w-4" aria-hidden />
                {en.notFound.home}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

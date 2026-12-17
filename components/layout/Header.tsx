"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronRight, Phone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { navItems, tmcContact } from "@/lib/data/profile";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export default function Header({ lang, dict }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const rest = pathname.replace(/^\/(mr|en)\/?/, "").replace(/\/+$/, "");
    setActive(rest);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const hrefFor = (path: string) => `/${lang}${path ? `/${path}` : ""}`;
  const isActive = (path: string) => (path === "" ? active === "" : active === path || active.startsWith(`${path}/`));

  return (
    <>
      {/* Top strip */}
      <div className="hidden bg-navy-950 text-[12.5px] text-white/80 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 lg:px-8">
          <p className="truncate font-medium text-gold-300">{dict.meta.tagline}</p>
          <div className="flex items-center gap-4">
            <a href={`tel:${tmcContact.helpline.replace(/[^0-9]/g, "").slice(0, 11)}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              <span>{dict.citizen.helpline}: {tmcContact.helpline}</span>
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <LanguageSwitcher lang={dict.nav.language} />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <header
        className={`sticky top-0 z-50 border-b transition-[box-shadow,background-color,border-color] duration-300 ${scrolled ? "border-ink-100 bg-white/95 shadow-[0_8px_30px_-12px_rgba(11,31,63,0.25)] backdrop-blur-md" : "border-transparent bg-white"}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <Link href={hrefFor("")} className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={dict.nav.home}>
            <Image src="/images/logo.png" alt="शिवसेना" width={44} height={44} priority className="h-11 w-11 shrink-0 rounded-full object-cover" />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="font-display text-[14px] font-semibold leading-tight text-navy-900 sm:whitespace-nowrap sm:text-[18px] 2xl:text-[19px]">{dict.home.heroTitle}</span>
              <span className="hidden whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-saffron-600 sm:block sm:text-[11.5px]">{dict.common.mayor}</span>
            </span>
          </Link>

          <nav aria-label={dict.nav.menu} className="hidden items-center gap-0.5 2xl:flex">
            {navItems.map((item) => {
              const label = dict.nav[item.key];
              const activeCls = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={hrefFor(item.href)}
                  className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[12px] font-medium transition-colors ${item.href === "" ? "hidden 2xl:block" : ""} ${activeCls ? "text-navy-900" : "text-ink-600 hover:text-navy-900"}`}
                  aria-current={activeCls ? "page" : undefined}
                >
                  {label}
                  {activeCls && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-saffron-500" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={hrefFor("citizen-connect") + "#grievance"}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-saffron-500 px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(244,130,31,0.7)] transition hover:bg-saffron-600 md:inline-flex"
            >
              {dict.nav.grievance}
              <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
            <div className="2xl:hidden">
              <LanguageSwitcher lang={dict.nav.language} compact />
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-navy-900 transition hover:bg-ink-50 2xl:hidden"
              aria-label={dict.nav.menu}
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-0 z-[80] 2xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.menu}
          >
            <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <Image src="/images/logo.png" alt="शिवसेना" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
                  <span className="font-display text-base font-semibold text-navy-900">{dict.home.heroTitle}</span>
                </div>
                <button type="button" onClick={() => setOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink-50" aria-label={dict.nav.close}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label={dict.nav.menu}>
                <ul className="space-y-0.5">
                  {navItems.map((item, i) => {
                    const label = dict.nav[item.key];
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: reduce ? 0 : 0.04 * i + 0.1, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={hrefFor(item.href)}
                          className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-medium ${isActive(item.href) ? "bg-saffron-50 text-saffron-700" : "text-ink-700 hover:bg-ink-50"}`}
                        >
                          {label}
                          <ChevronRight className="h-4 w-4 opacity-50" aria-hidden />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-ink-100 px-5 py-5">
                <Link
                  href={hrefFor("citizen-connect") + "#grievance"}
                  className="flex items-center justify-center gap-2 rounded-full bg-saffron-500 px-4 py-3 text-sm font-semibold text-white"
                >
                  {dict.nav.grievance}
                </Link>
                <div className="flex items-center justify-between text-sm">
                  <LanguageSwitcher lang={dict.nav.language} />
                  <button type="button" onClick={() => router.push(hrefFor("contact"))} className="text-ink-500 hover:text-navy-900">
                    {dict.nav.office}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

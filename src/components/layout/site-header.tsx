"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { LanguageSwitch } from "./language-switch";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Header gains a soft shadow once the page moves under it (the content is now behind it).
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const home = localePath(locale);
  const links = [
    { href: localePath(locale, paths.services), label: dict.nav.services },
    { href: localePath(locale, paths.products), label: dict.nav.products },
    { href: localePath(locale, paths.about), label: dict.nav.about },
    { href: localePath(locale, paths.reviews), label: dict.nav.reviews },
    { href: localePath(locale, paths.contact), label: dict.nav.contact },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Move focus into the menu; give it back to the button when the menu closes.
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const button = menuButton.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus();
    };
  }, [open]);

  return (
    <header data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-40 border-b border-line bg-bg text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        {dict.nav.skip}
      </a>
      <div className="page-x grid h-[var(--header-h)] grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <Link href={home} className="inline-flex min-h-11 shrink-0 items-center justify-self-start" aria-label={`${site.name}, ${dict.nav.home}`}>
          <Logo tone="dark" className="h-9 w-auto md:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] font-medium text-ink">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className="nav-link relative inline-flex min-h-11 items-center transition-colors duration-150 hover:text-accent-ink aria-[current=page]:text-accent-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-2 md:gap-3">
          <LanguageSwitch locale={locale} className="hidden sm:flex" />
          <a href={site.contact.phoneHref} className="btn btn-gold !min-h-10 !px-4 text-sm">
            <PhoneIcon className="size-4" />
            <span className="hidden sm:inline">{site.contact.phoneDisplay}</span>
            <span className="sm:hidden">{dict.nav.call}</span>
          </a>
          <button
            type="button"
            ref={menuButton}
            className="grid size-11 place-items-center rounded-full text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            <span className="sr-only">{open ? dict.nav.close : dict.nav.menu}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-bg lg:hidden">
          <nav aria-label="Mobile" className="page-x flex flex-col gap-1 py-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="type-h3 border-b border-line py-4 text-ink aria-[current=page]:text-accent-ink"
              >
                {l.label}
              </Link>
            ))}
            <LanguageSwitch locale={locale} className="mt-6" />
          </nav>
        </div>
      )}
    </header>
  );
}

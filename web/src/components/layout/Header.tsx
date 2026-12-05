"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <header className={cn("sticky top-0 z-50 transition-[background-color,box-shadow] duration-300", scrolled || open ? "bg-bg/90 shadow-[0_1px_0_var(--line)] backdrop-blur-md" : "bg-transparent")}>
      <div className="container-page flex h-[76px] items-center gap-6 md:h-[92px]">
        <Link href="/" aria-label={`${site.name}, home`} className="text-[26px] font-black tracking-[-0.03em] text-ink">
          <span className="text-tomato">t</span>
          {site.wordmark.slice(1)}
          <span className="text-tomato">.</span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[13px] font-bold uppercase tracking-[0.14em] transition-colors",
                    isActive(item.href) ? "text-tomato" : "text-ink hover:text-tomato",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/contact/" className="btn btn-primary hidden min-h-11 px-5 md:inline-flex">
          Start a project
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="ml-auto flex min-h-11 items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="flex w-7 flex-col gap-[6px]">
            <span className={cn("h-[2px] bg-ink transition-transform", open && "translate-y-[4px] rotate-45")} />
            <span className={cn("h-[2px] bg-ink transition-transform", open && "-translate-y-[4px] -rotate-45")} />
          </span>
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-bg md:hidden">
        <nav aria-label="Mobile" className="container-page py-8">
          <ul className="space-y-1">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/resume/", label: "Résumé" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="font-display block py-2 text-[44px] leading-tight text-ink hover:text-tomato">
                  {item.label.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact/" onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
}

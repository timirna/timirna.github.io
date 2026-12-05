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
      <div className="container-page flex h-[72px] items-center gap-4 md:h-[84px]">
        <Link href="/" aria-label={`${site.name}, home`} className="font-display flex items-center gap-2 text-[26px] font-extrabold tracking-[-0.04em]">
          <span aria-hidden className="h-3 w-3 rounded-full bg-tomato" />
          {site.wordmark}
        </Link>

        <nav aria-label="Main" className="mx-auto hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-surface p-1.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                    isActive(item.href) ? "bg-ink text-white" : "text-ink hover:bg-bg",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/contact/" className="btn btn-primary ml-auto hidden min-h-11 px-5 text-[15px] md:ml-0 md:inline-flex">
          Start a project →
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="chip ml-auto min-h-11 px-4 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="space-y-1">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/resume/", label: "Résumé" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="font-display block py-2.5 text-3xl font-bold tracking-tight">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact/" onClick={() => setOpen(false)} className="btn btn-primary mt-5 w-full">
            Start a project →
          </Link>
        </nav>
      </div>
    </header>
  );
}

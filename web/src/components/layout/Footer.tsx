import Link from "next/link";
import { site } from "@/data/site";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/playground/", label: "Playground" },
  { href: "/about/", label: "About" },
  { href: "/resume/", label: "Résumé" },
  { href: "/contact/", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-28 border-t border-line">
      <div className="container-page grid gap-12 py-20 md:grid-cols-[1fr_1.6fr]">
        <p className="text-[13px] text-muted">
          © {new Date().getFullYear()} {site.name}
          <br />
          Dhaka · working worldwide
        </p>
        <div>
          <p className="text-lg font-bold text-ink">Say</p>
          <p className="h-display text-[clamp(4rem,10vw,8rem)]">hello</p>
          <p className="mt-6 max-w-lg text-body">Got a product, mascot or launch that should move? Send a short brief and I&apos;ll reply with a plan and a fixed quote.</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-xl font-medium text-ink underline decoration-tomato decoration-2 underline-offset-[6px] hover:text-tomato">
            {site.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[13px] font-bold uppercase tracking-[0.12em]">
            {site.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-tomato">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-wrap justify-between gap-2 border-t border-line py-6 text-[13px] text-muted">
        <span>{site.role}</span>
        <span>
          {site.rating}★ from {site.reviews} client reviews
        </span>
      </div>
    </footer>
  );
}

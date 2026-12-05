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
    <footer className="mt-24 bg-ink text-[#f5efe6]">
      <div className="container-page grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.04em]">
            Got something
            <br />
            that should move?
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-lg underline decoration-tomato decoration-2 underline-offset-4 hover:text-white">
            {site.email}
          </a>
        </div>
        <ul className="space-y-2 text-[15px]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-[#cfc6b8] hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-[15px]">
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[#cfc6b8] hover:text-white">
                {s.label} ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-page flex flex-wrap justify-between gap-2 border-t border-white/10 py-6 text-[13px] text-[#9a9186]">
        <span>
          © {new Date().getFullYear()} {site.name} · Dhaka, working worldwide
        </span>
        <span>
          {site.rating}★ from {site.reviews} client reviews
        </span>
      </div>
    </footer>
  );
}

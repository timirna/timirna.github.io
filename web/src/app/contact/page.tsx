import type { Metadata } from "next";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Start a motion project with Timir: Rive mascots, Lottie, UI motion and product films.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="container-page pb-8 pt-8 md:pt-14">
      <p className="eyebrow mb-6">Start a project</p>
      <h1 className="h-display text-[clamp(4.5rem,13vw,11rem)]">contact</h1>
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <div className="card border-tomato p-7">
            <p className="text-lg font-bold text-ink">What to send</p>
            <ul className="mt-4 space-y-2 text-[15px] text-body">
              <li>— What the product is and who it&apos;s for</li>
              <li>— Where the motion will live (app, site, ad, social)</li>
              <li>— Any art, Figma files or references</li>
              <li>— Your deadline</li>
            </ul>
            <p className="mt-4 text-[15px] text-body">I&apos;ll reply with a plan and a fixed quote.</p>
          </div>
          <div className="card p-7">
            <p className="eyebrow mb-2">Email</p>
            <a href={`mailto:${site.email}`} className="text-xl font-bold text-ink underline decoration-tomato decoration-2 underline-offset-4 hover:text-tomato">
              {site.email}
            </a>
            <p className="eyebrow mb-2 mt-6">Prefer a platform?</p>
            <div className="flex flex-wrap gap-2">
              <a href={site.dribbbleServices} target="_blank" rel="noopener noreferrer" className="chip px-4 py-2 hover:border-tomato">
                Rive mascot on Dribbble ↗
              </a>
              <a href={site.fiverr} target="_blank" rel="noopener noreferrer" className="chip px-4 py-2 hover:border-tomato">
                Fiverr · {site.rating}★ ({site.reviews}) ↗
              </a>
              {site.socials
                .filter((s) => s.label === "LinkedIn")
                .map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="chip px-4 py-2 hover:border-tomato">
                    LinkedIn ↗
                  </a>
                ))}
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

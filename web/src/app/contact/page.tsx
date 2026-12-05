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
      <p className="eyebrow mb-5">Start a project</p>
      <h1 className="h-display max-w-4xl text-[clamp(3rem,7.5vw,6.5rem)]">
        Let&apos;s make it <span className="text-tomato">move.</span>
      </h1>
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <div className="card bg-sun p-7">
            <p className="font-display text-2xl font-bold tracking-[-0.02em]">What to send</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>✦ What the product is and who it&apos;s for</li>
              <li>✦ Where the motion will live (app, site, ad, social)</li>
              <li>✦ Any art, Figma files or references</li>
              <li>✦ Your deadline</li>
            </ul>
            <p className="mt-4 text-[15px]">I&apos;ll reply with a plan and a fixed quote.</p>
          </div>
          <div className="card p-7">
            <p className="eyebrow mb-2">Email</p>
            <a href={`mailto:${site.email}`} className="font-display text-2xl font-bold underline decoration-tomato decoration-2 underline-offset-4">
              {site.email}
            </a>
            <p className="eyebrow mb-2 mt-6">Prefer a platform?</p>
            <div className="flex flex-wrap gap-2">
              <a href={site.dribbbleServices} target="_blank" rel="noopener noreferrer" className="chip px-4 py-2 hover:bg-lilac">
                Rive mascot on Dribbble ↗
              </a>
              <a href={site.fiverr} target="_blank" rel="noopener noreferrer" className="chip px-4 py-2 hover:bg-mint">
                Fiverr · {site.rating}★ ({site.reviews}) ↗
              </a>
              {site.socials
                .filter((s) => s.label === "LinkedIn")
                .map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="chip px-4 py-2 hover:bg-sky">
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

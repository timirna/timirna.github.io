import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { cv } from "@/data/cv";
import { steps } from "@/data/home";

export const metadata: Metadata = {
  title: "About",
  description: "Timir Deb Nath: motion designer and Rive specialist in Dhaka, animating since 2014, with a computer-science degree.",
  alternates: { canonical: "/about/" },
};

const tools = ["Rive", "After Effects", "Lottie / Bodymovin", "Premiere Pro", "Figma", "Illustrator", "Photoshop", "Blender"];

export default function AboutPage() {
  return (
    <div className="container-page pb-8 pt-8 md:pt-14">
      <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow mb-6">About</p>
          <p className="text-xl font-bold text-ink">Hi, I&apos;m</p>
          <h1 className="h-display mt-2 text-[clamp(4.5rem,11vw,9rem)]">
            Timir<span className="text-tomato">.</span>
          </h1>
          <div className="prose-body mt-8 max-w-2xl">
            <p>
              I&apos;m a motion designer and Rive specialist in Dhaka, working with teams worldwide. I&apos;ve been animating since 2014: characters that
              react, interfaces that explain themselves and launch films that make products simple.
            </p>
            <p>
              I studied computer science, so I care about how animation ships as much as how it looks: file size, runtime support and how a developer
              will hook it up. That&apos;s why most of my work is delivered as small, interactive .riv and .json files rather than flat video.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-primary">
              Start a project
            </Link>
            <Link href="/resume/" className="btn btn-ghost">
              Résumé
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-[6px] bg-peach">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/portrait.png" alt="Portrait of Timir Deb Nath" className="aspect-[4/5] w-full object-cover" />
          </div>
          <span className="absolute -bottom-4 left-6 rounded-[4px] bg-tomato px-4 py-2 text-[12px] font-bold uppercase tracking-[0.12em] text-white">
            {site.rating}★ · {site.reviews} reviews
          </span>
        </div>
      </div>

      <section className="pt-24 md:pt-32">
        <h2 className="h-section text-center">experience</h2>
        <ol className="mx-auto mt-14 max-w-4xl">
          {cv.experience.map((e) => (
            <li key={e.role + e.dates} className="reveal grid gap-3 border-t border-line py-8 md:grid-cols-[13rem_1fr]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-tomato">{e.dates}</p>
              <div>
              <h3 className="text-[22px] font-bold text-ink">{e.role}</h3>
              <p className="text-[15px] text-muted">{e.org}</p>
              <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-body">
                {e.points.slice(0, 2).map((pt) => (
                  <li key={pt.slice(0, 30)}>{pt}</li>
                ))}
              </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="pt-24 md:pt-32">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">How I work</p>
            <ol className="mt-6 space-y-5">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-5">
                  <span className="font-display text-3xl text-tomato">{s.n}</span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-[15px] text-body">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="eyebrow">Tools</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {tools.map((t) => (
                <li key={t} className="chip px-4 py-2 text-[15px]">
                  {t}
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-10">Education</p>
            <ul className="mt-4 space-y-3">
              {cv.education.map((e) => (
                <li key={e.what}>
                  <p className="font-bold text-ink">{e.what}</p>
                  <p className="text-sm text-muted">
                    {e.where} · {e.dates}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

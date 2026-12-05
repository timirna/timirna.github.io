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
const tints = ["var(--sun)", "var(--mint)", "var(--lilac)", "var(--sky)", "var(--peach)", "var(--surface)", "var(--surface)"];

export default function AboutPage() {
  return (
    <div className="container-page pb-8 pt-8 md:pt-14">
      <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow mb-5">About</p>
          <h1 className="h-display text-[clamp(3rem,7vw,6rem)]">
            Hi, I&apos;m <span className="relative inline-block -rotate-2 rounded-[16px] bg-mint px-3">Timir.</span>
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
              Start a project →
            </Link>
            <Link href="/resume/" className="btn btn-ghost">
              Résumé
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="card rotate-2 overflow-hidden rounded-[32px] bg-peach">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/portrait.png" alt="Portrait of Timir Deb Nath" className="aspect-[4/5] w-full object-cover" />
          </div>
          <span className="pill absolute -bottom-4 -left-4 -rotate-3 border-2 bg-sun px-4 py-2 text-sm">
            {site.rating}★ · {site.reviews} reviews
          </span>
        </div>
      </div>

      <section className="pt-24 md:pt-32">
        <p className="eyebrow">The journey</p>
        <h2 className="h-section mt-3">From flyers to state machines.</h2>
        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {cv.experience.map((e, i) => (
            <li key={e.role + e.dates} className="card p-6" style={{ background: tints[i % tints.length] }}>
              <p className="text-sm font-semibold text-muted">{e.dates}</p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em]">{e.role}</h3>
              <p className="text-[15px] font-medium">{e.org}</p>
              <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-[#3d3832]">
                {e.points.slice(0, 2).map((pt) => (
                  <li key={pt.slice(0, 30)}>✦ {pt}</li>
                ))}
              </ul>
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
                  <span className="font-display text-3xl font-extrabold tracking-[-0.05em] text-tomato">{s.n}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{s.title}</h3>
                    <p className="mt-1 text-[15px] text-[#3d3832]">{s.text}</p>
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
                  <p className="font-semibold">{e.what}</p>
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

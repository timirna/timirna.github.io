import Link from "next/link";
import { getProject, projectsBySlugs } from "@/data/projects";
import { clients, plans, reviews, selectedWork, steps } from "@/data/home";
import { site } from "@/data/site";
import { HeroCat } from "@/components/site/HeroCat";
import { ShowreelButton } from "@/components/site/ShowreelButton";
import { ProjectCard } from "@/components/site/ProjectCard";
import { ProjectMedia } from "@/components/site/ProjectMedia";
import { cn } from "@/lib/utils";

const playground = projectsBySlugs(["countly-character", "zeiziq-bird", "aria-teacher-rig"]);
const playTints = ["var(--sun)", "var(--mint)", "var(--sky)"];

export default function Home() {
  const work = selectedWork.map((w) => ({ ...w, p: getProject(w.slug) })).filter((w) => w.p);
  const [quote, ...rest] = reviews;

  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-14 pb-20 pt-8 md:grid-cols-[1.15fr_1fr] md:pb-28 md:pt-16">
        <div>
          <p className="eyebrow">Motion designer &amp; Rive specialist</p>
          <p className="mt-8 text-xl font-bold text-ink md:text-2xl">Characters and interfaces that</p>
          <h1 className="h-display mt-2 text-[clamp(4.25rem,10.5vw,9.5rem)]">
            move
            <br />
            <span className="text-tomato">&amp;</span> react.
          </h1>
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-body">
            I&apos;m Timir. I make interactive Rive mascots, Lottie animation and launch films for apps and SaaS teams, delivered as small files your developers can
            ship.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-primary">
              Start a project
            </Link>
            <ShowreelButton className="btn-ghost" />
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-8">
            {[
              [`${site.rating}★`, `${site.reviews} reviews`],
              ["50+", "products animated"],
              ["8+ yrs", "in motion design"],
            ].map(([b, s]) => (
              <div key={s}>
                <dt className="font-display text-[40px] leading-none text-ink">{b}</dt>
                <dd className="mt-2 text-[12px] font-bold uppercase tracking-[0.12em] text-muted">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroCat />
      </section>

      {/* Clients */}
      <div className="overflow-hidden border-y border-line py-7" aria-label="Clients">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {clients.map((c) => (
                <li key={c} className="font-display flex items-center whitespace-nowrap text-[30px] text-muted md:text-[38px]">
                  <span className="px-9">{c}</span>
                  <span aria-hidden className="text-[18px] text-tomato">
                    ●
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Who I am */}
      <section className="container-page grid gap-8 pt-24 md:grid-cols-[1fr_1.6fr] md:pt-32">
        <h2 className="text-lg font-bold text-ink">Who I am</h2>
        <div className="prose-body reveal">
          <p>
            A motion designer since 2014 with a computer science degree, so I care how animation ships as much as how it looks: file size, runtime support and how a
            developer will hook it up.
          </p>
          <p>
            That&apos;s why most of my work is delivered as live .riv and .json files rather than flat video, with clear inputs your app can drive.{" "}
            <Link href="/about/" className="font-bold text-ink underline decoration-tomato decoration-2 underline-offset-4 hover:text-tomato">
              More about me
            </Link>
          </p>
        </div>
      </section>

      {/* Works */}
      <section id="work" className="container-page pt-24 md:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-display text-[clamp(4.5rem,12vw,10rem)]">works</h2>
          <Link href="/work/" className="link-line mb-4">
            All projects
          </Link>
        </div>
        <ul className="mt-14 grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2">
          {work.map(({ slug, tint, p }, i) => (
            <li key={slug} className={cn("reveal", i % 2 === 1 && "md:mt-32")}>
              <ProjectCard project={p!} tint={tint} mediaClassName={i % 4 === 0 || i % 4 === 3 ? "aspect-[4/5]" : "aspect-[4/3]"} />
            </li>
          ))}
        </ul>
      </section>

      {/* Big quote */}
      <section className="container-page pt-28 md:pt-40">
        <figure className="reveal max-w-5xl">
          <p aria-hidden className="font-display text-[110px] leading-[0.6] text-tomato">
            “
          </p>
          <p className="mt-6 text-lg font-bold text-ink">From one of {site.reviews} reviews:</p>
          <blockquote className="h-display mt-4 text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02]">{quote.quote.split(". ")[0]}.</blockquote>
          <figcaption className="mt-6 text-sm text-muted">
            <span className="mr-3 inline-block h-px w-8 bg-tomato align-middle" />
            {quote.who} · {quote.where} · Fiverr
          </figcaption>
        </figure>
      </section>

      {/* Rive playground */}
      <section className="container-page pt-28 md:pt-40">
        <div className="text-center">
          <h2 className="h-section">Go on, poke them.</h2>
          <p className="mx-auto mt-5 max-w-xl text-body">Three characters from client work, running live. Each one is a single .riv file with a state machine your app can drive.</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {playground.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}/`} className="reveal group block">
              <div className="relative aspect-square overflow-hidden rounded-[6px]" style={{ background: playTints[i] }}>
                <div className="absolute inset-0">
                  <ProjectMedia project={p} className="h-full w-full" />
                </div>
              </div>
              <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-tomato">Live Rive</p>
              <p className="mt-1 text-[20px] font-bold text-ink group-hover:text-tomato">{p.title}</p>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/playground/" className="link-line">
            Open the playground
          </Link>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-page scroll-mt-28 pt-28 md:pt-40">
        <div className="text-center">
          <h2 className="h-section">Services &amp; prices</h2>
          <p className="mx-auto mt-5 max-w-lg text-body">Every project gets a fixed quote before we start. No hourly surprises.</p>
        </div>
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={cn("card reveal relative flex flex-col p-8", plan.featured && "border-tomato md:-translate-y-4")}>
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-[4px] bg-tomato px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">Signature</span>
              )}
              <h3 className="text-xl font-bold text-ink">{plan.name}</h3>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-sm text-muted">from</span>
                <span className="font-display text-[60px] leading-none text-ink">{plan.from}</span>
              </p>
              <p className="mt-4 text-[15px] text-body">{plan.blurb}</p>
              <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7">
                {plan.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] text-body">
                    <span aria-hidden className="mt-[9px] h-px w-3 flex-none bg-tomato" />
                    {pt}
                  </li>
                ))}
              </ul>
              <a href={plan.cta.href} target="_blank" rel="noopener noreferrer" className={cn("btn mt-8 w-full", plan.featured ? "btn-primary" : "btn-ghost")}>
                {plan.cta.label} ↗
              </a>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-body">
          Bigger project or a team retainer?{" "}
          <Link href="/contact/" className="font-bold text-ink underline decoration-tomato decoration-2 underline-offset-4 hover:text-tomato">
            Send a brief
          </Link>{" "}
          and I&apos;ll reply with a fixed quote.
        </p>
      </section>

      {/* Process */}
      <section className="container-page pt-28 md:pt-40">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">
            how we&apos;ll
            <br />
            work
          </h2>
          <ol className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {steps.map((s) => (
              <li key={s.n} className="reveal border-t border-line pt-6">
                <span className="font-display text-[44px] leading-none text-tomato">{s.n}</span>
                <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page pt-28 md:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-section">kind words</h2>
          <a href={site.fiverr} target="_blank" rel="noopener noreferrer" className="link-line mb-2">
            All {site.reviews} on Fiverr ↗
          </a>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.slice(0, 3).map((r) => (
            <li key={r.who} className="card reveal p-8">
              <p aria-label="5 out of 5 stars" className="text-[13px] tracking-[0.25em] text-tomato">
                ★★★★★
              </p>
              <blockquote className="mt-5 text-[16px] leading-relaxed text-body">“{r.quote}”</blockquote>
              <p className="mt-6 text-sm text-muted">
                <span className="font-bold text-ink">{r.who}</span> · {r.where}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="container-page pt-28 md:pt-40">
        <div className="reveal grid items-end gap-10 rounded-[6px] bg-deep px-7 py-14 md:grid-cols-[1.4fr_1fr] md:px-14 md:py-20">
          <div>
            <p className="eyebrow">Let&apos;s talk</p>
            <h2 className="h-display mt-6 text-[clamp(3rem,7vw,6rem)]">
              your product,
              <br />
              <span className="text-tomato">in motion.</span>
            </h2>
          </div>
          <div>
            <p className="text-lg text-body">Tell me what you&apos;re building and I&apos;ll reply with a plan and a fixed quote.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-primary">
                Start a project
              </Link>
              <a href={`mailto:${site.email}`} className="btn btn-ghost normal-case tracking-normal">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

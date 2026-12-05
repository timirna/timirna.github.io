import Link from "next/link";
import { getProject, projectsBySlugs } from "@/data/projects";
import { clients, plans, reviews, selectedWork, steps } from "@/data/home";
import { site } from "@/data/site";
import { HeroCat } from "@/components/site/HeroCat";
import { ShowreelButton } from "@/components/site/ShowreelButton";
import { ProjectCard } from "@/components/site/ProjectCard";
import { ProjectMedia } from "@/components/site/ProjectMedia";
import { cn } from "@/lib/utils";

const sizeClass = {
  wide: "md:col-span-7 h-[360px] md:h-[460px]",
  tall: "md:col-span-5 h-[360px] md:h-[460px]",
  third: "md:col-span-4 h-[340px] md:h-[380px]",
};

const playground = projectsBySlugs(["countly-character", "zeiziq-bird", "aria-teacher-rig"]);
const playTints = ["var(--sun)", "var(--mint)", "var(--sky)"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-12 pb-16 pt-6 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-12">
        <div>
          <p className="chip mb-7 px-3.5 py-1.5">
            <span aria-hidden className="h-2 w-2 rounded-full bg-[#22c55e]" /> Available for new projects
          </p>
          <h1 className="h-display text-[clamp(3rem,7vw,6.25rem)]">
            I make{" "}
            <span className="relative inline-block -rotate-2 rounded-[18px] bg-sun px-3">characters</span> that{" "}
            <span className="text-tomato">react.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[19px] leading-relaxed text-muted">
            I&apos;m Timir, a motion designer and Rive specialist. Interactive mascots, Lottie and launch films for apps and SaaS teams, delivered as small files
            your developers can ship.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-primary">
              Start a project →
            </Link>
            <ShowreelButton className="btn-ghost !bg-transparent !text-ink !shadow-none hover:!bg-surface" />
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
            {[
              [`${site.rating}★`, `${site.reviews} reviews`],
              ["50+", "products animated"],
              ["8+ yrs", "in motion design"],
            ].map(([b, s]) => (
              <div key={s}>
                <dt className="font-display text-[34px] font-extrabold leading-none tracking-[-0.04em]">{b}</dt>
                <dd className="mt-1 text-sm text-muted">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroCat />
      </section>

      {/* Clients marquee */}
      <div className="overflow-hidden border-y-2 border-ink bg-ink py-4 text-[#f5efe6]" aria-label="Clients">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {clients.map((c) => (
                <li key={c} className="font-display flex items-center whitespace-nowrap text-[24px] font-bold tracking-[-0.02em] md:text-[28px]">
                  <span className="px-7">{c}</span>
                  <span aria-hidden className="text-tomato">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Proof right away */}
      <section className="container-page pt-20 md:pt-28">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow">What clients say</p>
            <h2 className="h-section mt-3">
              {site.rating}★ from {site.reviews} reviews.
            </h2>
          </div>
          <a href={site.fiverr} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-tomato decoration-2 underline-offset-4">
            Read them all on Fiverr ↗
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.slice(0, 3).map((r, i) => (
            <li key={r.who} className={cn("card p-7", i === 1 && "md:-translate-y-4 md:rotate-[0.6deg]")} style={{ background: i === 1 ? "var(--sun)" : undefined }}>
              <p aria-label="5 out of 5 stars" className="text-[15px] tracking-[0.2em]">
                ★★★★★
              </p>
              <blockquote className="mt-4 text-[17px] leading-relaxed">“{r.quote}”</blockquote>
              <p className="mt-5 text-sm text-muted">
                <span className="font-semibold text-ink">{r.who}</span> · {r.where}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Selected work */}
      <section id="work" className="container-page pt-24 md:pt-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="h-section mt-3">Things I&apos;ve made move.</h2>
          </div>
          <Link href="/work/" className="btn btn-ghost">
            All projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {selectedWork.map(({ slug, tint, size }) => {
            const p = getProject(slug);
            if (!p) return null;
            return <ProjectCard key={slug} project={p} tint={tint} className={sizeClass[size]} />;
          })}
        </div>
      </section>

      {/* Rive playground */}
      <section className="container-page pt-24 md:pt-32">
        <div className="card overflow-hidden bg-ink p-6 text-[#f5efe6] md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow !text-[#b9b0a3]">Rive playground</p>
              <h2 className="h-section mt-3">Go on, poke them.</h2>
              <p className="mt-3 max-w-xl text-[#cfc6b8]">Three characters from client work, running live. Each one is a single .riv file with a state machine your app can drive.</p>
            </div>
            <Link href="/playground/" className="btn border-[#f5efe6] bg-[#f5efe6] text-ink">
              Open the playground →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {playground.map((p, i) => (
              <Link key={p.slug} href={`/work/${p.slug}/`} className="group block overflow-hidden rounded-[22px] border-2 border-[#f5efe6]">
                <div className="relative aspect-square" style={{ background: playTints[i] }}>
                  <div className="absolute inset-0">
                    <ProjectMedia project={p} className="h-full w-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between bg-[#1f1c19] px-5 py-3.5">
                  <span className="font-display text-lg font-bold">{p.title}</span>
                  <span className="text-sm text-[#b9b0a3] group-hover:text-white">Open →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-page scroll-mt-28 pt-24 md:pt-32">
        <div className="text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="h-section mt-3">Clear starting prices.</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">Every project gets a fixed quote before we start. No hourly surprises.</p>
        </div>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={cn("card relative flex flex-col p-7", plan.featured && "md:-translate-y-4")} style={{ background: plan.featured ? plan.tint : undefined }}>
              {plan.featured && <span className="pill absolute -top-3.5 left-7 border-2 bg-tomato px-3 py-1 text-white">Signature</span>}
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-muted">from</span>
                <span className="font-display text-[56px] font-extrabold leading-none tracking-[-0.05em]">{plan.from}</span>
              </p>
              <p className="mt-3 text-[15px] text-[#3d3832]">{plan.blurb}</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t-2 border-dashed border-ink/25 pt-6">
                {plan.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px]">
                    <span aria-hidden className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-ink text-[11px] text-white">
                      ✓
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <a href={plan.cta.href} target="_blank" rel="noopener noreferrer" className={cn("btn mt-7 w-full", plan.featured ? "btn-dark" : "btn-ghost bg-surface")}>
                {plan.cta.label} ↗
              </a>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-muted">
          Bigger project or a team retainer?{" "}
          <Link href="/contact/" className="font-semibold text-ink underline decoration-tomato decoration-2 underline-offset-4">
            Send a brief
          </Link>{" "}
          and I&apos;ll reply with a fixed quote.
        </p>
      </section>

      {/* How it works */}
      <section className="container-page pt-24 md:pt-32">
        <p className="eyebrow">How we&apos;ll work</p>
        <h2 className="h-section mt-3 max-w-3xl">From brief to shipped file, without the back-and-forth.</h2>
        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="card p-6" style={{ background: ["var(--surface)", "var(--mint)", "var(--surface)", "var(--peach)"][i] }}>
              <span className="font-display text-[40px] font-extrabold leading-none tracking-[-0.05em] text-tomato">{s.n}</span>
              <h3 className="font-display mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3d3832]">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* More reviews */}
      <section className="container-page pt-24 md:pt-32">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.slice(3).map((r) => (
            <li key={r.who} className="rounded-[22px] border-2 border-dashed border-ink/30 p-7">
              <blockquote className="text-[16px] leading-relaxed">“{r.quote}”</blockquote>
              <p className="mt-4 text-sm text-muted">
                <span className="font-semibold text-ink">{r.who}</span> · {r.where} · Fiverr
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Final CTA */}
      <section className="container-page pt-24 md:pt-32">
        <div className="card relative overflow-hidden bg-tomato px-6 py-14 text-center text-white md:py-20">
          <h2 className="h-display mx-auto max-w-4xl text-[clamp(2.5rem,6vw,5rem)]">Let&apos;s make your product move.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">Tell me what you&apos;re building and I&apos;ll reply with a plan and a fixed quote.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact/" className="btn btn-dark">
              Start a project →
            </Link>
            <a href={`mailto:${site.email}`} className="btn border-white bg-white text-ink">
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

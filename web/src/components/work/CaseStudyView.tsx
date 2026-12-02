import Link from "next/link";
import type { Project } from "@/types/project";
import { asset } from "@/lib/base";
import { caseNav, caseStudyFor } from "@/data/work";
import { sohopayFilms } from "@/data/projects";
import { PlayButton } from "@/components/netflix/PlayButton";
import { EpisodeList } from "@/components/netflix/EpisodeList";
import { JoinCTA } from "@/components/netflix/JoinCTA";
import { Reveal } from "@/components/ui/Reveal";
import { LazyLoopVideo } from "./LazyLoopVideo";

function SideLink({ dir, title, kind, cover, slug }: { dir: "prev" | "next"; title: string; kind: string; cover: string; slug: string }) {
  return (
    <Link
      href={`/work/${slug}/`}
      className={`frame-card group grid items-center gap-4 ${dir === "next" ? "grid-cols-[1fr_7.5rem] text-right" : "grid-cols-[7.5rem_1fr]"}`}
    >
      {dir === "prev" && (
        // eslint-disable-next-line @next/next/no-img-element -- static export
        <img src={cover} alt="" loading="lazy" className="aspect-video w-full rounded-[10px] object-cover" />
      )}
      <span className="min-w-0 px-2 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">{dir === "prev" ? "← Previous" : "Next →"}</span>
        <span className="mt-1 block truncate text-lg font-semibold tracking-tight">{title}</span>
        <span className="block truncate text-[13px] text-[#a1a1aa]">{kind}</span>
      </span>
      {dir === "next" && (
        // eslint-disable-next-line @next/next/no-img-element -- static export
        <img src={cover} alt="" loading="lazy" className="aspect-video w-full rounded-[10px] object-cover" />
      )}
    </Link>
  );
}

/** Case study layout: hero video, brief, tools, process stills and previous/next links. */
export function CaseStudyView({ project: p }: { project: Project }) {
  const cs = caseStudyFor(p.slug)!;
  const nav = caseNav(p.slug)!;
  const facts: [string, string][] = [
    ["Client", p.client ?? cs.short],
    ["Scope", cs.scope],
    ...(p.year ? ([["Year", String(p.year)]] as [string, string][]) : []),
    ["Format", p.deliverables?.join(" · ") ?? "HD video"],
  ];

  return (
    <article className="px-4 pb-8 pt-28 md:px-12 md:pt-36">
      <Reveal>
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#a1a1aa]">
          <Link href="/work/" className="transition-colors hover:text-white">
            ← All work
          </Link>
        </nav>
        <p className="kicker">
          <span className="dot" /> Case study {String(nav.index).padStart(2, "0")} / {String(nav.total).padStart(2, "0")} · {cs.kind}
        </p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[1] tracking-[-0.04em]">{cs.short}</h1>
        <p className="mt-5 max-w-2xl text-lg text-[#a1a1aa] md:text-xl">{p.summary}</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
          <LazyLoopVideo src={p.previewVideo ?? p.heroVideo!} poster={p.cover} className="h-full w-full" />
          <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
            {p.heroVideo && <PlayButton src={p.heroVideo} poster={p.cover} title={p.title} label="Play with sound" />}
          </div>
        </div>
        <dl className="facts mt-8">
          {facts.map(([k, v]) => (
            <div key={k} className="flex flex-col-reverse justify-end">
              <dt>{k}</dt>
              <dd>
                <b className="max-w-[26ch] text-[1.05rem] leading-snug">{v}</b>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-20 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <Reveal>
          <h2 className="kicker">The brief</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-2xl text-xl leading-relaxed text-[#e4e4e7] md:text-2xl md:leading-snug">{cs.brief}</p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <Reveal>
          <h2 className="kicker">Tools</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="flex flex-wrap gap-2">
            {cs.tools.map((t) => (
              <li key={t} className="pill">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <section aria-labelledby="stills" className="mt-20">
        <Reveal>
          <h2 id="stills" className="kicker">
            Process stills
          </h2>
        </Reveal>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2">
          {cs.stills.map((s, i) => (
            <li key={s.src}>
              <Reveal delay={(i % 2) * 0.06}>
                <figure className="frame-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={asset(s.src)} alt={s.caption} loading="lazy" decoding="async" className="aspect-video w-full rounded-[10px] object-cover" />
                  <figcaption className="px-2 pb-2 pt-3 text-[13px] text-[#a1a1aa]">
                    <span className="mr-2 font-mono text-xs text-[#71717a]">{String(i + 1).padStart(2, "0")}</span>
                    {s.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {p.slug === "sohopay-launch-films" && (
        <section aria-labelledby="episodes" className="mt-20">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="episodes" className="kicker">
              The eight films
            </h2>
            <span className="font-mono text-xs text-[#71717a]">{sohopayFilms.length} films</span>
          </div>
          <EpisodeList films={sohopayFilms} />
        </section>
      )}

      <nav aria-label="More case studies" className="mt-24 grid gap-4 md:grid-cols-2">
        <SideLink dir="prev" slug={nav.prev.cs.slug} title={nav.prev.cs.short} kind={nav.prev.cs.kind} cover={nav.prev.project.cover} />
        <SideLink dir="next" slug={nav.next.cs.slug} title={nav.next.cs.short} kind={nav.next.cs.kind} cover={nav.next.project.cover} />
      </nav>
      <JoinCTA />
    </article>
  );
}

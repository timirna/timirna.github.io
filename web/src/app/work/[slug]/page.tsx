import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cuelizeFilms, getProject, projects, sohopayFilms } from "@/data/projects";
import type { Project } from "@/types/project";
import { RivePlayer } from "@/components/media/RivePlayer";
import { LottiePlayer } from "@/components/media/LottiePlayer";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { ProjectCard } from "@/components/site/ProjectCard";
import { FilmGrid } from "@/components/site/FilmGrid";
import { riveHintsFor } from "@/data/rive-hints";
import { caseStudyFor, gridProjects } from "@/data/work";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const img = p.backdrop ?? (p.cover && !p.cover.endsWith(".gif") ? p.cover : undefined);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: p.title, description: p.summary, images: img ? [img] : undefined },
  };
}

const tints = ["var(--lilac)", "var(--mint)", "var(--sun)", "var(--sky)", "var(--peach)"];

function nextOf(p: Project) {
  const list = gridProjects;
  const i = list.findIndex((o) => o.slug === p.slug);
  return list.slice(i + 1).concat(list.slice(0, Math.max(i, 0))).filter((o) => o.slug !== p.slug).slice(0, 3);
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const cs = caseStudyFor(p.slug);
  const films = p.slug === "sohopay-launch-films" ? sohopayFilms : p.slug === "cuelize-app-launch" ? cuelizeFilms : null;
  const tint = tints[projects.indexOf(p) % tints.length];
  const brief = cs?.brief ?? p.challenge;
  const facts = [
    p.client && ["Client", p.client],
    p.year && ["Year", String(p.year)],
    p.role && ["Role", p.role],
    (cs?.tools ?? p.tools)?.length && ["Tools", (cs?.tools ?? p.tools)!.join(", ")],
    p.deliverables?.length && ["Delivered", p.deliverables.join(" · ")],
  ].filter(Boolean) as [string, string][];
  const more = nextOf(p);

  return (
    <article className="container-page pb-8 pt-6 md:pt-10">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm">
        <Link href="/work/" className="font-semibold underline decoration-tomato decoration-2 underline-offset-4">
          ← All work
        </Link>
      </nav>

      <header className="grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="flex flex-wrap gap-2">
            {p.categories.map((c) => (
              <span key={c} className="pill">
                {c}
              </span>
            ))}
            {p.status === "in-progress" && <span className="pill bg-sun">Coming soon</span>}
          </p>
          <h1 className="h-display mt-5 text-[clamp(2.75rem,6.5vw,5.5rem)]">{p.title}</h1>
        </div>
        <p className="text-lg leading-relaxed text-[#3d3832]">{p.summary}</p>
      </header>

      {/* Main stage */}
      <div className="card mt-10 overflow-hidden" style={{ background: tint }}>
        {p.riveFile ? (
          <div className="p-4 md:p-8">
            <RivePlayer
              src={p.riveFile}
              stateMachine={p.riveStateMachine}
              artboard={p.riveArtboard}
              label={p.coverAlt}
              showControls
              hints={riveHintsFor(p.riveStateMachine)}
              canvasClassName="aspect-square md:aspect-[16/9]"
              fallbackHref={p.externalDemo}
            />
          </div>
        ) : p.lottieFiles?.length ? (
          <div className="p-4 md:p-8">
            <LottiePlayer files={p.lottieFiles} label={p.coverAlt} showControls stageClassName="aspect-[4/3] md:aspect-[16/9] rounded-[18px] bg-white p-6" />
          </div>
        ) : p.heroVideo ? (
          <div className="aspect-video bg-black">
            <VideoPlayer src={p.heroVideo} poster={p.cover && !p.cover.endsWith(".gif") ? p.cover : undefined} label={p.title} />
          </div>
        ) : p.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover} alt={p.coverAlt} className="max-h-[78vh] w-full object-contain" />
        ) : (
          <div className="grid aspect-video place-items-center text-muted">Media coming soon</div>
        )}
      </div>
      {(p.riveFile || p.lottieFiles?.length) && <p className="mt-3 text-center text-sm text-muted">Live file: every control above is read from the {p.riveFile ? ".riv" : ".json"} itself.</p>}

      {/* Story */}
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-12">
          {brief && (
            <section>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">The brief</h2>
              <div className="prose-body mt-4">
                <p>{brief}</p>
              </div>
            </section>
          )}
          {p.approach?.length ? (
            <section>
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">What I did</h2>
              <div className="prose-body mt-4">
                {p.approach.map((a) => (
                  <p key={a.slice(0, 32)}>{a}</p>
                ))}
              </div>
            </section>
          ) : null}
        </div>
        <aside>
          <dl className="card divide-y-2 divide-dashed divide-ink/15 p-6">
            {facts.map(([k, v]) => (
              <div key={k} className="py-3 first:pt-0 last:pb-0">
                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
                <dd className="mt-1 text-[15px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {p.externalDemo && (
            <a href={p.externalDemo} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-5 w-full">
              Open live demo ↗
            </a>
          )}
          <Link href="/contact/" className="btn btn-primary mt-3 w-full">
            Want one like this? →
          </Link>
        </aside>
      </div>

      {p.process?.length ? (
        <section className="mt-20">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">Process</h2>
          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {p.process.map((step, i) => (
              <li key={step.title} className="card overflow-hidden">
                {step.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={step.image} alt="" loading="lazy" className="aspect-video w-full border-b-2 border-ink object-cover" style={{ background: tints[i % tints.length] }} />
                )}
                <div className="p-6">
                  <p className="font-display text-sm font-bold text-tomato">
                    {String(i + 1).padStart(2, "0")} · {step.title}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#3d3832]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {films && (
        <section className="mt-20">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">
            The films <span className="text-muted">({films.length})</span>
          </h2>
          <FilmGrid films={films} />
        </section>
      )}

      {cs?.stills?.length ? (
        <section className="mt-20">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">Stills</h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {cs.stills.map((s) => (
              <li key={s.src}>
                <figure className="card overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.caption} loading="lazy" className="aspect-video w-full object-cover" />
                  <figcaption className="border-t-2 border-ink px-5 py-3 text-sm">{s.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : p.gallery?.length ? (
        <section className="mt-20">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">More frames</h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {p.gallery.map((g, i) => (
              <li key={g.src}>
                <figure className="card overflow-hidden" style={{ background: tints[(i + 1) % tints.length] }}>
                  {g.type === "video" ? (
                    <div className="aspect-video">
                      <VideoPlayer src={g.src} poster={g.poster} label={g.alt} />
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={g.src} alt={g.alt} loading="lazy" className="aspect-video w-full object-contain" />
                  )}
                  <figcaption className="border-t-2 border-ink bg-surface px-5 py-3 text-sm">{g.alt}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {more.length > 0 && (
        <section className="mt-24">
          <div className="flex items-end justify-between gap-4">
            <h2 className="h-section">Next up</h2>
            <Link href="/work/" className="btn btn-ghost">
              All work →
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {more.map((o, i) => (
              <li key={o.slug} className="h-[340px]">
                <ProjectCard project={o} tint={tints[(i + 2) % tints.length]} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.summary,
            creator: { "@type": "Person", name: site.name },
            url: `${site.url}/work/${p.slug}/`,
          }),
        }}
      />
    </article>
  );
}

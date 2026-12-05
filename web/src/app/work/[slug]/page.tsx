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

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="reveal grid gap-6 border-t border-line pt-10 md:grid-cols-[1fr_1.6fr]">
      <h2 className="text-lg font-bold text-ink">{label}</h2>
      <div className="prose-body">{children}</div>
    </section>
  );
}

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
    <article className="container-page pb-8 pt-8 md:pt-14">
      <nav aria-label="Breadcrumb" className="mb-10">
        <Link href="/work/" className="link-line">
          All work
        </Link>
      </nav>

      <header>
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-tomato">
          {p.categories.join(" · ")}
          {p.status === "in-progress" && <span className="ml-3 text-ink">· Coming soon</span>}
        </p>
        <h1 className="h-display mt-5 max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)]">{p.title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-body">{p.summary}</p>
      </header>

      {/* Main stage */}
      <div className="mt-12 overflow-hidden rounded-[6px]" style={{ background: tint }}>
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
            <LottiePlayer files={p.lottieFiles} label={p.coverAlt} showControls stageClassName="aspect-[4/3] md:aspect-[16/9] rounded-[4px] bg-white p-6" />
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
      {(p.riveFile || p.lottieFiles?.length) && <p className="mt-3 text-sm text-muted">Live file: every control above is read from the {p.riveFile ? ".riv" : ".json"} itself.</p>}

      {/* Facts */}
      <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
        {facts.slice(0, 4).map(([k, v]) => (
          <div key={k}>
            <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink">{k}</dt>
            <dd className="mt-2 text-[15px] text-muted">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Story */}
      <div className="mt-16 space-y-14">
        {brief && (
          <Row label="The brief">
            <p>{brief}</p>
          </Row>
        )}
        {p.approach?.length ? (
          <Row label="What I did">
            {p.approach.map((a) => (
              <p key={a.slice(0, 32)}>{a}</p>
            ))}
          </Row>
        ) : null}
        {facts[4] && (
          <Row label={facts[4][0]}>
            <p>{facts[4][1]}</p>
          </Row>
        )}
        <div className="flex flex-wrap gap-3 md:pl-[38.5%]">
          {p.externalDemo && (
            <a href={p.externalDemo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Open live demo ↗
            </a>
          )}
          <Link href="/contact/" className="btn btn-primary">
            Want one like this?
          </Link>
        </div>
      </div>

      {p.process?.length ? (
        <section className="mt-24">
          <h2 className="h-section">process</h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {p.process.map((step, i) => (
              <li key={step.title} className="reveal">
                {step.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={step.image} alt="" loading="lazy" className="aspect-video w-full rounded-[6px] object-cover" style={{ background: tints[i % tints.length] }} />
                )}
                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.14em] text-tomato">
                  {String(i + 1).padStart(2, "0")} · {step.title}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {films && (
        <section className="mt-20">
          <h2 className="h-section">
            the films <sup className="font-sans text-base font-bold text-tomato">{films.length}</sup>
          </h2>
          <FilmGrid films={films} />
        </section>
      )}

      {cs?.stills?.length ? (
        <section className="mt-20">
          <h2 className="h-section">stills</h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {cs.stills.map((s) => (
              <li key={s.src}>
                <figure className="reveal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt={s.caption} loading="lazy" className="aspect-video w-full rounded-[6px] object-cover" />
                  <figcaption className="mt-3 text-sm text-muted">{s.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : p.gallery?.length ? (
        <section className="mt-20">
          <h2 className="h-section">more frames</h2>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {p.gallery.map((g, i) => (
              <li key={g.src}>
                <figure className="reveal">
                  {g.type === "video" ? (
                    <div className="aspect-video overflow-hidden rounded-[6px]" style={{ background: tints[(i + 1) % tints.length] }}>
                      <VideoPlayer src={g.src} poster={g.poster} label={g.alt} />
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={g.src} alt={g.alt} loading="lazy" className="aspect-video w-full rounded-[6px] object-contain" style={{ background: tints[(i + 1) % tints.length] }} />
                  )}
                  <figcaption className="mt-3 text-sm text-muted">{g.alt}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {more.length > 0 && (
        <section className="mt-24">
          <div className="flex items-end justify-between gap-4">
            <h2 className="h-section">next up</h2>
            <Link href="/work/" className="link-line mb-2">
              All work
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {more.map((o, i) => (
              <li key={o.slug} className="reveal">
                <ProjectCard project={o} tint={tints[(i + 2) % tints.length]} />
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

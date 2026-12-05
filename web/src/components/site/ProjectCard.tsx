import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectMedia } from "./ProjectMedia";
import { cn } from "@/lib/utils";

export function kindOf(p: Project) {
  if (p.riveFile || p.categories.includes("Rive")) return "Rive";
  if (p.lottieFiles?.length || p.categories.includes("Lottie")) return "Lottie";
  if (p.slug === "orbis-nft") return "Web";
  if (p.categories.includes("Video") || p.categories.includes("2D Motion")) return "Film";
  return "Motion";
}

const kindLabel: Record<string, string> = { Rive: "Rive character", Lottie: "Lottie", Web: "Web", Film: "Film", Motion: "Motion" };

/** Oblo-style work tile: moving preview on a tinted stage, accent category and title below. */
export function ProjectCard({
  project: p,
  tint = "var(--surface)",
  className,
  mediaClassName = "aspect-[4/3]",
}: {
  project: Project;
  tint?: string;
  className?: string;
  mediaClassName?: string;
}) {
  const live = !!p.riveFile || (!p.cover && !!p.lottieFiles?.length);
  const isStill = !p.previewVideo && !live && /\.(webp|gif|png)$/.test(p.cover);
  return (
    <Link href={`/work/${p.slug}/`} className={cn("group block", className)}>
      <div className={cn("relative overflow-hidden rounded-[6px]", mediaClassName)} style={{ background: tint }}>
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[var(--ease-out)] group-hover:scale-[1.04]">
          <ProjectMedia project={p} contain={isStill} className="h-full w-full" />
        </div>
        {live && <span className="pill absolute left-4 top-4 z-10 border-0 bg-deep/80 backdrop-blur">● Live · try it</span>}
        <span
          aria-hidden
          className="absolute bottom-4 right-4 z-10 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-tomato text-lg text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          →
        </span>
      </div>
      <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.14em] text-tomato">
        {kindLabel[kindOf(p)]}
        {p.client ? <span className="text-muted"> · {p.client}</span> : null}
      </p>
      <h3 className="mt-1.5 text-[21px] font-bold leading-snug text-ink transition-colors group-hover:text-tomato">{p.title}</h3>
    </Link>
  );
}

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

/** Ink-outlined project card: moving preview on a coloured stage, title and tags below. */
export function ProjectCard({ project: p, tint = "var(--surface)", className, mediaClassName }: { project: Project; tint?: string; className?: string; mediaClassName?: string }) {
  const live = !!p.riveFile || (!p.cover && !!p.lottieFiles?.length);
  const isStill = !p.previewVideo && !live && /\.(webp|gif|png)$/.test(p.cover);
  return (
    <Link href={`/work/${p.slug}/`} className={cn("card group flex flex-col overflow-hidden", className)}>
      <div className={cn("relative min-h-0 flex-1 overflow-hidden", mediaClassName)} style={{ background: tint }}>
        <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]">
          <ProjectMedia project={p} contain={isStill} className="h-full w-full" />
        </div>
        {live && <span className="pill absolute left-3 top-3 z-10 bg-white">● Live {p.riveFile ? "Rive" : "Lottie"} · try it</span>}
      </div>
      <div className="flex items-center justify-between gap-3 border-t-2 border-ink bg-surface px-5 py-4">
        <div className="min-w-0">
          <h3 className="font-display truncate text-[20px] font-bold tracking-[-0.02em]">{p.title}</h3>
          <p className="truncate text-sm text-muted">{p.client ?? p.categories.slice(0, 2).join(" · ")}</p>
        </div>
        <span className="pill flex-none">{kindOf(p)}</span>
      </div>
    </Link>
  );
}

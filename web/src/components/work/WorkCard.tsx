"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import type { Project } from "@/types/project";
import { LottiePlayer } from "@/components/media/LottiePlayer";
import { RivePlayer } from "@/components/media/RivePlayer";
import { riveHintsFor } from "@/data/rive-hints";
import { caseStudyFor, groupColor, workGroup } from "@/data/work";
import { HoverVideo } from "./HoverVideo";
import { cn } from "@/lib/utils";

/** Live Rive / Lottie stage that only mounts while the card is on screen. */
function LiveStage({ project: p }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "120px 0px" });
  return (
    <div
      ref={ref}
      className={cn(
        "absolute inset-0",
        p.riveFile ? "bg-[radial-gradient(circle_at_50%_45%,#2c2c32_0%,#18181b_70%)]" : "bg-[#efece4] p-[8%]",
      )}
    >
      {visible &&
        (p.riveFile ? (
          <RivePlayer
            src={p.riveFile}
            stateMachine={p.riveStateMachine}
            artboard={p.riveArtboard}
            label={p.coverAlt}
            hints={riveHintsFor(p.riveStateMachine)}
            className="h-full"
            canvasClassName="h-full"
          />
        ) : (
          <LottiePlayer files={p.lottieFiles!.slice(0, 1)} label={p.coverAlt} className="h-full" stageClassName="h-full" />
        ))}
    </div>
  );
}

/** Work grid card in the rive-preview style: padded hairline frame, mono index, coloured category dot. */
export function WorkCard({ project: p, index }: { project: Project; index: number }) {
  const [active, setActive] = useState(false);
  const group = workGroup(p);
  const cs = caseStudyFor(p.slug);
  const live = !p.cover;

  return (
    <div
      className="frame-card group relative flex h-full flex-col"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={() => setActive(false)}
    >
      <Link href={`/work/${p.slug}/`} aria-label={`${p.title}${cs ? " — case study" : ""}`} className="block rounded-[10px] focus-visible:outline-offset-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
          {live ? (
            <LiveStage project={p} />
          ) : (
            <HoverVideo poster={p.cover} src={p.previewVideo} alt={p.coverAlt} active={active} className="h-full w-full" />
          )}
          {live && (
            <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
              Live {p.riveFile ? "Rive" : "Lottie"}
            </span>
          )}
        </div>
      </Link>
      <div className="grid flex-1 grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-0.5 px-2 pb-2 pt-3.5">
        <h3 className="text-[17px] font-semibold leading-snug tracking-tight">
          <Link href={`/work/${p.slug}/`} tabIndex={-1} className="after:absolute after:inset-0 after:content-['']">
            {p.title}
          </Link>
        </h3>
        <span className="font-mono text-xs text-[#71717a]">{String(index + 1).padStart(2, "0")}</span>
        <p className="col-span-2 flex items-center gap-2 text-[13px] text-[#a1a1aa]">
          <span aria-hidden className="h-[7px] w-[7px] flex-none rounded-full" style={{ background: groupColor[group] }} />
          {[group, ...p.categories.filter((c) => c !== "Video" && c !== group)].join(" · ")}
        </p>
        <span className="col-span-2 mt-2.5 text-[13px] font-medium text-[var(--accent)]">
          {cs ? "Open case study" : live ? "Open and play" : "View project"} <span aria-hidden>→</span>
        </span>
      </div>
    </div>
  );
}

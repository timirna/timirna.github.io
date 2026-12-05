"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import type { Project } from "@/types/project";
import { RivePlayer } from "@/components/media/RivePlayer";
import { LottiePlayer } from "@/components/media/LottiePlayer";
import { LazyLoopVideo } from "@/components/work/LazyLoopVideo";
import { riveHintsFor } from "@/data/rive-hints";
import { cn } from "@/lib/utils";

/** The best moving preview a project has: a live .riv, a live Lottie, a looping clip, or its poster. */
export function ProjectMedia({ project: p, className, contain }: { project: Project; className?: string; contain?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "200px 0px" });

  if (p.riveFile) {
    return (
      <div ref={ref} className={cn("relative", className)}>
        {near && (
          <RivePlayer
            src={p.riveFile}
            stateMachine={p.riveStateMachine}
            artboard={p.riveArtboard}
            label={p.coverAlt}
            hints={riveHintsFor(p.riveStateMachine)}
            className="absolute inset-0"
            canvasClassName="h-full"
          />
        )}
      </div>
    );
  }
  if (!p.cover && p.lottieFiles?.length) {
    return (
      <div ref={ref} className={cn("relative p-[8%]", className)}>
        {near && <LottiePlayer files={p.lottieFiles.slice(0, 1)} label={p.coverAlt} className="h-full" stageClassName="h-full" />}
      </div>
    );
  }
  if (p.previewVideo) {
    return <LazyLoopVideo src={p.previewVideo} poster={p.cover} className={className} />;
  }
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; covers can be animated */}
      <img src={p.cover} alt={p.coverAlt} loading="lazy" decoding="async" className={cn("absolute inset-0 h-full w-full", contain ? "object-contain p-[6%]" : "object-cover")} />
    </div>
  );
}

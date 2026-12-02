"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** Muted looping video that loads when it nears the viewport and pauses when off-screen. Poster only under reduced motion. */
export function LazyLoopVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useInView(box, { margin: "200px 0px", once: true });
  const visible = useInView(box);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (visible && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [visible, reduce, near]);

  return (
    <div ref={box} className={cn("relative overflow-hidden bg-white/5", className)}>
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element -- static export
        <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {near && !reduce && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
        />
      )}
    </div>
  );
}

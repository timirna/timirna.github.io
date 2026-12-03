"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useCanHover } from "@/hooks/useCanHover";
import { cn } from "@/lib/utils";

/**
 * Poster that plays a muted clip while hovered or focused (desktop only).
 * The clip's metadata is fetched lazily once the card is near the viewport; touch devices keep the static poster.
 */
export function HoverVideo({
  poster,
  src,
  alt,
  active,
  className,
}: {
  poster: string;
  src?: string;
  alt: string;
  active: boolean;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const near = useInView(box, { margin: "300px 0px", once: true });
  const canHover = useCanHover();
  const reduce = useReducedMotion();
  const enabled = !!src && canHover && !reduce;
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (enabled && active) {
      v.currentTime = 0;
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- mirrors the media element
      setPlaying(false);
    }
  }, [active, enabled]);

  return (
    <div ref={box} className={cn("relative overflow-hidden bg-white/5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; posters can be animated GIFs */}
      <img src={poster} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      {enabled && near && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-500", playing ? "opacity-100" : "opacity-0")}
        />
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { VideoDialog } from "@/components/media/VideoDialog";
import { cn } from "@/lib/utils";

export function ShowreelButton({ className, label = "Watch showreel" }: { className?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn("btn btn-ghost", className)}>
        <span aria-hidden>▶</span> {label}
      </button>
      <VideoDialog open={open} onClose={() => setOpen(false)} src="/reel/showreel.mp4" poster="/reel/showreel-poster.jpg" title="Showreel" />
    </>
  );
}

"use client";

import { useState } from "react";
import type { Film } from "@/data/projects";
import { VideoDialog } from "@/components/media/VideoDialog";

export function FilmGrid({ films }: { films: Film[] }) {
  const [open, setOpen] = useState<Film | null>(null);
  return (
    <>
      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {films.map((f) => (
          <li key={f.src}>
            <button type="button" onClick={() => setOpen(f)} className="card card-hover block w-full overflow-hidden text-left">
              <div className="relative aspect-video bg-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span aria-hidden className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-tomato text-white">
                  ▶
                </span>
                <span className="pill absolute bottom-3 right-3 bg-white">{f.duration}</span>
              </div>
              <div className="border-t-2 border-ink p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{f.kind}</p>
                <p className="font-display mt-1 text-xl font-bold tracking-[-0.02em]">{f.title}</p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#3d3832]">{f.blurb}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <VideoDialog open={!!open} onClose={() => setOpen(null)} src={open?.src ?? ""} poster={open?.poster} title={open?.title ?? "Film"} />
    </>
  );
}

"use client";

import { useState } from "react";
import type { Project } from "@/types/project";
import { ProjectCard, kindOf } from "./ProjectCard";
import { cn } from "@/lib/utils";

const filters = ["All", "Rive", "Lottie", "Film", "Web"] as const;
const tints = ["var(--mint)", "var(--lilac)", "var(--sky)", "var(--peach)", "var(--sun)"];

export function WorkBrowser({ projects }: { projects: Project[] }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => f === "All" || kindOf(p) === f);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-7 gap-y-2">
        {filters.map((name) => {
          const n = name === "All" ? projects.length : projects.filter((p) => kindOf(p) === name).length;
          if (!n) return null;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={f === name}
              onClick={() => setF(name)}
              className={cn("min-h-11 text-[15px] font-bold transition-colors", f === name ? "text-ink" : "text-muted hover:text-ink")}
            >
              {name} <sup className={cn("text-[10px]", f === name ? "text-tomato" : "text-muted")}>{n}</sup>
            </button>
          );
        })}
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2">
        {shown.map((p, i) => (
          <li key={p.slug} className={cn("reveal", i % 2 === 1 && "md:mt-28")}>
            <ProjectCard project={p} tint={tints[i % tints.length]} mediaClassName={i % 4 === 0 || i % 4 === 3 ? "aspect-[4/5]" : "aspect-[4/3]"} />
          </li>
        ))}
      </ul>
    </>
  );
}

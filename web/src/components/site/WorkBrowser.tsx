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
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((name) => {
          const n = name === "All" ? projects.length : projects.filter((p) => kindOf(p) === name).length;
          if (!n) return null;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={f === name}
              onClick={() => setF(name)}
              className={cn("chip min-h-11 px-5 text-[15px]", f === name ? "bg-ink text-white" : "hover:bg-sun")}
            >
              {name} <span className={cn("text-xs", f === name ? "text-white/70" : "text-muted")}>{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.slug} className="h-[360px]">
            <ProjectCard project={p} tint={tints[i % tints.length]} className="h-full" />
          </li>
        ))}
      </ul>
    </>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gridProjects, workGroup, workGroups, type WorkGroup } from "@/data/work";
import { WorkCard } from "./WorkCard";

/** Filterable work grid. Cards play a muted clip on hover (desktop) and stay static posters on touch. */
export function WorkGrid({ limit }: { limit?: number }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<WorkGroup | "All">("All");
  const counts = Object.fromEntries(workGroups.map((g) => [g, gridProjects.filter((p) => workGroup(p) === g).length])) as Record<WorkGroup, number>;
  const matching = filter === "All" ? gridProjects : gridProjects.filter((p) => workGroup(p) === filter);
  const list = filter === "All" && limit ? matching.slice(0, limit) : matching;

  return (
    <div>
      <div role="group" aria-label="Filter work by category" className="row-scroller flex gap-2 overflow-x-auto pb-1">
        {(["All", ...workGroups] as const).map((g) => (
          <button key={g} type="button" className="pill shrink-0" aria-pressed={filter === g} onClick={() => setFilter(g)}>
            {g}
            <span className="font-mono text-[11px] opacity-60">{g === "All" ? gridProjects.length : counts[g]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {list.length} projects{filter !== "All" ? ` in ${filter}` : ""}.
      </p>
      <motion.ul layout={!reduce} className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : Math.min(i, 8) * 0.03 }}
              className="min-w-0"
            >
              <WorkCard project={p} index={i} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {limit && filter === "All" && matching.length > limit && (
        <div className="mt-10 flex justify-center">
          <Link href="/work/" className="pill">
            View all {matching.length} projects <span aria-hidden>→</span>
          </Link>
        </div>
      )}
    </div>
  );
}

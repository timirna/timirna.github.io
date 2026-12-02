import type { Metadata } from "next";
import { WorkGrid } from "@/components/work/WorkGrid";
import { Reveal } from "@/components/ui/Reveal";
import { gridProjects, workGroup, workGroups } from "@/data/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Rive characters, Lottie animation, UI motion, 2D explainers and logo animation by Timir.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <div className="px-4 pb-24 pt-28 md:px-12 md:pt-36">
      <Reveal>
        <p className="kicker">
          <span className="dot" /> Selected work
        </p>
        <h1 className="mt-4 max-w-[14ch] text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Everything I&apos;ve set in motion.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-[#a1a1aa]">
          Live Rive characters, Lottie, explainers and logo animation. Hover a card to preview it, open one for the full story.
        </p>
        <div className="facts mt-10 max-w-3xl">
          <div>
            <b>{gridProjects.length}</b>projects
          </div>
          {workGroups.map((g) => (
            <div key={g}>
              <b>{gridProjects.filter((p) => workGroup(p) === g).length}</b>
              {g}
            </div>
          ))}
        </div>
      </Reveal>
      <div className="mt-12">
        <WorkGrid />
      </div>
    </div>
  );
}

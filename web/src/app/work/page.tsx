import type { Metadata } from "next";
import { gridProjects } from "@/data/work";
import { WorkBrowser } from "@/components/site/WorkBrowser";

export const metadata: Metadata = {
  title: "Work",
  description: "Rive characters, Lottie animation, product films and web work by Timir Deb Nath.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <div className="container-page pb-8 pt-8 md:pt-14">
      <p className="eyebrow mb-5">Work</p>
      <h1 className="h-display max-w-4xl text-[clamp(3rem,7vw,6rem)]">
        Everything I&apos;ve set in <span className="text-tomato">motion.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">Live Rive characters, Lottie, product films and web. Cards marked live are real files you can play with.</p>
      <div className="mt-12">
        <WorkBrowser projects={gridProjects} />
      </div>
    </div>
  );
}

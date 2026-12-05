import type { Metadata } from "next";
import { demos } from "@/data/playground";
import { RivePlayer } from "@/components/media/RivePlayer";
import { LottiePlayer } from "@/components/media/LottiePlayer";

export const metadata: Metadata = {
  title: "Playground",
  description: "Interactive Rive and Lottie files by Timir: play with the real state machines.",
  alternates: { canonical: "/playground/" },
};

const tints = ["bg-lilac", "bg-mint", "bg-sun", "bg-sky", "bg-[#f1eff8]", "bg-peach"];

export default function PlaygroundPage() {
  return (
    <div className="container-page pb-8 pt-8 md:pt-14">
      <p className="eyebrow mb-6">Playground</p>
      <h1 className="h-display text-[clamp(4.5rem,13vw,11rem)]">play</h1>
      <p className="mt-6 max-w-2xl text-lg text-body">
        Real Rive and Lottie files, running live. Every control is read from the file itself: if a rig exposes an input, you can drive it here, the same
        way your app would.
      </p>
      <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {demos.map((d, i) => (
          <li key={d.id} id={d.id} className="card scroll-mt-28 p-5 md:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-ink">{d.title}</h2>
                <p className="mt-1 text-[15px] text-muted">{d.blurb}</p>
              </div>
              <span className="pill">{d.kind === "rive" ? "Rive" : "Lottie"}</span>
            </div>
            {d.kind === "rive" ? (
              <RivePlayer
                src={d.src}
                stateMachine={d.stateMachine}
                artboard={d.artboard}
                label={d.title}
                showControls
                hints={d.hints}
                canvasClassName={`aspect-square rounded-[4px] ${tints[i]}`}
                fallbackHref={d.demo}
              />
            ) : (
              <LottiePlayer files={d.files} label={d.title} showControls stageClassName={`aspect-square rounded-[4px] p-6 ${tints[i]}`} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

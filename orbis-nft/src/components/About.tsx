import { BgVideo } from "./BgVideo";

const ABOUT_VIDEO =
  `${import.meta.env.BASE_URL}videos/about.mp4`;

const copy = "A digital object fixed beyond time and place. An exploration of distance, form, and silence in space";

function Faded({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-6 ${className}`} aria-hidden>
      {[0, 1].map((i) => (
        <p key={i} className="max-w-[266px] font-mono text-[14px] uppercase text-[#010828] opacity-10 lg:text-[16px] lg:text-cream">
          {copy}
        </p>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <BgVideo src={ABOUT_VIDEO} />
      <div className="relative mx-auto flex min-h-screen max-w-[1831px] flex-col justify-between px-4 py-16 sm:px-8 md:py-20 lg:px-16 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="relative w-fit">
            <h2 className="font-grotesk text-[32px] uppercase leading-[1] sm:text-[44px] md:text-[52px] lg:text-[60px]">
              Hello!
              <br />
              I&apos;m orbis
            </h2>
            <span className="absolute -bottom-6 -right-16 -rotate-2 font-condiment text-[36px] text-neon mix-blend-exclusion sm:-right-20 sm:text-[48px] md:text-[58px] lg:-bottom-8 lg:-right-24 lg:text-[68px]">
              Orbis
            </span>
          </div>
          <p className="max-w-[266px] font-mono text-[14px] uppercase text-cream lg:text-[16px]">{copy}</p>
        </div>

        <div className="mt-24 flex flex-row justify-between">
          <Faded />
          <Faded className="hidden lg:flex" />
        </div>
      </div>
    </section>
  );
}

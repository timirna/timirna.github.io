import { BgVideo } from "./BgVideo";
import { SocialButtons } from "./SocialButtons";

const HERO_VIDEO =
  `${import.meta.env.BASE_URL}videos/hero.mp4`;

const links = ["Homepage", "Gallery", "Buy NFT", "FAQ", "Contact"];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden rounded-b-[32px]">
      <BgVideo src={HERO_VIDEO} />

      <div className="relative mx-auto flex min-h-screen max-w-[1831px] flex-col px-4 sm:px-8 lg:px-16">
        <header className="flex items-center justify-between py-6 lg:py-8">
          <a href="#" className="font-grotesk text-[16px] uppercase">
            Orbis.Nft
          </a>
          <nav aria-label="Main" className="liquid-glass hidden rounded-[28px] px-[52px] py-[24px] lg:block">
            <ul className="flex items-center gap-10">
              {links.map((l) => (
                <li key={l}>
                  <a href="#" className="font-grotesk text-[13px] uppercase transition-colors hover:text-neon">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {/* keeps the nav centred */}
          <span className="hidden w-[90px] lg:block" aria-hidden />
        </header>

        <SocialButtons className="absolute right-4 top-28 hidden flex-col gap-3 sm:right-8 lg:right-16 lg:flex" />

        <div className="flex flex-1 flex-col justify-center pb-16">
          <div className="relative max-w-[780px] lg:ml-32">
            <h1 className="font-grotesk text-[40px] uppercase leading-[1.05] sm:text-[60px] sm:leading-[1] md:text-[75px] lg:text-[90px]">
              Beyond earth
              <br />
              and ( its ) familiar boundaries
            </h1>
            <span className="absolute -bottom-6 right-0 -rotate-1 font-condiment text-[24px] text-neon opacity-90 mix-blend-exclusion sm:-bottom-8 sm:text-[32px] md:text-[40px] lg:-bottom-10 lg:right-8 lg:text-[48px]">
              Nft collection
            </span>
          </div>
          <SocialButtons className="mt-16 flex justify-center gap-3 lg:hidden" />
        </div>
      </div>
    </section>
  );
}

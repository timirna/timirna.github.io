import { socials } from "./SocialButtons";

const CTA_VIDEO =
  `${import.meta.env.BASE_URL}videos/cta.mp4`;

export function CTA() {
  return (
    <section className="relative">
      <video className="block h-auto w-full" src={CTA_VIDEO} autoPlay loop muted playsInline />

      <div className="absolute inset-0 mx-auto flex max-w-[1831px] items-center justify-end px-4 sm:px-8 lg:pl-[15%] lg:pr-[20%]">
        <div className="relative">
          <span className="absolute -left-2 -top-5 font-condiment text-[17px] text-neon mix-blend-exclusion sm:-top-8 sm:text-[30px] md:-top-10 md:text-[44px] lg:-left-10 lg:-top-14 lg:text-[68px]">
            Go beyond
          </span>
          <h2 className="font-grotesk text-[16px] uppercase leading-[1.05] sm:text-[28px] md:text-[40px] lg:text-[60px]">
            <span className="mb-4 block sm:mb-6 md:mb-8 lg:mb-12">Join us.</span>
            Reveal what&apos;s hidden.
            <br />
            Define what&apos;s next.
            <br />
            Follow the signal.
          </h2>
        </div>
      </div>

      <div className="liquid-glass absolute bottom-[12%] left-[8%] flex flex-col rounded-[0.5rem] sm:bottom-[14%] sm:rounded-[0.75rem] md:bottom-[16%] md:rounded-[1rem] lg:bottom-[20%] lg:rounded-[1.25rem]">
        {socials.map(({ label, href, Icon }, i) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className={`flex h-[7vw] w-[14vw] items-center justify-center transition-colors hover:bg-white/10 sm:h-[4.5rem] sm:w-[14.375rem] md:h-[3.375rem] md:w-[10.78125rem] lg:h-[5.25rem] lg:w-[16.77rem] ${
              i < socials.length - 1 ? "border-b border-white/10" : ""
            }`}
          >
            <Icon className="h-3 w-3 sm:h-5 sm:w-5" />
          </a>
        ))}
      </div>
    </section>
  );
}

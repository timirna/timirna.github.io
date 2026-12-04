const cards = [
  {
    src: `${import.meta.env.BASE_URL}videos/collection-1.mp4`,
    score: "8.7/10",
  },
  {
    src: `${import.meta.env.BASE_URL}videos/collection-2.mp4`,
    score: "9/10",
  },
  {
    src: `${import.meta.env.BASE_URL}videos/collection-3.mp4`,
    score: "8.2/10",
  },
];

export function Collection() {
  return (
    <section className="bg-[#010828]">
      <div className="mx-auto max-w-[1831px] px-4 py-16 sm:px-8 md:py-20 lg:px-16 lg:py-24">
        <div className="mb-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between lg:mb-16">
          <h2 className="font-grotesk text-[32px] uppercase leading-[1.1] sm:text-[44px] md:text-[52px] lg:text-[60px]">
            Collection of
            <br />
            <span className="ml-12 sm:ml-24 lg:ml-32">
              <span className="font-condiment normal-case text-neon">Space</span> objects
            </span>
          </h2>

          <a href="#" className="group w-fit">
            <span className="flex items-center gap-3 font-grotesk uppercase">
              <span className="text-[32px] leading-none sm:text-[44px] lg:text-[60px]">See</span>
              <span className="flex flex-col text-[20px] leading-none sm:text-[28px] lg:text-[36px]">
                <span>All</span>
                <span>Creators</span>
              </span>
            </span>
            <span className="mt-2 block h-[6px] w-full bg-neon transition-opacity group-hover:opacity-80 lg:h-[10px]" />
          </a>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.src} className="liquid-glass rounded-[32px] p-[18px] transition-colors hover:bg-white/10">
              <div className="relative overflow-hidden rounded-[24px] pb-[100%]">
                <video className="absolute inset-0 h-full w-full object-cover" src={c.src} autoPlay loop muted playsInline />
                <div className="liquid-glass absolute inset-x-3 bottom-3 flex items-center justify-between rounded-[20px] px-5 py-4">
                  <div>
                    <p className="font-grotesk text-[11px] uppercase text-cream/70">Rarity score:</p>
                    <p className="font-grotesk text-[16px]">{c.score}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`View object, rarity ${c.score}`}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] shadow-lg shadow-purple-500/50 transition-transform hover:scale-110"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

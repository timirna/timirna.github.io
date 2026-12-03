import { homeRows, projectsBySlugs, sohopayFilms, topPicks } from "@/data/projects";
import { Row } from "@/components/netflix/Row";
import { TitleCard } from "@/components/netflix/TitleCard";
import { TopTenRow } from "@/components/netflix/TopTenRow";
import { FilmRow } from "@/components/netflix/FilmRow";
import { ShowreelHero } from "@/components/series/ShowreelHero";
import { WorkGrid } from "@/components/work/WorkGrid";
import { Reveal } from "@/components/ui/Reveal";
import { ContinueExploring } from "@/components/series/ContinueExploring";
import { HomeRows } from "@/components/series/HomeRows";
import { FinalCTA } from "@/components/series/FinalCTA";

const rowIds = ["characters", "explainers", "lottie", "logos"];

export default function Home() {
  const rows: Record<string, React.ReactNode> = {
    continue: <ContinueExploring />,
    top: <TopTenRow title="Top 10 picks" projects={projectsBySlugs(topPicks)} />,
    films: <FilmRow title={`SohoPay — ${sohopayFilms.length} films`} note="Click to play" films={sohopayFilms} />,
  };
  homeRows.forEach((r, i) => {
    rows[rowIds[i]] = (
      <Row title={r.title} note={r.note} id={`row-${rowIds[i]}`}>
        {projectsBySlugs(r.slugs).map((p) => (
          <TitleCard key={p.slug} project={p} />
        ))}
      </Row>
    );
  });

  return (
    <>
      <ShowreelHero />
      <div className="relative z-10 mt-4">
        <HomeRows rows={rows} />
      </div>
      <section aria-labelledby="work-title" className="px-4 pb-24 pt-16 md:px-12 md:pt-24">
        <Reveal>
          <p className="kicker">
            <span className="dot" /> Selected work
          </p>
          <h2 id="work-title" className="mt-4 max-w-[16ch] text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Hover to preview. Open for the story.
          </h2>
        </Reveal>
        <div className="mt-10">
          <WorkGrid limit={9} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

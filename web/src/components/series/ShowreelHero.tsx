"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { profile } from "@/data/series";
import { site } from "@/data/site";
import { showreel } from "@/data/work";
import { VideoDialog } from "@/components/media/VideoDialog";
import { PlayIntro } from "./PlayIntro";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen showreel hero: a muted looping cut of the films on this site behind the TIMIR · THE SERIES title.
 * The loop loads after first paint and pauses off-screen; "Play showreel" opens the full cut with sound.
 */
export function ShowreelHero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const onScreen = useInView(section);
  const [src, setSrc] = useState<string | undefined>();
  const [ready, setReady] = useState(false);
  const [reel, setReel] = useState(false);
  const [intro, setIntro] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const shade = useTransform(scrollYProgress, [0, 1], [0.15, 0.9]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  // Lazy-load the loop once the page has painted.
  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setSrc(showreel.loop()), 150);
    return () => window.clearTimeout(id);
  }, [reduce]);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    if (onScreen) v.play().catch(() => {});
    else v.pause();
  }, [onScreen, src]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay: 0.15 + i * 0.09 },
  });

  return (
    <section ref={section} aria-labelledby="bb-title" className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-black">
      <motion.div style={{ y: lift }} className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src={showreel.poster()} alt="" className="absolute inset-0 h-full w-full object-cover" />
        {src && (
          <video
            ref={video}
            src={src}
            poster={showreel.poster()}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            tabIndex={-1}
            onPlaying={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </motion.div>
      <motion.div aria-hidden style={{ opacity: shade }} className="absolute inset-0 -z-10 bg-black" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,12,.82)_0%,rgba(10,10,12,.35)_55%,rgba(10,10,12,.1)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative z-10 px-4 pb-8 pt-32 md:px-12 md:pb-10">
        <motion.p {...item(0)} className="kicker">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src={profile.portrait} alt="" width={40} height={40} className="h-10 w-10 rounded-full border border-white/20 object-cover" />
          <span>
            <span className="font-brand mr-1 text-2xl normal-case tracking-normal text-red">T</span>
            Series · Motion designer
          </span>
        </motion.p>
        <motion.h1 {...item(1)} id="bb-title" className="font-brand mt-3 text-[clamp(6rem,19vw,17rem)] leading-[0.8] tracking-[0.01em] text-white">
          {profile.name}
        </motion.h1>
        <motion.p {...item(2)} className="mt-3 text-sm font-bold tracking-[0.55em] text-red">
          {profile.tagline}
        </motion.p>
        <motion.p {...item(3)} className="mt-6 max-w-xl text-[clamp(1.05rem,1.4vw,1.3rem)] leading-snug text-[#e4e4e7]">
          {profile.summary}
        </motion.p>
        <motion.div {...item(4)} className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setReel(true)}
            className="flex min-h-12 items-center gap-2.5 rounded-full bg-white px-7 text-base font-semibold text-black transition-colors duration-300 hover:bg-white/80"
          >
            <span aria-hidden className="text-sm">▶</span> Play showreel
          </button>
          <Link
            href="/work/"
            className="flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-black/30 px-7 text-base font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white/10"
          >
            View work
          </Link>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setIntro(true)}
            className="min-h-12 px-3 text-sm font-medium text-[#d4d4d8] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Watch the intro
          </button>
          <a
            href={site.dribbbleServices}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 px-3 py-3 text-sm font-medium text-[#d4d4d8] underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Rive mascots from $300 ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </motion.div>
        <motion.div {...item(5)} className="facts mt-10 max-w-3xl">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              {s.label}
            </div>
          ))}
          <div>
            <b>3</b>seasons · 2014 – now
          </div>
        </motion.div>
      </div>

      <VideoDialog open={reel} onClose={() => setReel(false)} src={reel ? showreel.full() : ""} poster={showreel.poster()} title="Timir — showreel" />
      {intro && <PlayIntro onClose={() => setIntro(false)} />}
    </section>
  );
}

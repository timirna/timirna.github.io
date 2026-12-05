"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { RivePlayer, type RiveHandle } from "@/components/media/RivePlayer";
import { catHints } from "@/data/rive-hints";

/** The live Silver Tabby: follows the pointer, and reacts to the buttons below it. */
export function HeroCat() {
  const cat = useRef<RiveHandle>(null);
  const [ready, setReady] = useState(false);
  const fire = (name: string) => cat.current?.fire(name);
  const btn = "rounded-[4px] bg-deep/85 px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur transition-colors hover:bg-tomato";

  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-lilac md:aspect-square">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#d6d0f2_0%,transparent_65%)]" />
        <RivePlayer
          src="/animations/rive/cat.riv"
          stateMachine="Cat_SM"
          label="Silver Tabby, a live Rive cat that follows your cursor"
          hints={catHints}
          handleRef={cat}
          onReady={() => setReady(true)}
          className="absolute inset-[6%_6%_16%]"
          canvasClassName="h-full"
        />
        <span className="absolute left-4 top-4 rounded-[4px] bg-tomato px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white">● Live Rive</span>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-2">
          <span className={btn + " pointer-events-none"}>👀 Move your cursor</span>
          {ready && (
            <>
              <button type="button" onClick={() => fire("Happy")} className={btn}>
                Make it happy
              </button>
              <button type="button" onClick={() => fire("Blink")} className={btn}>
                Blink
              </button>
            </>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">
        Not a video: one small .riv file running live in your browser.{" "}
        <Link href="/work/silver-tabby-cat/" className="font-bold text-ink underline decoration-tomato decoration-2 underline-offset-4 hover:text-tomato">
          How it&apos;s built
        </Link>
      </p>
    </div>
  );
}

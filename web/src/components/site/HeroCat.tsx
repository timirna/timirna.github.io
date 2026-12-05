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

  return (
    <div className="relative">
      <div className="card relative aspect-square overflow-hidden rounded-[36px] bg-lilac">
        <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#b6a2ff]" />
        <div aria-hidden className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-[#d8ccff]" />
        <RivePlayer
          src="/animations/rive/cat.riv"
          stateMachine="Cat_SM"
          label="Silver Tabby, a live Rive cat that follows your cursor"
          hints={catHints}
          handleRef={cat}
          onReady={() => setReady(true)}
          className="absolute inset-[6%_6%_14%]"
          canvasClassName="h-full"
        />
        <span className="pill absolute right-4 top-4 rotate-[5deg] border-2 bg-tomato px-3 py-1.5 text-[13px] text-white">live Rive ✦</span>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-2">
          <span className="pill border-2 bg-white px-3 py-2 text-[13px]">👀 Move your cursor</span>
          {ready && (
            <>
              <button type="button" onClick={() => fire("Happy")} className="pill border-2 bg-white px-3 py-2 text-[13px] hover:bg-sun">
                Make it happy
              </button>
              <button type="button" onClick={() => fire("Blink")} className="pill border-2 bg-white px-3 py-2 text-[13px] hover:bg-sun">
                Blink
              </button>
            </>
          )}
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-muted">
        Not a video: one small .riv file running live in your browser.{" "}
        <Link href="/work/silver-tabby-cat/" className="font-semibold text-ink underline decoration-tomato decoration-2 underline-offset-4">
          How it&apos;s built →
        </Link>
      </p>
    </div>
  );
}

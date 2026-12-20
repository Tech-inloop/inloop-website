"use client";

// One big sentence about what we make; each word opens a piece of that work. Moves on by itself until hovered.
import { useEffect, useState } from "react";
import { photo } from "@/data/placements";
import Media from "@/components/work/Media";

const WORDS = [
  { word: "films", vid: "flyball/film-party-boy", from: 3 },
  { word: "stores", img: "/images/websites/parts/rzz.webp" },
  { word: "reels", vid: "feminista/video-4" },
  { word: "ads", img: photo("khuraak/ad1") },
];

export default function WorkSentence() {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((i) => (i + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, [held]);
  const piece = (i) => {
    const w = WORDS[i];
    const on = i === at;
    return (
      <button type="button" aria-pressed={on} onMouseEnter={() => (setHeld(true), setAt(i))} onMouseLeave={() => setHeld(false)} onClick={() => setAt(i)} className="inline cursor-pointer whitespace-nowrap">
        <span className={`relative mr-[0.16em] inline-block h-[0.8em] align-[-0.06em] overflow-hidden rounded-[0.2em] bg-[#131315] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "w-[2.3em]" : "w-[0.5em]"}`}>
          <Media vid={w.vid} from={w.from} img={w.img} w={640} className="absolute left-1/2 top-0 h-full w-[2.3em] max-w-none -translate-x-1/2 object-cover" />
        </span>
        <span className={`transition-colors duration-500 ${on ? "text-[var(--brand)]" : ""}`}>{w.word}</span>
      </button>
    );
  };
  return (
    <section className="flex min-h-screen flex-col justify-center bg-black px-5 py-24 lg:px-14">
      <h2 className="text-[46px] font-medium leading-[1.12] tracking-[-0.05em] lg:min-h-[4.5em] lg:text-[clamp(84px,9.2vw,156px)]">
        We make {piece(0)}, {piece(1)}, {piece(2)} and {piece(3)} people stop for.
      </h2>
    </section>
  );
}

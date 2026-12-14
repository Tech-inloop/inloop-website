"use client";

import { useEffect, useRef, useState } from "react";
import { REELS } from "@/data/reels";
import { posterOf } from "@/lib/media";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";

const STEPS = ["Hook", "Demo", "CTA"];

/** The clip with its hook, demo and CTA as captions, like a story ad. */
function Clip({ reel, index }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  // Loads and plays (muted) only while the card is on screen
  useEffect(() => {
    const vid = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? vid.play().catch(() => {}) : vid.pause()), { threshold: 0.35 });
    io.observe(vid);
    return () => io.disconnect();
  }, []);

  const toggle = () => (ref.current.paused ? ref.current.play().catch(() => {}) : ref.current.pause());

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${playing ? "Pause" : "Play"} the ${reel.industry} video ad`}
      data-cursor={playing ? "Pause" : "Play"}
      style={{ "--i": index }}
      className="relative flex aspect-[4/5] w-full cursor-pointer flex-col overflow-hidden p-4 text-left"
    >
      <video
        ref={ref}
        src={reel.src}
        poster={posterOf(reel.src)}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
      />
      <span className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(6,6,7,0.55),rgba(6,6,7,0.05)_30%,rgba(6,6,7,0.15)_55%,rgba(6,6,7,0.88))]" />
      <span className="relative z-[2] flex w-full gap-[5px]">
        {STEPS.map((s) => <i key={s} className="aiv-seg relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/20" />)}
      </span>
      <span className="relative z-[2] mt-auto block min-h-[84px] w-full">
        {reel.scenes.map((line, i) => (
          <span key={STEPS[i]} className="aiv-scene absolute inset-x-0 bottom-0 block">
            <span className="mb-1 block text-[12px] text-white/70">{STEPS[i]}</span>
            <span className="block text-[18px] font-medium leading-tight text-white">{line}</span>
          </span>
        ))}
      </span>
    </button>
  );
}

/** No clip yet: the same three lines, all at once. */
function Script({ reel }) {
  return (
    <dl className="flex flex-col gap-6 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(129,140,248,0.28),transparent_65%)] p-6 md:min-h-[320px] md:p-7">
      {reel.scenes.map((line, i) => (
        <div key={STEPS[i]}>
          <dt className="text-[13px] text-[var(--brand)]">{STEPS[i]}</dt>
          <dd className={`mt-1 leading-[1.3] text-white ${i ? "text-[16px] font-light" : "text-[22px] font-medium"}`}>{line}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomeReels() {
  return (
    <section id="reels" className="bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap">
        <RevealLines lines={["Video ads and UGC that stop the scroll"]} className="gs-h2" />
        <FadeUp delay={0.15}>
          <p className="mt-6 max-w-[712px] text-[18px] font-light leading-[1.5] text-white/80">
            UGC hooks, product demos and story ads, scripted, shot and edited by our team, then tuned for performance on every feed. Each card shows the hook, the demo and the call to action.
          </p>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {REELS.map((reel, i) => (
            <FadeUp key={reel.industry} delay={(i % 4) * 0.08} className={reel.src ? "lg:col-span-3" : "lg:col-span-4"}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#0e0e0f] transition-colors duration-500 hover:border-white/25">
                {reel.src ? <Clip reel={reel} index={i} /> : <Script reel={reel} />}
                <div className="flex-1 border-t border-white/10 bg-[#16161a] px-5 py-5">
                  <h3 className="text-[18px] font-semibold leading-[1.25] text-white">{reel.industry}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-white/60">For {reel.who}</p>
                  <p className="mt-2.5 text-[15px] leading-[1.45] text-white/90">{reel.format}</p>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

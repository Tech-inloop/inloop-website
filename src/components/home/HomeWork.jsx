"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { BRAND_WORK, workImage, workPoster, workVideo } from "@/data/brandWork";

const SHAPE = { p: "aspect-[4/5]", s: "aspect-square", r: "aspect-[9/16]", w: "aspect-video" };
const FIRST = 7; // a taste of each brand; the full portfolio is shared on request
const guard = { onContextMenu: (e) => e.preventDefault(), onDragStart: (e) => e.preventDefault() };

/** Small Inloop mark on every piece, so a screenshot still says whose work it is */
const Mark = () => <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-3 select-none font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 [text-shadow:0_1px_4px_rgba(0,0,0,0.7)]">Inloop Media</span>;

function PlayMark({ long }) {
  return (
    <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium backdrop-blur">
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor"><path d="M3 1.8v8.4L10 6z" /></svg>
      {long ? "Film" : "Video"}
    </span>
  );
}

/** One piece of work in the wall. Videos play (muted) while the mouse is over them. */
function Tile({ brand, item: [kind, file, shape], open }) {
  const vid = useRef(null);
  const isVideo = kind !== "i";
  const hover = (on) => {
    const v = vid.current;
    if (!v) return;
    if (on) v.play().catch(() => {});
    else v.pause();
  };
  return (
    <button
      type="button"
      onClick={open}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
      aria-label={`Open ${brand.name} ${isVideo ? "video" : "creative"}`}
      {...guard}
      className={`group relative mb-3 block w-full cursor-pointer overflow-hidden rounded-[14px] bg-[#131315] ring-1 ring-white/10 [break-inside:avoid] lg:mb-4 ${SHAPE[shape]}`}
    >
      {isVideo ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={workPoster(brand.slug, file)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          {kind === "v" && <video ref={vid} src={workVideo(brand.slug, file)} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
          <PlayMark long={kind === "l"} />
          <Mark />
        </>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={workImage(brand.slug, file)} alt={`${brand.name} creative by Inloop Media`} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          <Mark />
        </>
      )}
    </button>
  );
}

/** The last tile: the rest of the brand's work, blurred, with a way to ask for it */
function Locked({ brand, more }) {
  const [kind, file] = brand.items[FIRST];
  return (
    <a href="/contact#form" className="group relative mb-3 block aspect-[4/5] w-full overflow-hidden rounded-[14px] bg-[#131315] ring-1 ring-white/10 [break-inside:avoid] lg:mb-4" {...guard}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={kind === "i" ? workImage(brand.slug, file, 120) : workPoster(brand.slug, file, 120)} alt="" draggable={false} className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-50" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>
        <span className="text-[22px] font-medium leading-tight lg:text-[26px]">+{more} more</span>
        <span className="max-w-[220px] text-[14px] leading-snug text-white/70">The full {brand.name} portfolio is shared on a call.</span>
        <span className="mt-1 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-black transition-transform group-hover:scale-105">Ask for it</span>
      </span>
    </a>
  );
}

/** Full-size view with next / previous. Videos play with sound here. */
function Viewer({ brand, at, setAt }) {
  const n = Math.min(brand.items.length, FIRST);
  const go = useCallback((d) => setAt((i) => (i + d + n) % n), [n, setAt]);
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") setAt(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
    };
  }, [go, setAt]);
  const [kind, file, shape] = brand.items[at];
  const box = shape === "w" ? "w-[min(92vw,calc(82svh*16/9))]" : shape === "s" ? "w-[min(92vw,82svh)]" : shape === "p" ? "w-[min(92vw,calc(82svh*4/5))]" : "w-[min(92vw,calc(82svh*9/16))]";
  const arrow = "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white/20";

  return (
    <div role="dialog" aria-modal="true" aria-label={`${brand.name} work`} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm" onClick={() => setAt(null)}>
      <div className={`relative ${box}`} onClick={(e) => e.stopPropagation()}>
        <div {...guard} className={`relative select-none overflow-hidden rounded-[14px] bg-[#131315] ${SHAPE[shape]}`}>
          {kind === "i" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={workImage(brand.slug, file, 900)} alt={`${brand.name} creative by Inloop Media`} draggable={false} className="h-full w-full object-contain" />
          ) : (
            <video key={file} src={workVideo(brand.slug, file)} poster={workPoster(brand.slug, file, 1280)} controls controlsList="nodownload noplaybackrate" disablePictureInPicture autoPlay playsInline className="h-full w-full bg-black object-contain" />
          )}
          <Mark />
        </div>
        <div className="mt-3 flex items-center justify-between text-[13px] text-white/60">
          <span>{brand.name} · {brand.did}</span>
          <span className="font-mono">{at + 1} / {n}</span>
        </div>
      </div>
      <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }} className={`${arrow} left-3 lg:left-8`}>
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M10 3 5 8l5 5" /></svg>
      </button>
      <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }} className={`${arrow} right-3 lg:right-8`}>
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m6 3 5 5-5 5" /></svg>
      </button>
      <button type="button" aria-label="Close" onClick={() => setAt(null)} className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-white/20 lg:right-8 lg:top-8">
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m4 4 8 8M12 4l-8 8" /></svg>
      </button>
    </div>
  );
}

/** Our work, brand by brand: pick a brand, see everything we made for it. */
export default function HomeWork() {
  const [b, setB] = useState(0);
  const [at, setAt] = useState(null);
  const brand = BRAND_WORK[b];
  const items = brand.items.slice(0, FIRST);
  const more = brand.items.length - items.length;
  const pick = (i) => setB(i);
  // "#work-evara" (from the brands list) opens that brand's tab
  useEffect(() => {
    const open = () => {
      const i = BRAND_WORK.findIndex((w) => `#work-${w.slug}` === window.location.hash);
      if (i < 0) return;
      pick(i);
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <section id="work" className="bg-[#000000] py-[100px]">
      <div className="gs-wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <RevealLines lines={["Our work, brand by brand"]} className="gs-h2" />
          <FadeUp delay={0.15}>
            <p className="max-w-[420px] text-[16px] leading-[1.5] text-white/70 lg:text-[18px]">A few pieces from each brand we work with. Pick a brand to see a sample; the full portfolio is shared on a call.</p>
          </FadeUp>
        </div>

        <div role="tablist" aria-label="Brands" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:mt-12 lg:flex-wrap lg:px-0">
          {BRAND_WORK.map((w, i) => (
            <button key={w.slug} type="button" role="tab" aria-selected={i === b} onClick={() => pick(i)} className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium transition-colors lg:px-5 lg:text-[15px] ${i === b ? "bg-white text-black" : "text-white/70 ring-1 ring-white/15 hover:text-white hover:ring-white/40"}`}>
              {w.name}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:mt-8">
          <span className="text-[20px] font-medium lg:text-[24px]">{brand.name}</span>
          <span className="text-[15px] text-white/55">{brand.what} · {brand.did}</span>
        </div>

        <div key={brand.slug} className="mt-6 columns-2 gap-3 sm:columns-3 lg:columns-4 lg:gap-4">
          {items.map((item, i) => <Tile key={item[1]} brand={brand} item={item} open={() => setAt(i)} />)}
          {more > 0 && <Locked brand={brand} more={more} />}
        </div>

      </div>
      {at !== null && <Viewer brand={brand} at={at} setAt={setAt} />}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RevealLines } from "@/components/home/SectionHead";
import { WEBSITES } from "@/data/websites";
import { CASE_STUDIES } from "@/data/caseStudies";
import { BRAND_WORK, workImage, workPoster } from "@/data/brandWork";

// Every brand we've worked with, on two moving strips. Case studies show their result; the rest show real work.
const BRANDS = [
  ...CASE_STUDIES.map((c) => ({ name: c.name, what: c.category.split(" · ")[0], did: c.card.result.replace(/\.$/, ""), stat: c.card.result.replace(/\.$/, ""), href: `/work/${c.slug}` })),
  ...WEBSITES.map((w) => ({ name: w.name, what: w.industry, did: w.built.split(", ")[0], img: w.img, href: w.url, out: true })),
];
// Brands from "Our work" that aren't listed yet: clicking opens their tab further down the page
const cover = (b) => {
  const [kind, file] = b.items.find((it) => it[0] === "i") || b.items[0];
  return kind === "i" ? workImage(b.slug, file, 680) : workPoster(b.slug, file, 680);
};
// A short clip for brands that have one: it plays on the card. Cut to 8 s, 360 wide, no sound (~150-300 KB each
// instead of ~2 MB), so the strip stays light.
const clipOf = (name) => {
  const b = BRAND_WORK.find((w) => w.name.toLowerCase() === name.toLowerCase());
  const v = b?.items.find((it) => it[0] === "v");
  return v && `https://res.cloudinary.com/ttndngfd/video/upload/q_auto:eco,w_360,du_8,ac_none/inloop/${b.slug}/${v[1]}.mp4`;
};
BRANDS.forEach((b) => (b.vid = clipOf(b.name)));
const known = (name) => BRANDS.some((x) => x.name.toLowerCase() === name.toLowerCase());
BRAND_WORK.filter((b) => b.slug !== "samples" && !known(b.name)).forEach((b) => BRANDS.push({ name: b.name, what: b.what, did: b.did, img: cover(b), vid: clipOf(b.name) }));

const half = Math.ceil(BRANDS.length / 2);
const ROWS = [BRANDS.slice(0, half), BRANDS.slice(half)];
const TILT = [-3, 2, -1.5, 3, -2.5, 1.5];

/** A card's clip: loads only once the strip is near, plays only while the card is on screen. */
function Clip({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { rootMargin: "0px 200px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110" />;
}

function Card({ b, i, near }) {
  const label = b.out ? `${b.name}, ${b.what} (opens their website)` : `${b.name} case study`;
  const cls = "group/card relative block h-[230px] w-[180px] shrink-0 overflow-hidden rounded-[18px] bg-[#131315] ring-1 ring-white/10 transition-[transform,opacity] duration-500 [transform:rotate(var(--r))] hover:z-10 hover:![transform:rotate(0deg)_scale(1.08)] group-hover/row:opacity-50 hover:!opacity-100 lg:h-[340px] lg:w-[270px] lg:rounded-[22px]";
  const style = { "--r": `${TILT[i % TILT.length]}deg` };
  const inner = b.stat ? (
    <div className="flex h-full flex-col justify-between bg-[var(--brand)] p-5 text-[#0a0a0a] lg:p-6">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Case study</span>
      <span className="text-[30px] font-medium leading-[1.02] tracking-[-0.03em] lg:text-[44px]">{b.stat}</span>
      <span>
        <span className="block text-[17px] font-medium leading-tight lg:text-[20px]">{b.name}</span>
        <span className="mt-1 block text-[13px] opacity-70">{b.what}</span>
      </span>
    </div>
  ) : (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {near && <img src={b.img} alt="" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover/card:scale-110" />}
      {near && b.vid && <Clip src={b.vid} poster={b.img} />}
      <span className="absolute inset-0 bg-[linear-gradient(transparent_45%,rgba(0,0,0,0.88))]" />
      <span className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
        <span className="block text-[18px] font-medium leading-tight tracking-[-0.02em] text-white lg:text-[22px]">{b.name}</span>
        <span className="mt-1 block text-[12px] text-white/65 lg:text-[13px]">{b.what}</span>
        <span className="mt-2 block max-h-0 overflow-hidden text-[13px] text-white/90 opacity-0 transition-all duration-500 group-hover/card:max-h-10 group-hover/card:opacity-100">{b.did} →</span>
      </span>
    </>
  );
  // Brands without a page or website: just the card
  if (!b.href) return <div className={cls} style={style}>{inner}</div>;
  return b.out ? (
    <a href={b.href} {...(b.out ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={label} className={cls} style={style}>{inner}</a>
  ) : (
    <Link href={b.href} aria-label={label} className={cls} style={style}>{inner}</Link>
  );
}

function Strip({ list, back, near }) {
  return (
    <div className="group/row flex w-max hover:[animation-play-state:paused] motion-reduce:animation-none" style={{ animation: `${back ? "oem-marquee-right" : "oem-marquee-left"} ${list.length * 5}s linear infinite` }}>
      {[0, 1].map((copy) => (
        <div key={copy} aria-hidden={copy === 1 || undefined} className="flex gap-5 pr-5 lg:gap-7 lg:pr-7">
          {list.map((b, i) => <Card key={b.name} b={b} i={i + (back ? 3 : 0)} near={near} />)}
        </div>
      ))}
    </div>
  );
}

export default function HomeBrands() {
  // Images and clips start loading a screen or two before the strip shows up: all at once, so no card
  // slides in empty (lazy loading waited for each card to come into view), but not on page load either.
  const box = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "1500px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={box} id="brands" className="relative overflow-hidden bg-[#000000] py-[90px] lg:py-[120px]">
      <div className="gs-wrap">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <RevealLines lines={["Brands we've worked with"]} className="gs-h2" />
          <p className="max-w-[380px] text-[16px] leading-[1.5] text-white/60 lg:text-[18px]">
            {BRANDS.length} brands across fashion, beauty, FMCG, travel, apps and more. Tap a card to see more.
          </p>
        </div>
      </div>

      <div className="relative mt-14 -rotate-[4deg] space-y-6 py-8 lg:mt-20 lg:space-y-8">
        <Strip list={ROWS[0]} near={near} />
        <Strip list={ROWS[1]} back near={near} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[12vw] bg-[linear-gradient(90deg,#000,transparent)]" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[12vw] bg-[linear-gradient(270deg,#000,transparent)]" />
      </div>
    </section>
  );
}

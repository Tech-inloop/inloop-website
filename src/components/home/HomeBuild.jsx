"use client";

import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink } from "@/components/gs/Blocks";

// One client, start to finish, in four cards: the brief, the moodboard, the website, the ad.
// All of it is Atmosfere Spaces (atmosfere.in). The brief's wording and the enquiry are examples, the photos and the site are real.
const IMG = "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_500/inloop/atmosfere/";
const SITE = "/images/websites/parts/atmosfere.webp";

function Brief() {
  return (
    <div className="absolute inset-[10%] -rotate-2 bg-white p-[8%] text-[#1a1a1a] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.5)]">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-50">Brief</span>
      <p className="mt-3 text-[20px] font-medium leading-[1.1] tracking-[-0.03em] lg:text-[22px]">More homeowners booking a site visit.</p>
      <ul className="mt-4 space-y-2 text-[12px] leading-snug">
        {["Who are they?", "Why us?", "What should they feel?"].map((q) => <li key={q} className="border-t border-black/10 pt-2">{q}</li>)}
      </ul>
    </div>
  );
}

function Moodboard() {
  return (
    <div className="absolute inset-[8%] grid grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${IMG}image-3.jpg`} alt="" loading="lazy" className="row-span-2 h-full min-h-0 w-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${IMG}image-9.jpg`} alt="" loading="lazy" className="h-full min-h-0 w-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${IMG}image-5.jpg`} alt="" loading="lazy" className="h-full min-h-0 w-full object-cover" />
      <div className="col-span-2 flex gap-2">
        {["#efe9df", "#2b2724", "#8a6a4f", "#9aa58c"].map((c) => <i key={c} style={{ background: c }} className="block h-7 flex-1 ring-1 ring-black/10" />)}
      </div>
    </div>
  );
}

function Website() {
  return (
    <div className="absolute inset-[8%] flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-1.5 bg-[#ececec] px-3 py-2">
        <i className="h-2 w-2 rounded-full bg-black/20" /><i className="h-2 w-2 rounded-full bg-black/20" /><i className="h-2 w-2 rounded-full bg-black/20" />
        <span className="mx-auto rounded bg-white px-2 py-0.5 text-[10px] text-black/60">atmosfere.in</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {/* the page scrolls down while you point at the card */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SITE} alt="The Atmosfere Spaces website, built by Inloop Media" loading="lazy" className="absolute inset-x-0 top-0 block w-full transition-transform duration-[4s] ease-in-out group-hover:-translate-y-[60%]" />
      </div>
    </div>
  );
}

function Ad() {
  return (
    <div className="absolute inset-y-[6%] left-1/2 w-[62%] -translate-x-1/2 rounded-[22px] bg-[#111] p-1.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)]">
      <div className="relative h-full overflow-hidden rounded-[17px] bg-white text-black">
        <div className="flex items-center gap-1.5 px-2.5 pb-1.5 pt-5">
          <i className="h-4 w-4 rounded-full bg-[#2b2724]" />
          <span className="text-[10px] font-semibold">atmosfere</span>
          <span className="ml-auto text-[9px] opacity-50">Sponsored</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}image-1.jpg`} alt="An Instagram ad for Atmosfere Spaces" loading="lazy" className="block aspect-[4/5] w-full object-cover" />
        <div className="flex items-center justify-between bg-[#2b2724] px-2.5 py-1.5 text-[10px] font-medium text-white">Get a quote <span>›</span></div>
        <div className="absolute inset-x-1.5 top-6 flex items-center gap-1.5 rounded-[10px] bg-white/95 p-1.5 shadow-lg transition-transform duration-500 group-hover:translate-y-1">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#2b2724] text-[9px] text-white">A</span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[10px] font-semibold">New enquiry</span>
            <span className="block truncate text-[9px] opacity-60">Home interiors, 3 BHK</span>
          </span>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  { label: "Strategy", line: "We study the market and plan what to build, and why.", href: "/services/branding", bg: "#ece7df", ink: "#0e0e10", Visual: Brief },
  { label: "Creative", line: "We design how the brand looks and feels.", href: "/services/content", bg: "#f4b9c7", ink: "#0e0e10", Visual: Moodboard },
  { label: "Tech", line: "We build the website, fast and ready to sell.", href: "/services/website", bg: "#818cf8", ink: "#0e0e10", Visual: Website },
  { label: "Growth", line: "We bring the right people to it, with ads and search.", href: "/services/performance", bg: "#d8412f", ink: "#fff", Visual: Ad },
];

/** We don't just consult, we build: one client's journey in four steps, left to right. */
export default function HomeBuild() {
  return (
    <section id="how" data-chapter="How we work" className="bg-[#000000] pb-[100px] pt-[40px]">
      <div className="gs-wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <RevealLines lines={["We don't just consult, we build"]} className="gs-h2 max-w-[760px]" />
          <FadeUp delay={0.15}>
            <p className="max-w-[420px] text-[16px] font-light leading-[1.55] text-white/70 md:text-[18px]">
              One team does all of it, so nothing gets lost on the way. Here is one client from start to finish: Atmosfere Spaces, from the first brief to the enquiries coming in.
            </p>
          </FadeUp>
        </div>

        <ol className="mt-12 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {STEPS.map(({ label, line, href, bg, ink, Visual }, i) => (
            <li key={label} className="relative">
              <FadeUp delay={i * 0.1} className="h-full">
                <article style={{ background: bg, color: ink }} className="group flex h-full flex-col overflow-hidden rounded-[22px]">
                  <div className="relative aspect-[4/4.2] w-full">
                    <span aria-hidden="true" className="absolute left-5 top-4 z-10 text-[13px] font-medium opacity-60">0{i + 1}</span>
                    <Visual />
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-7 pt-2">
                    <h3 className="text-[30px] font-medium leading-none tracking-[-0.045em] lg:text-[34px]">{label}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-[1.45] opacity-85">{line}</p>
                    <ArrowLink href={href} className="mt-5 !text-inherit">Explore {label}</ArrowLink>
                  </div>
                </article>
              </FadeUp>
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="absolute -right-[18px] top-1/2 z-10 -translate-y-1/2 hidden h-8 w-8 items-center justify-center rounded-full bg-black text-[15px] text-white ring-1 ring-white/20 lg:flex">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

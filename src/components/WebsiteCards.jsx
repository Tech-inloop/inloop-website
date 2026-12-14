"use client";
// The websites we've built, each in a browser window with its whole page scrolling slowly. Work page + website service page.
import { motion } from "framer-motion";
import { sizeOf } from "@/lib/media";
import { WEBSITES, domainOf, siteAlt } from "@/data/websites";

const EASE = [0.16, 1, 0.3, 1];

function Arrow() {
  return (
    <svg viewBox="0 0 14 14" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M3 11 11 3M4.5 3H11v6.5" />
    </svg>
  );
}

function Card({ w, index }) {
  return (
    <motion.a
      href={w.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: EASE }}
      data-cursor="Visit"
      className="group block"
    >
      <div className="overflow-hidden rounded-[12px] bg-[#0d0d0f] ring-1 ring-white/12 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] transition-[box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:ring-white/30 group-hover:shadow-[0_40px_100px_-30px_rgba(129,140,248,0.35)]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#161618] px-4 py-2.5">
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <span className="mx-auto max-w-[70%] truncate rounded-md bg-white/[0.06] px-3 py-1 text-center text-[11px] tracking-wide text-white/55">{domainOf(w.url)}</span>
          <span className="w-[42px]" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* the whole page scrolls slowly inside the window; hovering pauses it */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={w.full} alt={siteAlt(w)} {...sizeOf(w.full)} loading="lazy" className="site-scroll absolute inset-0 h-full w-full object-cover" style={{ animationDelay: `${-index * 5}s` }} />
        </div>
      </div>
      <div className="flex items-end justify-between gap-4 px-1 pb-2 pt-5">
        <div className="min-w-0">
          <h3 className="text-[20px] md:text-[24px] font-medium leading-[1.25] text-white">{w.name}</h3>
          <p className="mt-1 text-[15px] font-light leading-[1.5] text-white/70">{w.industry}</p>
          <p className="mt-1 text-[15px] leading-[1.5] text-white/90">{w.built}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-white/80 group-hover:text-white">
          Visit <Arrow />
        </span>
      </div>
    </motion.a>
  );
}

export default function WebsiteCards() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
      {WEBSITES.map((w, i) => <Card key={w.url} w={w} index={i} />)}
    </div>
  );
}

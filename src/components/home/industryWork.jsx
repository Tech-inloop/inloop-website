"use client";

import { useEffect, useRef } from "react";
import { photo } from "@/data/placements";
import { posterOf } from "@/lib/media";

// Our own work, by industry (home: Industries we market).
//   pics: src, by (whose it is), ratio (width / height). No src: a result we publish in the Apploft case study.
const brand = (by, ratio, f) => ({ src: photo(f, 900), by, ratio });
export const INDUSTRY_WORK = [
  { name: "Mobile apps", lines: ["Mobile", "apps"], pics: [{ big: "5M+", small: "app downloads", by: "Apploft", ratio: 1.15, bg: "var(--brand)", tone: "text-[#0a0a0a]" }, { big: "3.2x", small: "monthly installs in 60 days", by: "Apploft", ratio: 0.9, bg: "#2a25c9", tone: "text-white" }] },
  { name: "Fashion and luxury", lines: ["Fashion", "and luxury"], pics: [brand("Feminista", 0.8, "feminista/image-9"), brand("House of Rayve", 0.8, "house-of-rayve/ig-look"), brand("House of Rayve", 0.8, "house-of-rayve/ig-fiero")] },
  { name: "FMCG and health foods", lines: ["FMCG and", "health foods"], pics: [brand("Transform", 0.8, "transform/image-2"), brand("Transform", 0.8, "transform/image-5"), brand("Transform", 0.8, "transform/image-3")] },
  { name: "SaaS", lines: ["SaaS"], pics: [{ big: "Loop", small: "the CRM we built to run our own agency", by: "Loop, our own CRM", ratio: 1.15, bg: "#d8412f", tone: "text-white" }, { big: "10", small: "steps on record, first enquiry to approved post", by: "Loop", ratio: 0.9, bg: "#ece7df", tone: "text-[#0a0a0a]" }] },
  { name: "D2C e-commerce", lines: ["D2C", "e‑commerce"], pics: [brand("Monèshrey Beauty", 0.8, "moneshrey/b-c2-a6"), brand("Monèshrey Beauty", 0.8, "moneshrey/b-c3-a8"), brand("Monèshrey Beauty", 0.8, "moneshrey/c-c2-a10")] },
  { name: "Professional services", lines: ["Professional", "services"], pics: [brand("Atmosfere", 0.8, "atmosfere/image-14"), brand("Atmosfere", 0.8, "atmosfere/image-21"), brand("Atmosfere", 0.8, "atmosfere/image-13")] },
  { name: "Real estate", lines: ["Real", "estate"], pics: [brand("Atmosfere", 0.8, "atmosfere/image-17"), brand("Atmosfere", 0.8, "atmosfere/image-12"), brand("Atmosfere", 0.8, "atmosfere/image-22")] },
];

/** One picture, film or result, filling its box. */
export function WorkPic({ pic }) {
  const ref = useRef(null);
  const video = pic.src?.endsWith(".mp4");
  useEffect(() => {
    if (!video) return;
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [video]);
  if (!pic.src)
    return (
      <div style={{ background: pic.bg }} className={`h-full w-full [container-type:size] ${pic.tone}`}>
        <div className="flex h-full flex-col justify-end p-[8cqmin]">
          <span className="text-[36cqmin] font-medium leading-[0.85] tracking-[-0.07em]">{pic.big}</span>
          <span className="mt-[5cqmin] text-[8cqmin] leading-[1.15] tracking-[-0.02em]">{pic.small}</span>
        </div>
      </div>
    );
  if (video) return <video ref={ref} src={pic.src} poster={posterOf(pic.src)} muted loop playsInline preload="none" className="h-full w-full object-cover" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={pic.src} alt={pic.by ? `Our work for ${pic.by}` : ""} loading="lazy" draggable={false} style={{ objectPosition: pic.at }} className="h-full w-full object-cover" />;
}

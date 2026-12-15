"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { RevealLines } from "@/components/home/SectionHead";
import { WEBSITES } from "@/data/websites";
import { CASE_STUDIES } from "@/data/caseStudies";
import { BRAND_WORK, workImage, workPoster } from "@/data/brandWork";

// Every brand we've worked with: the case studies first (with their result), then the websites we built.
// Hover a name and a picture of the real work follows the cursor.
const POSTER = { apploft: "ai-saas", "luxe-apparel": "ai-fashion", "snack-shack-fmcg-brand-launch": "ai-beauty" };
const BRANDS = [
  ...CASE_STUDIES.map((c) => ({ name: c.name, what: c.category.split(" · ")[0], did: c.card.result.replace(/\.$/, ""), img: `/images/posters/${POSTER[c.slug]}.webp`, href: `/work/${c.slug}` })),
  ...WEBSITES.map((w) => ({ name: w.name, what: w.industry, did: w.built.split(", ")[0], img: w.img, href: w.url, out: true })),
];
// Brands from "Our work" that aren't listed yet: clicking opens their tab further down the page
const cover = (b) => {
  const [kind, file] = b.items.find((it) => it[0] === "i") || b.items[0];
  return kind === "i" ? workImage(b.slug, file, 680) : workPoster(b.slug, file, 680);
};
const known = (name) => BRANDS.some((x) => x.name.toLowerCase() === name.toLowerCase());
BRAND_WORK.filter((b) => b.slug !== "samples" && !known(b.name)).forEach((b) => BRANDS.push({ name: b.name, what: b.what, did: b.did, img: cover(b), href: `#work-${b.slug}` }));

function Row({ b, i, on, setOn }) {
  const dim = on !== null && on !== i;
  const inner = (
    <>
      <span className="font-mono text-[11px] text-white/35 lg:w-10">{String(i + 1).padStart(2, "0")}</span>
      <span className={`flex-1 text-[28px] font-medium leading-[1.1] tracking-[-0.03em] transition-[color,transform] duration-500 lg:text-[48px] ${dim ? "text-white/25" : "text-white"} ${on === i ? "lg:translate-x-3" : ""}`}>{b.name}</span>
      <span className={`hidden w-[260px] text-[15px] leading-snug transition-colors duration-500 lg:block ${dim ? "text-white/20" : "text-white/60"}`}>{b.what}</span>
      <span className={`hidden w-[280px] text-[15px] leading-snug transition-colors duration-500 lg:block ${dim ? "text-white/20" : "text-white/80"}`}>{b.did}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={b.img} alt="" loading="lazy" className="h-12 w-[76px] shrink-0 rounded-[6px] object-cover object-top lg:hidden" />
      <svg viewBox="0 0 16 16" className={`hidden h-4 w-4 shrink-0 transition-[opacity,transform] duration-500 lg:block ${on === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} fill="none" stroke="currentColor" strokeWidth="1.6"><path d={b.out ? "M5 11 11 5M6 5h5v5" : "M3 8h10M9 4l4 4-4 4"} /></svg>
    </>
  );
  const cls = "flex items-center gap-4 border-t border-white/10 py-4 lg:gap-8 lg:py-5";
  const ev = { onMouseEnter: () => setOn(i), onFocus: () => setOn(i) };
  return (
    <li>
      {b.out ? (
        <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={`${b.name}, ${b.what} (opens their website)`} className={cls} {...ev}>{inner}</a>
      ) : b.href.startsWith("#") ? (
        <a href={b.href} aria-label={`See our work for ${b.name}`} className={cls} {...ev}>{inner}</a>
      ) : (
        <Link href={b.href} aria-label={`${b.name} case study`} className={cls} {...ev}>{inner}</Link>
      )}
    </li>
  );
}

export default function HomeBrands() {
  const box = useRef(null);
  const [on, setOn] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });
  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section id="brands" className="relative bg-[#000000] py-[100px] lg:py-[140px]">
      <div className="gs-wrap">
        <div className="flex flex-col gap-4 pb-10 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
          <RevealLines lines={["Brands we've worked with"]} className="gs-h2" />
          <p className="max-w-[380px] text-[16px] leading-[1.5] text-white/60 lg:text-[18px]">
            {BRANDS.length} brands across fashion, beauty, FMCG, travel, apps and more. Hover a name to see the work.
          </p>
        </div>

        <div ref={box} onMouseMove={move} onMouseLeave={() => setOn(null)} className="relative">
          <ul className="border-b border-white/10">
            {BRANDS.map((b, i) => <Row key={b.name} b={b} i={i} on={on} setOn={setOn} />)}
          </ul>

          {/* the picture that follows the cursor */}
          <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block">
            <motion.div
              animate={{ opacity: on === null ? 0 : 1, scale: on === null ? 0.85 : 1, rotate: on === null ? 0 : -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative ml-[48px] -mt-[120px] h-[240px] w-[340px] overflow-hidden rounded-[14px] bg-[#131315] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/15"
            >
              {BRANDS.map((b, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={b.name} src={b.img} alt="" className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${on === i ? "opacity-100" : "opacity-0"}`} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { RevealLines } from "@/components/home/SectionHead";
import { ArrowLink } from "@/components/gs/Blocks";

// One real client website, built in front of you as you scroll:
// its line sketch, then its design, then the live page, then the ads and search result that bring people to it.
const STEPS = [
  { label: "Strategy", href: "/services/branding", items: ["Growth strategy", "Brand positioning", "Creative direction", "Market discovery", "Competitive research"] },
  { label: "Creative", href: "/services/content", items: ["Art direction", "UX / UI design", "Motion and animation", "Interactive design", "Visual identity"] },
  { label: "Tech", href: "/services/website", items: ["Next.js and React apps", "Marketing automation", "WebGL / Three.js", "API integrations", "Full-stack engineering"] },
  { label: "Growth", href: "/services/performance", items: ["SEO and content systems", "Paid ads and funnels", "Email automation", "Analytics and tracking", "Conversion optimisation"] },
];
const STARTS = [0, 0.17, 0.45, 0.74]; // where each step begins in the scroll
const stepAt = (v) => STARTS.reduce((n, s, i) => (v >= s ? i : n), 0);

const SITE = "/images/websites/transform.webp";
const img = "absolute inset-0 block h-full w-full object-cover";

function Ad({ src, at = "50% 50%", line, button }) {
  return (
    <div className="overflow-hidden rounded-[10px] bg-white text-black shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] lg:rounded-[14px]">
      <div className="px-2.5 py-2 lg:px-3.5 lg:py-2.5">
        <div className="text-[10px] font-semibold leading-tight lg:text-[13px]">Transform</div>
        <div className="text-[9px] leading-tight text-black/60 lg:text-[11px]">Sponsored</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" style={{ objectPosition: at }} className="block aspect-[4/5] w-full object-cover" />
      <div className="px-2.5 py-2 lg:px-3.5 lg:py-3">
        <div className="text-[10px] font-medium leading-tight lg:text-[13px]">{line}</div>
        <div className="mt-1.5 hidden rounded-[6px] bg-[#1c0f9e] py-1.5 text-center text-[12px] font-medium text-white lg:block">{button}</div>
      </div>
    </div>
  );
}

function Stage({ p }) {
  // 2. colour runs across the sketch behind a bright edge
  const ink = useTransform(p, [0.17, 0.4], [100, 0]);
  const clip = useMotionTemplate`inset(0 ${ink}% 0 0)`;
  const edge = useTransform(ink, (v) => `${100 - v}%`);
  const edgeOn = useTransform(p, [0.165, 0.18, 0.39, 0.405], [0, 1, 1, 0]);
  const sketchIn = useTransform(p, [0, 0.12], [35, 0]);
  const sketchClip = useMotionTemplate`inset(0 0 ${sketchIn}% 0)`;
  const pick = useTransform(p, [0.28, 0.32, 0.42, 0.45], [0, 1, 1, 0]);
  // 3. it becomes a live page, and scrolls
  const bar = useTransform(p, [0.43, 0.47], [0, 1]);
  const page = useTransform(p, [0.48, 0.72], ["0%", "-62%"]);
  // 4. it steps back, and the ads come in around it
  const back = useTransform(p, [0.74, 0.86], [1, 0.8]);
  const dim = useTransform(p, [0.74, 0.86], [0, 0.45]);
  const adOn = useTransform(p, [0.76, 0.83], [0, 1]);
  const leftX = useTransform(p, [0.76, 0.9], ["-70%", "0%"]);
  const rightX = useTransform(p, [0.79, 0.93], ["70%", "0%"]);
  const rightOn = useTransform(p, [0.79, 0.86], [0, 1]);
  const findY = useTransform(p, [0.83, 0.95], ["120%", "0%"]);
  const findOn = useTransform(p, [0.83, 0.89], [0, 1]);

  return (
    <div className="relative">
      <motion.div style={{ scale: back }} className="relative">
        <motion.div style={{ opacity: bar }} aria-hidden="true" className="absolute inset-x-0 bottom-full flex items-center gap-3 rounded-t-[12px] bg-[#1b1b1e] px-3.5 py-2 lg:py-2.5">
          <span className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full bg-white/25 lg:h-2.5 lg:w-2.5" />
            <i className="h-2 w-2 rounded-full bg-white/25 lg:h-2.5 lg:w-2.5" />
            <i className="h-2 w-2 rounded-full bg-white/25 lg:h-2.5 lg:w-2.5" />
          </span>
          <span className="mx-auto rounded-md bg-white/[0.08] px-3 py-0.5 text-[11px] text-white/75">drinktransform.com</span>
          <span className="w-8" />
        </motion.div>

        <div className="relative aspect-[16/10] overflow-hidden bg-[#08080a] ring-1 ring-white/15">
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(129,140,248,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.13)_1px,transparent_1px)] bg-[size:6.25%_10%]" />
          <motion.div style={{ clipPath: sketchClip }} className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/build/sketch.webp" alt="Line sketch of the Transform website" className={img} />
          </motion.div>

          <motion.div style={{ clipPath: clip }} className="absolute inset-0">
            <motion.div style={{ y: page }} className="absolute inset-x-0 top-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SITE} alt="The finished Transform website, built by Inloop Media" className="block aspect-[16/10] w-full object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/build/page.webp" alt="" className="block aspect-[1100/2900] w-full" />
            </motion.div>
          </motion.div>
          <motion.span aria-hidden="true" style={{ left: edge, opacity: edgeOn }} className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_24px_4px_rgba(129,140,248,0.9)]" />

          {/* the headline, picked up in a design tool */}
          <motion.div aria-hidden="true" style={{ opacity: pick }} className="absolute left-[3%] top-[12%] h-[25%] w-[27%] border-[1.5px] border-[var(--brand)]">
            {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((c) => (
              <i key={c} className={`absolute h-2 w-2 border-[1.5px] border-[var(--brand)] bg-white ${c}`} />
            ))}
          </motion.div>
          <motion.span aria-hidden="true" style={{ opacity: dim }} className="absolute inset-0 bg-black" />
        </div>
      </motion.div>

      <motion.div aria-hidden="true" style={{ x: leftX, opacity: adOn, rotate: -5 }} className="absolute -left-[1%] top-[4%] w-[25%] lg:-left-[3%] lg:w-[23%]">
        <Ad src="/images/services/athlete.webp" line="Built for the work" button="Shop packs" />
      </motion.div>
      <motion.div aria-hidden="true" style={{ x: rightX, opacity: rightOn, rotate: 5 }} className="absolute -right-[1%] top-[12%] w-[25%] lg:right-0 lg:w-[23%]">
        <Ad src="/images/services/can.webp" line="Citrus Blue, zero sugar" button="Buy Transform" />
      </motion.div>
      <motion.div aria-hidden="true" style={{ y: findY, opacity: findOn }} className="absolute inset-x-0 -bottom-[8%] mx-auto w-[64%] rounded-[12px] bg-white p-3 text-black shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] lg:-bottom-[5%] lg:w-[46%] lg:rounded-[16px] lg:p-4">
        <div className="flex items-center gap-2 rounded-full border border-black/15 px-3 py-1.5 text-[11px] lg:text-[14px]">
          <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0 lg:h-3.5 lg:w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="7" cy="7" r="4.6" /><path d="m10.6 10.6 3.4 3.4" /></svg>
          energy drink for athletes
        </div>
        <div className="mt-2 text-[12px] font-medium leading-tight text-[#1a0dab] lg:mt-3 lg:text-[17px]">Transform: performance energy drink</div>
        <div className="mt-1 hidden text-[13px] leading-snug text-black/70 lg:block">100 mg caffeine, 100 mg L-Theanine, zero sugar.</div>
      </motion.div>
    </div>
  );
}

export default function HomeBuild() {
  const ref = useRef(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  useMotionValueEvent(p, "change", (v) => setOn(stepAt(v)));
  const line = useTransform(p, [0, 1], [0, 1]);

  const go = (i) => {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const end = i === STEPS.length - 1 ? 0.97 : STARTS[i + 1] - 0.03;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * end, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative h-[420vh] bg-[#000000]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-[96px] lg:pt-[110px]">
        <div className="gs-wrap w-full">
          <RevealLines lines={["We don't just consult, we build"]} className="gs-h2" />
        </div>
        <div className="gs-wrap flex w-full flex-1 flex-col gap-12 pt-14 lg:min-h-0 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:pb-12 lg:pt-6">
          <div className="order-2 lg:order-1 lg:w-[290px] lg:shrink-0">
            <div className="relative lg:pl-7">
              <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 hidden w-[2px] bg-white/15 lg:block">
                <motion.i style={{ scaleY: line }} className="block h-full w-full origin-top bg-white" />
              </span>
              {STEPS.map((s, i) => (
                <div key={s.label} className={i === on ? "" : "hidden lg:block"}>
                  <button type="button" aria-expanded={i === on} onClick={() => go(i)} className={`block cursor-pointer py-1.5 text-left font-medium leading-[1.1] tracking-[-0.03em] transition-[font-size,color] duration-500 ${i === on ? "text-[38px] text-white lg:text-[48px]" : "text-[26px] text-white/55 hover:text-white"}`}>
                    {s.label}
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${i === on ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <ul className="flex flex-col gap-1 pb-4 pt-2 text-[16px] leading-[1.45] text-white/80">
                        {s.items.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                      <div className="pb-5"><ArrowLink href={s.href}>Explore {s.label}</ArrowLink></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 w-full lg:order-2 lg:w-[min(940px,calc((100svh-300px)*1.6))]">
            <Stage p={p} />
          </div>
        </div>
      </div>
    </section>
  );
}

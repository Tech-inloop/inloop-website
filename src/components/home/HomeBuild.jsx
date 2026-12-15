"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { RevealLines } from "@/components/home/SectionHead";
import { ArrowLink } from "@/components/gs/Blocks";

// One real client website, built in front of you as you scroll:
// its wireframe, then its design, then the live page, then the ads and search result that bring people to it.
const STEPS = [
  { label: "Strategy", href: "/services/branding", line: "We study your market and plan what to build, and why.", items: ["Growth strategy", "Brand positioning", "Creative direction", "Market research"] },
  { label: "Creative", href: "/services/content", line: "We design how your brand looks, moves and feels.", items: ["Art direction", "UX / UI design", "Motion", "Visual identity"] },
  { label: "Tech", href: "/services/website", line: "We build it fast, and ready to sell from day one.", items: ["Next.js and React", "WebGL / Three.js", "API integrations", "Automation"] },
  { label: "Growth", href: "/services/performance", line: "We bring the right people to it, with ads and search.", items: ["SEO", "Paid ads and funnels", "Email automation", "Analytics"] },
];
const STARTS = [0, 0.17, 0.45, 0.74]; // where each step begins in the scroll
const stepAt = (v) => STARTS.reduce((n, s, i) => (v >= s ? i : n), 0);

// The Transform homepage as a designer's wireframe: [left, top, width, height] in %, kind, label, when it draws in
const WIRE = [
  [3.5, 4, 9, 4, "fill", "Logo", 0.01],
  [31, 3, 44, 6, "pill", "Menu", 0.02],
  [77, 3, 20, 6, "pill", "", 0.03],
  [44, 14, 53, 66, "img", "Hero photo", 0.035],
  [3.5, 15, 27, 8, "fill", "Headline", 0.05],
  [3.5, 26, 22, 8, "fill", "", 0.056],
  [3.5, 39, 34, 3, "line", "", 0.064],
  [3.5, 56, 33, 2, "line", "", 0.072],
  [3.5, 61, 30, 2, "line", "", 0.077],
  [3.5, 66, 24, 2, "line", "", 0.082],
  [3.5, 73, 10, 6, "btn", "Buy button", 0.09],
  [15, 73, 13, 6, "pill", "", 0.096],
  [3.5, 83.5, 93, 0.3, "line", "", 0.1],
  ...[0, 1, 2, 3, 4, 5].map((i) => [3.5 + i * 16, 87, 11, 6, "fill", i ? "" : "Key facts", 0.105 + i * 0.005]),
];
const LOOK = {
  fill: "rounded-[3px] bg-white/[0.14]",
  line: "rounded-full bg-white/[0.1]",
  pill: "rounded-full border border-white/25",
  btn: "rounded-[4px] bg-[var(--brand)]/70",
  img: "rounded-[4px] border border-dashed border-white/25 bg-white/[0.025]",
};

function WireBit({ p, b: [x, y, w, h, kind, label, at] }) {
  const on = useTransform(p, [at, at + 0.03], [0, 1]);
  return (
    <motion.div style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, opacity: on, scaleX: on }} className={`absolute origin-left ${LOOK[kind]}`}>
      {kind === "img" && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-white/15" fill="none" stroke="currentColor" strokeWidth="0.25">
          <path d="M0 0 100 100M100 0 0 100" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      {label && (
        <span className={`absolute whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--brand)] lg:text-[10px] ${kind === "img" ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded bg-black px-2 py-1" : "-top-[13px] left-0 lg:-top-[16px]"}`}>
          {label}
        </span>
      )}
    </motion.div>
  );
}

// A designer's cursor working on the page: draws the plan, picks up the headline, clicks the buy button
const CUR_AT = [0, 0.06, 0.13, 0.22, 0.29, 0.41, 0.46, 0.5, 0.58, 0.72, 0.75];
const CUR_X = ["62%", "14%", "70%", "30%", "16%", "16%", "8%", "8%", "55%", "60%", "60%"];
const CUR_Y = ["66%", "24%", "48%", "40%", "27%", "27%", "76%", "76%", "52%", "48%", "48%"];
function Cursor({ p }) {
  const left = useTransform(p, CUR_AT, CUR_X);
  const top = useTransform(p, CUR_AT, CUR_Y);
  const opacity = useTransform(p, [0, 0.02, 0.72, 0.75], [0, 1, 1, 0]);
  const scale = useTransform(p, [0.27, 0.29, 0.31, 0.47, 0.49, 0.51], [1, 0.78, 1, 1, 0.78, 1]);
  const ring = useTransform(p, [0.47, 0.49, 0.53], [0, 1, 0]);
  const ringScale = useTransform(p, [0.47, 0.53], [0.4, 1.8]);
  return (
    <motion.div aria-hidden="true" style={{ left, top, opacity }} className="pointer-events-none absolute z-10">
      <motion.span style={{ opacity: ring, scale: ringScale }} className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-white" />
      <motion.svg style={{ scale }} viewBox="0 0 24 24" className="h-5 w-5 origin-top-left drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)] lg:h-6 lg:w-6">
        <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#fff" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
      </motion.svg>
    </motion.div>
  );
}

const SITE = "/images/websites/transform.webp";

function Ad({ src, at = "50% 50%", line, button, channel }) {
  return (
    <div className="relative">
    <span className="absolute -top-7 left-0 hidden whitespace-nowrap rounded bg-black px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)] lg:block">{channel}</span>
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
    </div>
  );
}

// People arriving: a light runs from each ad and the search result into the site
const TRAILS = ["M21 22 C 32 22, 38 30, 50 30", "M79 28 C 68 28, 62 30, 50 30", "M50 58 C 50 48, 50 40, 50 30"];
function Trails({ p }) {
  const draw = useTransform(p, [0.86, 0.93], [0, 1]);
  const on = useTransform(p, [0.85, 0.88], [0, 1]);
  return (
    <motion.svg aria-hidden="true" style={{ opacity: on }} viewBox="0 0 100 62.5" className="pointer-events-none absolute hidden lg:block inset-0 h-full w-full overflow-visible">
      {TRAILS.map((d, i) => (
        <g key={d}>
          <motion.path d={d} style={{ pathLength: draw }} fill="none" stroke="rgba(129,140,248,0.75)" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <circle r="0.7" fill="#fff">
            <animateMotion dur="1.8s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}
      <circle cx="50" cy="30" r="1.6" fill="var(--brand)" />
      <circle cx="50" cy="30" r="1.6" fill="none" stroke="var(--brand)" strokeWidth="0.4">
        <animate attributeName="r" values="1.6;5" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite" />
      </circle>
    </motion.svg>
  );
}

// Orders landing on the site, one after another (pack sizes from the real Transform store)
const ORDERS = [["New order", "Citrus Blue, 12 cans", 0.89], ["New order", "Citrus Blue, 24 cans", 0.92], ["New order", "Citrus Blue, 6 cans", 0.95]];
function Order({ p, o: [title, what, at] }) {
  const on = useTransform(p, [at, at + 0.025], [0, 1]);
  const y = useTransform(p, [at, at + 0.025], [14, 0]);
  return (
    <motion.div style={{ opacity: on, y }} className="flex items-center gap-2.5 rounded-[10px] bg-white/95 px-2.5 py-1.5 text-black shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] lg:gap-3 lg:rounded-[12px] lg:px-3.5 lg:py-2.5">
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#16a34a] text-white lg:h-7 lg:w-7">
        <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 lg:h-3.5 lg:w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m3.5 8.5 3 3 6-7" /></svg>
      </span>
      <span className="leading-tight">
        <span className="block text-[9px] font-semibold lg:text-[13px]">{title}</span>
        <span className="block text-[8px] text-black/60 lg:text-[11px]">{what}</span>
      </span>
    </motion.div>
  );
}

function Stage({ p }) {
  // 2. colour runs across the sketch behind a bright edge
  const ink = useTransform(p, [0.17, 0.4], [100, 0]);
  const clip = useMotionTemplate`inset(0 ${ink}% 0 0)`;
  const edge = useTransform(ink, (v) => `${100 - v}%`);
  const edgeOn = useTransform(p, [0.165, 0.18, 0.39, 0.405], [0, 1, 1, 0]);
  const pick = useTransform(p, [0.28, 0.32, 0.42, 0.45], [0, 1, 1, 0]);
  // 3. it becomes a live page, and scrolls
  const bar = useTransform(p, [0.43, 0.47], [0, 1]);
  const page = useTransform(p, [0.48, 0.72], ["0%", "-62%"]);
  // 4. it steps back, and the ads come in around it
  const back = useTransform(p, [0.74, 0.86], [1, 0.8]);
  const dim = useTransform(p, [0.74, 0.86], [0, 0.3]);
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
          <div role="img" aria-label="Wireframe of the Transform website" className="absolute inset-0">
            {WIRE.map((b, i) => <WireBit key={i} p={p} b={b} />)}
          </div>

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
          <Cursor p={p} />
          <motion.span aria-hidden="true" style={{ opacity: dim }} className="absolute inset-0 bg-black" />
        </div>
      </motion.div>

      <Trails p={p} />
      <div aria-hidden="true" className="absolute left-1/2 top-[8%] flex w-[30%] -translate-x-1/2 flex-col gap-1.5 lg:top-[10%] lg:w-[26%] lg:gap-2.5">
        {ORDERS.map((o, i) => <div key={o[1]} className={i ? "hidden lg:block" : ""}><Order p={p} o={o} /></div>)}
      </div>
      <motion.div aria-hidden="true" style={{ x: leftX, opacity: adOn, rotate: -5 }} className="absolute -left-[1%] top-[4%] w-[25%] lg:-left-[3%] lg:w-[23%]">
        <Ad src="/images/services/athlete.webp" line="Built for the work" button="Shop packs" channel="Instagram ad" />
      </motion.div>
      <motion.div aria-hidden="true" style={{ x: rightX, opacity: rightOn, rotate: 5 }} className="absolute -right-[1%] top-[12%] w-[25%] lg:right-0 lg:w-[23%]">
        <Ad src="/images/services/can.webp" line="Citrus Blue, zero sugar" button="Buy Transform" channel="Facebook ad" />
      </motion.div>
      <motion.div aria-hidden="true" style={{ y: findY, opacity: findOn }} className="absolute inset-x-0 -bottom-[8%] mx-auto w-[64%] rounded-[12px] bg-white p-3 text-black shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] lg:-bottom-[5%] lg:w-[46%] lg:rounded-[16px] lg:p-4">
        <span className="absolute -top-7 left-0 hidden whitespace-nowrap rounded bg-black px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)] lg:block">Google search</span>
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

// One part of the progress bar: fills while its step plays
function Seg({ p, i, on, go }) {
  const end = STARTS[i + 1] ?? 1;
  const fill = useTransform(p, [STARTS[i], end], [0, 1]);
  return (
    <button type="button" aria-current={i === on ? "step" : undefined} onClick={() => go(i)} className="group flex-1 cursor-pointer pt-3 text-left">
      <span className="block h-[2px] overflow-hidden bg-white/15">
        <motion.i style={{ scaleX: fill }} className="block h-full w-full origin-left bg-white" />
      </span>
      <span className={`mt-2.5 block text-[12px] font-medium lg:text-[13px] ${i === on ? "text-white" : "text-white/45 group-hover:text-white/80"}`}>{STEPS[i].label}</span>
    </button>
  );
}

export default function HomeBuild() {
  const ref = useRef(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  useMotionValueEvent(p, "change", (v) => setOn(stepAt(v)));
  const step = STEPS[on];

  const go = (i) => {
    const el = ref.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const end = i === STEPS.length - 1 ? 0.97 : STARTS[i + 1] - 0.03;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * end, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative h-[420vh] bg-[#000000]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pb-6 pt-[84px] lg:pb-0 lg:pt-[72px]">
        <div className="gs-wrap flex w-full flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="contents lg:flex lg:w-[380px] lg:shrink-0 lg:flex-col">
            <RevealLines lines={["We don't just", "consult, we build"]} className="order-1 lg:order-none text-[34px] font-medium leading-[1.05] tracking-[-0.035em] lg:text-[52px]" />

            <div className="order-3 lg:order-none lg:mt-14 lg:min-h-[250px]">
                <motion.div key={on} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="font-mono text-[12px] tracking-[0.14em] text-[var(--brand)]">0{on + 1} / 04</div>
                  <h3 className="mt-2 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] lg:mt-3 lg:text-[40px]">{step.label}</h3>
                  <p className="mt-2 max-w-[340px] text-[16px] leading-[1.5] text-white/70 lg:mt-3 lg:text-[18px]">{step.line}</p>
                  <ul className="mt-5 hidden flex-wrap gap-2 lg:flex">
                    {step.items.map((t) => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-white/80">{t}</li>)}
                  </ul>
                  <div className="mt-4 lg:mt-6"><ArrowLink href={step.href}>Explore {step.label}</ArrowLink></div>
                </motion.div>
            </div>

            <div className="order-4 flex gap-3 lg:order-none lg:mt-8">
              {STEPS.map((s, i) => <Seg key={s.label} p={p} i={i} on={on} go={go} />)}
            </div>
          </div>

          <div className="order-2 w-full pt-6 lg:w-[min(1000px,calc((100svh-200px)*1.6))] lg:pt-0">
            <Stage p={p} />
          </div>
        </div>
      </div>
    </section>
  );
}

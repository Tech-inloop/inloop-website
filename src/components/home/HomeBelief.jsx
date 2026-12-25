"use client";

// Why the work works: one brief, torn between four teams, comes back together as you scroll.
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLink } from "@/components/gs/Blocks";

const smooth = (v) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
const span = (p, a, b) => smooth((p - a) / (b - a));

// The tears, in % of the sheet: a rough line from the edge to the middle
const STEPS = 30;
const rough = (i, seed) => (i === 0 || i === STEPS ? 0 : Math.sin(i * 2.3 + seed) * 0.7 + Math.sin(i * 5.1 + seed * 3) * 0.55 + Math.sin(i * 0.7 + seed) * 0.9);
const tear = (seed, point) => Array.from({ length: STEPS + 1 }, (_, i) => point((i / STEPS) * 50, rough(i, seed)));
const TOP = tear(1, (t, j) => [50 + j, t]);
const BOTTOM = tear(4, (t, j) => [50 + j, 50 + t]);
const LEFT = tear(2, (t, j) => [t, 50 + j * 1.5]);
const RIGHT = tear(6, (t, j) => [50 + t, 50 + j * 1.5]);
const flip = (a) => [...a].reverse();
/** The piece's outline; `out` pushes the torn sides outwards, for the white fibres that show past the print */
const outline = (points, [sx, sy], out = 0) =>
  `polygon(${points.map(([x, y], i) => {
    const torn = x > 0 && x < 100 && y > 0 && y < 100;
    const more = torn ? out * (0.65 + 0.35 * Math.sin(i * 3.7)) : 0;
    return `${(x + sx * more).toFixed(2)}% ${(y + sy * more * 1.7).toFixed(2)}%`;
  }).join(",")})`;

// go: how far each piece sits from its place at the start (x %, y %, degrees)
const PIECES = [
  { name: "Content", bg: "#f4b9c7", ink: "#0e0e10", points: [[0, 0], ...TOP, ...flip(LEFT)], side: [1, 1], go: [-16, -4, -6], tag: "left-[5%] top-[8%]" },
  { name: "Ads", bg: "#d8412f", ink: "#fff", points: [...TOP, ...RIGHT, [100, 0]], side: [-1, 1], go: [14, -2, 5], tag: "right-[5%] top-[8%]" },
  { name: "Website", bg: "#818cf8", ink: "#0e0e10", points: [...LEFT, ...BOTTOM, [0, 100]], side: [1, -1], go: [-10, 7, 4], tag: "bottom-[8%] left-[5%]" },
  { name: "Data", bg: "#facc6e", ink: "#0e0e10", points: [...BOTTOM, [100, 100], ...flip(RIGHT)], side: [-1, -1], go: [17, 6, -7], tag: "bottom-[8%] right-[5%]" },
].map((it) => ({ ...it, print: outline(it.points, it.side), fibre: outline(it.points, it.side, 0.75) }));

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .25 0 0 0 0 .2 0 0 0 0 .15 0 0 0 .55 -.17"/></filter><rect width="240" height="240" filter="url(#n)"/></svg>')}")`;

/** The whole brief. Every piece holds a copy and shows only its own part. */
function Sheet({ corners }) {
  const row = "flex justify-between text-[13px] lg:text-[clamp(14px,1.25vw,20px)]";
  return (
    <span style={{ backgroundColor: "#ece7df", backgroundImage: GRAIN }} className="absolute inset-0 flex flex-col justify-between px-[7%] py-[6%] text-[#0e0e10] lg:py-[4.5%]">
      <motion.span style={{ opacity: corners }} className={row}><span>The brief</span><span>Your brand</span></motion.span>
      <span className="block text-center text-[min(16.5vw,7.8svh)] font-medium leading-[0.92] tracking-[-0.07em] lg:text-[min(8vw,15svh)]">One team,<br />one plan.</span>
      <motion.span style={{ opacity: corners }} className={row}><span>Plan it, make it</span><span>Launch it, improve it</span></motion.span>
    </span>
  );
}

function Piece({ p, i, it, corners }) {
  const away = () => 1 - span(p.get(), 0.24 + i * 0.04, 0.6 + i * 0.04);
  const x = useTransform(() => `${it.go[0] * away()}%`);
  const y = useTransform(() => `${it.go[1] * away()}%`);
  const rotate = useTransform(() => it.go[2] * away());
  const tag = useTransform(() => 1 - span(p.get(), 0.4, 0.5));
  // Joined, the tear stays as a faint crease
  const fibre = useTransform(() => 0.08 + 0.92 * away());
  return (
    <motion.div aria-hidden="true" style={{ x, y, rotate }} className="absolute inset-0 will-change-transform">
      <div className="absolute inset-0 [filter:drop-shadow(0_14px_22px_rgba(0,0,0,0.4))]">
        <motion.div style={{ clipPath: it.fibre, opacity: fibre }} className="absolute inset-0 bg-[#fffdf9]" />
        <div style={{ clipPath: it.print }} className="absolute inset-0"><Sheet corners={corners} /></div>
      </div>
      <motion.span style={{ opacity: tag, background: it.bg, color: it.ink }} className={`absolute rounded-full px-4 py-2 text-[15px] font-medium tracking-[-0.02em] lg:px-6 lg:py-3 lg:text-[clamp(18px,1.6vw,26px)] ${it.tag}`}>{it.name}</motion.span>
    </motion.div>
  );
}

const BIG = "text-[33px] font-medium leading-[1] tracking-[-0.05em] lg:text-[clamp(38px,min(4vw,7.2svh),76px)]";
const SMALL = "text-[15px] leading-[1.5] text-white/75 lg:text-[clamp(17px,1.35vw,21px)]";
const ROW = "absolute inset-x-0 top-0 lg:flex lg:items-end lg:justify-between lg:gap-12";

export default function HomeBelief() {
  const box = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  const p = useTransform(() => (still ? 1 : scrollYProgress.get()));
  const corners = useTransform(() => span(p.get(), 0.48, 0.6));
  const problem = useTransform(() => 1 - span(p.get(), 0.38, 0.45));
  const problemY = useTransform(() => -36 * span(p.get(), 0.38, 0.45));
  const fix = useTransform(() => span(p.get(), 0.44, 0.52));
  const fixY = useTransform(() => 36 * (1 - span(p.get(), 0.44, 0.53)));
  // Hidden text can't be tapped or tabbed to
  const fixOn = useTransform(() => (p.get() > 0.44 ? "visible" : "hidden"));
  return (
    <section ref={box} id="why" data-chapter="Why it works" className="relative z-10 h-[320vh] bg-black text-white motion-reduce:h-auto">
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <div className="gs-wrap flex h-full flex-col pb-[96px] pt-[92px] lg:pb-[112px] lg:pt-[108px]">
          <h2 className="text-[18px] text-[var(--brand)] lg:text-[24px]">So why does it work?</h2>
          <div className="relative mt-4 h-[180px] shrink-0 lg:mt-5 lg:h-[clamp(112px,18svh,180px)]">
            <motion.div style={{ opacity: problem, y: problemY }} className={ROW}>
              <p className={`${BIG} max-w-[1200px]`}>Most brands don&apos;t have a marketing problem. They have a system problem.</p>
              <p className={`${SMALL} mt-3 max-w-[340px] lg:mt-0 lg:shrink-0`}>Content, ads, website and data sit with different people, so even a good campaign fades.</p>
            </motion.div>
            <motion.div style={{ opacity: fix, y: fixY, visibility: fixOn }} className={ROW}>
              <p className={BIG}>We fix that first.</p>
              <div className="mt-3 max-w-[480px] lg:mt-0">
                <p className={SMALL}>48 hours deep in your brand, then one team that plans it, makes it, launches it and keeps improving it.</p>
                <ArrowLink href="/about#how-we-work" className="mt-4">Our six steps</ArrowLink>
              </div>
            </motion.div>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center pt-4 lg:pt-6">
            <div role="img" aria-label="A brief torn into four pieces, content, ads, website and data, joins into one: one team, one plan" className="relative h-[min(96%,92vw)] w-[80%] lg:h-[96%] lg:w-[min(60vw,100svh)]">
              {PIECES.map((it, i) => <Piece key={it.name} p={p} i={i} it={it} corners={corners} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

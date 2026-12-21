"use client";

import { useRef } from "react";
import { useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink, Button } from "@/components/gs/Blocks";
import { PRODUCT } from "@/data/websites";

const W = 1600; // the screenshots are 1600 × 1000
const H = 1000;
const [CAL, PLANS, TASK] = PRODUCT.modules.map((m) => m.img);
const DASH = PRODUCT.img;

// Real cards from our CRM, cut out of its screenshots: [screenshot, x, y, width, height]
const TODAY = [DASH, 1144, 152, 417, 627];
const HOT = [DASH, 819, 466, 309, 313];
const LEADS = [DASH, 277, 152, 851, 298];
const PIPELINE = [DASH, 277, 466, 526, 313];
const TO_PLAN = [PLANS, 1144, 183, 417, 298];
const POSTS = [PLANS, 277, 183, 851, 298];
const BRAND_1 = [PLANS, 277, 505, 415, 289];
const BRAND_2 = [PLANS, 712, 505, 414, 289];
const BRAND_3 = [PLANS, 1146, 505, 415, 289];
const WEEK = [CAL, 1008, 742, 536, 238];
const REEL = [TASK, 277, 133, 885, 193];
const APPROVE = [TASK, 1181, 133, 380, 381];
const DETAILS = [TASK, 1181, 684, 380, 306];
const SHOOT = [TASK, 318, 626, 397, 176];

const GAP = 24;
const TOP = -1850; // the wall runs from here…
const BOTTOM = 1000; // …to here, past the edge of even a very wide screen
const SPARE = 720; // taller than any card, so a card is always out of sight when it goes round

// Lay a column's cards end to end, repeated until they fill the wall with a card to spare
function column(width, speed, cards, start, phone = true) {
  const out = [];
  let y = 0;
  while (y < BOTTOM - TOP + SPARE) {
    for (const card of cards) {
      const height = Math.round((width * card[4]) / card[3]);
      out.push({ card, height, y });
      y += height + GAP;
    }
  }
  return { width, speed, start, phone, cards: out, length: y };
}
const COLUMNS = [
  column(540, 26, [PIPELINE, REEL, POSTS], 300, false),
  column(350, -32, [TODAY, TO_PLAN, SHOOT], 0),
  column(540, 28, [REEL, PIPELINE, LEADS], 500),
  column(350, -34, [BRAND_1, HOT, APPROVE], 200),
  column(540, 27, [POSTS, WEEK, REEL], 900),
  column(350, -30, [BRAND_2, DETAILS, TODAY, BRAND_3], 600),
  column(540, 25, [LEADS, WEEK, PIPELINE], 100, false),
];
const place = (c, y, moved) => `translate3d(0,${((((y + c.start + moved) % c.length) + c.length) % c.length) + TOP - SPARE}px,0)`;

function Column({ c, run }) {
  const box = useRef(null);
  const moved = useRef(0);
  useAnimationFrame((_, ms) => {
    if (!run || !box.current) return;
    moved.current = (moved.current + (c.speed * Math.min(ms, 50)) / 1000) % c.length;
    const els = box.current.children;
    for (let i = 0; i < els.length; i++) els[i].style.transform = place(c, c.cards[i].y, moved.current);
  });
  return (
    <div ref={box} style={{ width: c.width }} className={`relative shrink-0 [transform-style:preserve-3d] ${c.phone ? "" : "hidden lg:block"}`}>
      {c.cards.map(({ card: [img, x, y, w, h], height, y: at }, i) => (
        <div
          key={i}
          className="absolute inset-x-0 top-0 rounded-[20px] bg-[#131315] ring-1 ring-white/15 will-change-transform"
          style={{
            height,
            transform: place(c, at, 0),
            backgroundImage: `url(${img})`,
            backgroundSize: `${(W / w) * 100}% ${(H / h) * 100}%`,
            backgroundPosition: `${(x / (W - w)) * 100}% ${(y / (H - h)) * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

/** Our own CRM, as a tilted wall of its real cards that never ends. The full story is on the Work page. */
export default function HomeCrm() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const seen = useInView(ref, { margin: "200px" });
  return (
    <section ref={ref} id="crm" data-chapter="Our CRM" className="relative flex flex-col overflow-hidden bg-[#000000] pt-[100px] lg:h-[min(100svh,980px)] lg:min-h-[700px] lg:justify-center lg:pt-0">
      <div role="img" aria-label="Cards from Inloop CRM: leads, pipeline, content calendar, brand plans and tasks" className="relative order-2 mt-6 h-[460px] overflow-hidden lg:absolute lg:inset-0 lg:mt-0 lg:h-auto [perspective:2200px]">
        <div className="absolute left-1/2 top-1/2 flex h-0 gap-6 [transform-style:preserve-3d] [transform:translateX(-50%)_rotateX(46deg)_rotateZ(-26deg)_scale(0.62)] lg:left-[68%] lg:[transform:translateX(-50%)_rotateX(46deg)_rotateZ(-26deg)]">
          {COLUMNS.map((c, i) => <Column key={i} c={c} run={seen && !still} />)}
        </div>
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(#000,transparent_24%,transparent_72%,#000)]" />
        <span aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,#000_24%,rgba(0,0,0,0.72)_40%,transparent_60%,transparent_90%,#000)] lg:block" />
      </div>

      <div className="gs-wrap pointer-events-none relative z-10 order-1 w-full">
        <div className="pointer-events-auto max-w-[500px]">
          <RevealLines lines={[PRODUCT.title]} className="gs-h2" />
          <FadeUp delay={0.1}>
            <p className="mt-5 text-[17px] leading-[1.55] text-white/85 md:text-[18px]">{PRODUCT.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/contact#form">Get a demo</Button>
              <ArrowLink href="/work#product">See the full CRM</ArrowLink>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

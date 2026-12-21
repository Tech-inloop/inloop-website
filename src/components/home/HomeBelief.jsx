"use client";

// Why the work works: what we believe, read out word by word as you scroll.
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLink } from "@/components/gs/Blocks";

const TEXT = "Most brands don't have a marketing problem. They have a system problem. Content, ads, website and data sit with different people, so even a good campaign fades. We fix that first: 48 hours deep in your brand, then one team that plans it, makes it, launches it and keeps improving it.";
const WORDS = TEXT.split(" ");

function Word({ p, at, children }) {
  // Function form: keeps the fade in step with the scroll (see WorkFilm)
  const opacity = useTransform(() => 0.16 + 0.84 * Math.min(1, Math.max(0, (p.get() - at) * 14)));
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function HomeBelief() {
  const box = useRef(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.75", "end 0.65"] });
  return (
    <section id="why" data-chapter="Why it works" className="relative z-10 bg-black py-[130px] lg:py-[220px]">
      <div className="gs-wrap">
        <h2 className="text-[18px] text-[var(--brand)] lg:text-[24px]">So why does it work?</h2>
        <p ref={box} className="mt-6 max-w-[1500px] text-[32px] font-medium leading-[1.14] tracking-[-0.04em] text-white lg:mt-9 lg:text-[clamp(50px,5vw,88px)] lg:leading-[1.08]">
          {WORDS.map((w, i) => <Word key={i} p={scrollYProgress} at={(i / WORDS.length) * 0.92}>{w}</Word>)}
        </p>
        <ArrowLink href="/about#how-we-work" className="mt-10 lg:mt-14">Our six steps</ArrowLink>
      </div>
    </section>
  );
}

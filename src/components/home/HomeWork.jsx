"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { RevealLines } from "@/components/home/SectionHead";
import CaseVisual from "@/components/gs/CaseVisual";
import { CASE_STUDIES } from "@/data/caseStudies";

const EASE = [0.16, 1, 0.3, 1];
// One wide card, then a pair
const TILES = CASE_STUDIES.map((c, i) => ({ c, span: i ? "half" : "full", h: "md:aspect-[630/392]" }));

function Tile({ t, index }) {
  const full = t.span === "full";
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay: full ? 0 : (index % 2) * 0.12, ease: EASE }}
      className={full ? "md:col-span-2" : ""}
    >
      <Link
        href={`/work/${t.c.slug}`}
        data-cursor="View"
        className={`group relative block overflow-hidden bg-[#111] ${full ? "aspect-[4/5] md:aspect-[1280/775]" : `aspect-[4/5] ${t.h}`}`}
      >
        <div className="absolute inset-0 scale-[1.01] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
          <CaseVisual c={t.c} big={full} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <div className={`absolute left-6 md:left-10 right-6 bottom-6 md:bottom-10 ${full ? "md:max-w-[648px]" : "md:max-w-[550px]"}`}>
          <div className={`${full ? "text-[16px] md:text-[18px]" : "text-[14px]"} font-medium leading-[1.5] text-[var(--brand)]`}>{t.c.name}</div>
          <h3 className={`${full ? "text-[30px] md:text-[42px]" : "text-[24px] md:text-[28px]"} font-semibold leading-[1.5] text-white`}>{t.c.card.result}</h3>
          <p className={`${full ? "text-[16px] md:text-[18px]" : "text-[15px]"} leading-[1.5] tracking-[0.36px] text-white`}>{t.c.card.text}</p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function HomeWork() {
  return (
    <section id="work" className="bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap">
        <RevealLines lines={["Featured case studies"]} className="gs-h2" />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {TILES.map((t, i) => (
            <Tile key={t.c.slug} t={t} index={i} />
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link href="/work" className="liquid-btn liquid-btn-white"><span>See our work →</span></Link>
        </div>
      </div>
    </section>
  );
}

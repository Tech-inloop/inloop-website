"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import CTA from "@/components/CTA";
import Media from "@/components/gs/Media";
import CaseVisual from "@/components/gs/CaseVisual";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";
import { CASE_STUDIES, PAST_PROJECTS } from "@/data/caseStudies";
import { PRODUCT } from "@/data/websites";
import WebsiteCards from "@/components/WebsiteCards";
import { H2, P } from "@/components/gs/Blocks";
import WorkWall from "@/components/WorkWall";
import WorkFilm from "@/components/work/WorkFilm";
import CrmShowcase from "@/components/CrmShowcase";

const EASE = [0.16, 1, 0.3, 1];

function Arrow() {
  return (
    <svg viewBox="0 0 14 14" className="w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M3 11 11 3M4.5 3H11v6.5" />
    </svg>
  );
}

function FeaturedCard({ c, full, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay: full ? 0 : (index % 2) * 0.12, ease: EASE }}
      className={full ? "md:col-span-2" : ""}
    >
      <Link href={`/work/${c.slug}`} data-cursor="View" className="group block border border-[#5b5b5b] hover:border-white/60 transition-colors">
        <div className={`relative overflow-hidden ${full ? "aspect-[4/3] md:aspect-[1310/548]" : "aspect-[4/3] md:aspect-[644/430]"}`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
            <CaseVisual c={c} big={full} />
          </div>
          <span className="absolute right-[30px] top-[30px] text-white"><Arrow /></span>
        </div>
        <div className="p-6 md:p-10">
          <h3 className="text-[17px] font-normal text-[var(--brand)]">{c.name}</h3>
          <p className="mt-2 text-[26px] md:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-white">{c.card.result}</p>
          <p className="mt-3 max-w-[564px] text-[16px] md:text-[18px] font-light leading-[1.5] text-[#cecece]">{c.card.text}</p>
          <span className="arrow-link mt-6">Read case study <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </motion.div>
  );
}

function ProjectCard({ p, index, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(p)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: EASE }}
      data-cursor={p.media.kind === "video" ? "Play" : "View"}
      className="group text-left border border-[#5b5b5b] hover:border-white/60 transition-colors cursor-pointer"
    >
      <div className="relative aspect-[342/216] overflow-hidden bg-[#111]">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.06]">
          <Media src={p.media.src} position="top" alt={p.title} />
        </div>
      </div>
      <div className="px-4 pt-4 pb-5">
        <h3 className="text-[18px] md:text-[20px] font-medium leading-[1.3] text-white">{p.title}</h3>
        <div className="mt-1 text-[14px] font-light leading-[1.5] text-white/60">{p.type}</div>
      </div>
    </motion.button>
  );
}

function Lightbox({ item, onClose }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] bg-black/90 backdrop-blur-md flex items-center justify-center p-5 md:p-16 cursor-pointer"
          data-lenis-prevent
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full cursor-default"
          >
            {item.media.kind === "video" ? (
              <video src={item.media.src} autoPlay controls playsInline className="w-full max-h-[80vh] object-contain bg-black" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.media.src} alt={item.title} className="w-full max-h-[80vh] object-contain" />
            )}
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[20px] font-medium text-white">{item.title}</div>
                <div className="text-[14px] text-[var(--brand)]">{item.type}</div>
              </div>
              <button type="button" onClick={onClose} className="liquid-btn liquid-btn-ghost"><span>Close</span></button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function WorkClient() {
  const [lightbox, setLightbox] = useState(null);
  const [full, ...halves] = CASE_STUDIES;

  return (
    <>
      {/* words on the left, the moving wall of our work on the right, edge to edge */}
      <section className="relative grid grid-cols-1 overflow-hidden bg-[#000000] lg:min-h-[100svh] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 pb-12 pt-[130px] md:px-16 lg:py-[140px] lg:pr-12">
          <RevealLines as="h1" lines={["Marketing case studies and work from Inloop Media"]} className="max-w-[640px] text-[40px] md:text-[60px] font-medium leading-[1.06] tracking-[-0.03em] text-white" />
          <FadeUp delay={0.2} className="mt-8 max-w-[560px]">
            <P>Strategy, creative, production and performance coming together to solve real business problems, with the numbers to show for it.</P>
          </FadeUp>
        </div>
        <div className="px-5 md:px-16 lg:px-0">
          <WorkWall set="work" className="aspect-square w-full rounded-[22px] lg:aspect-auto lg:h-full lg:rounded-none" />
        </div>
      </section>

      <section id="case-studies" className="bg-[#000000] pt-[100px] pb-[40px]">
        <div className="gs-wrap-64">
          <RevealLines lines={["Featured case studies"]} className={H2} />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            <FeaturedCard c={full} full index={0} />
            {halves.map((c, i) => (
              <FeaturedCard key={c.slug} c={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="websites" className="bg-[#000000] pt-20 pb-[40px]">
        <div className="gs-wrap-64">
          <RevealLines lines={["Websites and online stores we've built"]} className={H2} />
          <WebsiteCards />
        </div>
      </section>

      <CrmShowcase p={PRODUCT} />

      <WorkFilm />

      <section id="video-work" className="bg-[#000000] pt-20 pb-[100px]">
        <div className="gs-wrap-64">
          <RevealLines lines={["Video ads and paid media work"]} className={H2} />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PAST_PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} p={p} index={i} onOpen={setLightbox} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

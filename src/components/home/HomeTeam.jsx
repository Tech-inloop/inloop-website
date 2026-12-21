"use client";

import { motion } from "framer-motion";
import { ArrowLink } from "@/components/gs/Blocks";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";
import { sizeOf } from "@/lib/media";
import { TEAM, COMPANY_LINKEDIN, altOf } from "@/data/team";

const EASE = [0.16, 1, 0.3, 1];

export default function HomeTeam() {
  return (
    <section id="people" data-chapter="The team" className="relative bg-[#000000] pt-[100px] pb-[100px] overflow-hidden">
      <div className="gs-wrap">
        <RevealLines lines={["The people in the loop"]} className="gs-h2" />
        <FadeUp delay={0.1}>
          <p className="mt-6 max-w-[560px] text-[17px] font-light leading-[1.55] text-white/75 md:text-[19px]">
            Senior people lead every project. There are no extra layers between the ones thinking and the ones doing.
          </p>
        </FadeUp>
        <div className="relative mt-12">
          {/* Group strip */}
          <div className="relative z-10 grid grid-cols-3 gap-0 md:h-[546px]">
            {TEAM.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                className="relative h-[46vw] md:h-full overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.photo}
                  alt={altOf(m)}
                  {...sizeOf(m.photo)}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  style={{ maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)" }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 -mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: EASE }}
              className="mx-auto w-full max-w-[310px] px-2 text-center"
            >
              <h3 className="text-[18px] leading-[1.5] tracking-[0.36px] uppercase text-white">{m.name}</h3>
              <div className="mt-2 text-[11px] font-semibold tracking-[0.55px] text-[var(--brand)]">{m.role}</div>
              <p className="mt-6 text-[14px] font-light leading-[1.6] text-white">{m.short}</p>
              <a href={m.linkedin || COMPANY_LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-[13px] text-white hover:text-[var(--brand)] transition-colors">
                LinkedIn <span>→</span>
              </a>
            </motion.div>
          ))}
        </div>
        <div className="relative z-10 mt-14 flex justify-center">
          <ArrowLink href="/about#team">Meet the team</ArrowLink>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { RevealLines } from "@/components/home/SectionHead";
import { METHOD } from "@/data/home";

const EASE = [0.16, 1, 0.3, 1];

export default function HomeMethod() {
  return (
    <section id="how-we-work" className="bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap">
        <RevealLines lines={["Systems first, scale second"]} className="gs-h2" />

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
          className="mt-20 h-[0.5px] bg-[var(--brand)] origin-left"
        />

        <div className="mt-[60px] grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-[6vw]">
          {METHOD.map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
            >
              <h3 className="text-[28px] font-normal leading-[1.2] text-white">{c.t}</h3>
              <p className="mt-3 text-[17px] font-light leading-[1.55] text-white/80">{c.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

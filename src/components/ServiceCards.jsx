"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowLink } from "@/components/gs/Blocks";
import { SCENES } from "@/components/home/ServiceScenes";
import { HOME_SERVICES } from "@/data/home";

/** A service's coloured panel with its little scene playing while it is on screen (same scenes as the homepage). */
export function ServiceScene({ href, className = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.35 });
  const still = useReducedMotion();
  const sc = SCENES[href];
  if (!sc) return null;
  const { bg, ink, Scene } = sc;
  return (
    <div ref={ref} aria-hidden="true" style={{ background: bg, color: ink }} className={`relative overflow-hidden [container-type:size] ${className}`}>
      <Scene play={seen && !still} />
    </div>
  );
}

/** Every service as a coloured card: its scene on top, what it is and a link underneath. */
export default function ServiceCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
      {HOME_SERVICES.map((s, i) => {
        const sc = SCENES[s.href];
        if (!sc) return null;
        return (
          <article key={s.href} style={{ background: sc.bg, color: sc.ink }} className={`flex flex-col overflow-hidden rounded-[22px] ${i === 0 ? "md:col-span-2" : ""}`}>
            <ServiceScene href={s.href} className={i === 0 ? "h-[360px] lg:h-[520px]" : "h-[340px] lg:h-[440px]"} />
            <div className="px-6 pb-7 pt-5 lg:px-9 lg:pb-9">
              <h2 className="text-balance text-[30px] font-medium leading-[1] tracking-[-0.045em] lg:text-[44px]">{s.t}</h2>
              <p className="mt-3 max-w-[560px] text-[15px] leading-[1.45] opacity-85 lg:text-[17px]">{s.d}</p>
              <ArrowLink href={s.href} className="mt-5 !text-inherit">{s.cta}</ArrowLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}

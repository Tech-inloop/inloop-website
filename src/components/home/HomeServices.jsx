"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink } from "@/components/gs/Blocks";
import { SCENES } from "@/components/home/ServiceScenes";
import { SCENE_MEDIA } from "@/data/placements";
import { HOME_SERVICES } from "@/data/home";

function Strip({ s, on, wide, onOpen }) {
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.45 });
  const { name, bg, ink, Scene } = SCENES[s.href];
  // On a phone every card is open, so its scene plays when the card is on screen
  const play = seen && (on || !wide);
  return (
    <article
      ref={ref}
      onMouseEnter={onOpen}
      onFocus={onOpen}
      onClick={onOpen}
      style={{ "--grow": on ? 8 : 1, background: bg, color: ink }}
      className="relative h-[560px] w-[84vw] max-w-[420px] shrink-0 snap-start overflow-hidden lg:h-full lg:w-0 lg:max-w-none lg:shrink lg:grow-(--grow) lg:basis-0 lg:transition-[flex-grow] lg:duration-[900ms] lg:ease-[cubic-bezier(0.16,1,0.3,1)]"
    >
      {/* Closed: the name, as big as the strip allows */}
      <span aria-hidden="true" className={`absolute inset-x-0 top-6 hidden whitespace-nowrap pl-[0.5vw] text-[4.1vw] font-medium leading-none tracking-[-0.055em] transition-opacity [writing-mode:vertical-rl] lg:flex lg:items-center lg:justify-start ${on ? "opacity-0 duration-150" : "opacity-100 delay-300 duration-500"}`}>
        {name}
      </span>

      {/* Open: fixed width, so nothing inside moves while the strip grows */}
      <div className={`absolute inset-y-0 left-0 flex w-full flex-col lg:w-[43.2vw] lg:transition-opacity ${on ? "lg:opacity-100 lg:delay-200 lg:duration-500" : "lg:pointer-events-none lg:opacity-0 lg:duration-150"}`}>
        <div aria-hidden="true" className="relative min-h-0 flex-1 overflow-hidden [container-type:size]">
          <Scene play={play} media={SCENE_MEDIA.home} />
        </div>
        <div className="relative px-6 pb-7 pt-6 lg:px-[2.2vw] lg:pb-9 lg:pt-7" style={{ background: bg }}>
          <h3 className="text-balance text-[30px] font-medium leading-[1] tracking-[-0.045em] lg:text-[clamp(34px,3.4vw,62px)]">{s.t}</h3>
          <p className="mt-3 max-w-[560px] text-[15px] leading-[1.45] opacity-85 lg:text-[17px]">{s.d}</p>
          <ArrowLink href={s.href} className="mt-5 !text-inherit">{s.cta}</ArrowLink>
        </div>
      </div>
    </article>
  );
}

/** Eleven strips. The open one shows its service at work; they open in turn until you point at one. On a phone, cards to swipe. */
export default function HomeServices() {
  const box = useRef(null);
  const seen = useInView(box, { amount: 0.4 });
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const q = window.matchMedia("(min-width: 1024px)");
    const set = () => setWide(q.matches);
    set();
    q.addEventListener("change", set);
    return () => q.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (!seen || held || still || !wide) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % HOME_SERVICES.length), 5200);
    return () => clearTimeout(id);
  }, [active, seen, held, still, wide]);

  return (
    <section id="our-services" data-chapter="Services" className="overflow-hidden bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
        <RevealLines lines={["Digital and on‑ground marketing services under one roof"]} className="gs-h2 max-w-[760px]" />
        <FadeUp delay={0.15}>
          <p className="max-w-[440px] text-[16px] font-light leading-[1.55] text-white/70 md:text-[18px]">
            Start with one, or hand us the whole loop. Eleven services, already at work for apps, fashion, FMCG, SaaS, D2C, professional services and real estate.
          </p>
        </FadeUp>
      </div>

      <div ref={box} onMouseLeave={() => setHeld(false)} className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 md:scroll-px-8 md:px-8 lg:mt-16 lg:h-[84svh] lg:min-h-[640px] lg:snap-none lg:gap-0 lg:overflow-visible lg:px-0">
        {HOME_SERVICES.map((s, i) => (
          <Strip key={s.href} s={s} on={i === active} wide={wide} onOpen={() => { setActive(i); setHeld(true); }} />
        ))}
      </div>
    </section>
  );
}

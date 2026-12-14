"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { INDUSTRY_WORK, WorkPic } from "@/components/home/industryWork";
import { INDUSTRIES_LINE } from "@/data/home";

const CARDS = [...INDUSTRY_WORK, ...INDUSTRY_WORK]; // twice round, so the wall has no gap
const STEP = 360 / CARDS.length;
const DRIFT = 3.2; // degrees a second

/** One industry: its work changes in place, one piece after another. */
function Card({ it, n, live }) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setK((v) => (v + 1) % it.pics.length), 3400 + (n % 4) * 450);
    return () => clearInterval(id);
  }, [live, it, n]);
  const by = [...new Set(it.pics.map((p) => p.by).filter(Boolean))];
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#111] ring-1 ring-white/10">
      {it.pics.map((p, i) => (
        <div key={p.src || p.big} className={`absolute inset-0 transition-[opacity,scale] duration-[1100ms] ease-out ${i === k ? "z-10 scale-100 opacity-100" : "scale-[1.08] opacity-0 delay-[1100ms] !duration-0"}`}>
          {p.src ? <WorkPic pic={p} /> : <div className="h-full pb-[52%]" style={{ background: p.bg }}><WorkPic pic={p} /></div>}
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/75 to-transparent px-[7%] pb-[7%] pt-[34%] text-white">
        <h3 className="text-[calc(var(--w)*0.088)] font-medium leading-[1.02] tracking-[-0.04em]">{it.name}</h3>
        {by.length > 0 && <p className="mt-2 text-[13px] leading-[1.35] text-white/75">{by.join(", ")}</p>}
      </div>
    </div>
  );
}

/** Our work on the inside of a round wall that turns slowly. Drag it, or point at it to hold it still. */
export default function IndustriesRing() {
  const box = useRef(null);
  const ring = useRef(null);
  const seen = useInView(box, { margin: "100px" });
  const hand = useRef({ x: 0, down: false, over: false, push: 0 });

  // Card width and wall radius follow the width of the screen
  useEffect(() => {
    const el = box.current;
    const set = () => {
      const w = Math.min(440, Math.max(236, el.clientWidth * 0.232));
      el.style.setProperty("--w", `${w}px`);
      el.style.setProperty("--r", `${(w * 1.06) / (2 * Math.tan((STEP * Math.PI) / 360))}px`);
    };
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = hand.current;
    let turn = Number(ring.current.dataset.turn || 0);
    let speed = 0;
    let last = 0;
    let raf;
    const tick = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      speed += ((still || h.over || h.down ? 0 : DRIFT) - speed) * Math.min(1, dt * 3);
      turn += speed * dt + h.push;
      h.push *= h.down ? 0 : Math.pow(0.03, dt); // a flick carries on, then settles
      if (Math.abs(h.push) < 0.001) h.push = 0;
      ring.current.dataset.turn = turn;
      ring.current.style.transform = `translateZ(var(--r)) rotateY(${turn}deg)`;
      [...ring.current.children].forEach((c, n) => {
        const a = ((((n * STEP - turn) % 360) + 540) % 360) - 180; // how far round from straight ahead
        c.style.visibility = Math.abs(a) > 66 ? "hidden" : "visible";
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen]);

  const end = () => { hand.current.down = false; };
  return (
    <section className="overflow-hidden bg-[#000000] pb-[100px] pt-[100px]">
      <div className="gs-wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
        <RevealLines lines={["Industries we market"]} className="gs-h2 shrink-0" />
        <FadeUp delay={0.1}>
          <p className="max-w-[640px] text-[16px] font-light leading-[1.55] text-white/70 md:text-[18px]">{INDUSTRIES_LINE}</p>
        </FadeUp>
      </div>

      <div
        ref={box}
        onPointerEnter={(e) => { hand.current.over = e.pointerType === "mouse"; }}
        onPointerLeave={() => { hand.current.over = false; end(); }}
        onPointerDown={(e) => { hand.current.down = true; hand.current.x = e.clientX; }}
        onPointerMove={(e) => {
          const h = hand.current;
          if (!h.down) return;
          h.push = ((e.clientX - h.x) / box.current.clientWidth) * 62;
          h.x = e.clientX;
        }}
        onPointerUp={end}
        onPointerCancel={end}
        className="relative mt-10 flex h-[calc(var(--w,320px)*1.95)] cursor-grab touch-pan-y select-none items-center justify-center overflow-hidden [perspective:calc(var(--w,320px)*2.9)] active:cursor-grabbing lg:mt-6"
      >
        <div ref={ring} className="relative h-[calc(var(--w)*1.36)] w-(--w) [transform-style:preserve-3d]">
          {CARDS.map((it, n) => (
            <div key={n} aria-hidden={n >= INDUSTRY_WORK.length || undefined} style={{ transform: `rotateY(${-n * STEP}deg) translateZ(calc(var(--r) * -1))` }} className="absolute inset-0">
              <Card it={it} n={n} live={seen} />
            </div>
          ))}
        </div>
        {/* the wall comes out of the black at both ends */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[16%] bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[16%] bg-gradient-to-l from-black via-black/60 to-transparent" />
      </div>
    </section>
  );
}

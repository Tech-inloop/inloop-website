"use client";

// Four vendors or one team: the visitor drags the line across. It slides by itself once, so the idea lands without a drag too.
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";

// left / top and tilt of each loose pill, phone then wide screen
const PARTS = [
  { many: "Four calls", one: "One call", at: "left-[55%] top-[24%] lg:left-[8%] lg:top-[36%]", r: -8 },
  { many: "Four plans", one: "One plan", at: "left-[62%] top-[35%] lg:left-[57%] lg:top-[30%]", r: 10 },
  { many: "Four bills", one: "One bill", at: "left-[54%] top-[46%] lg:left-[32%] lg:top-[56%]", r: 6 },
  { many: "Four deadlines", one: "One deadline", at: "left-[55%] top-[58%] lg:left-[66%] lg:top-[56%]", r: -9 },
];
const TITLE = "absolute top-[7%] text-[27px] font-medium leading-[1] tracking-[-0.05em] lg:text-[clamp(56px,6vw,112px)]";
const PILL = "whitespace-nowrap rounded-full px-4 py-2.5 text-[17px] font-medium leading-none tracking-[-0.04em] lg:px-[2vw] lg:py-[1.25vw] lg:text-[clamp(26px,2.5vw,46px)]";
const NOTE = "absolute bottom-[6%] w-[39%] max-w-[400px] text-[13px] leading-[1.45] lg:text-[clamp(16px,1.35vw,22px)]";

export default function HomeCompare() {
  const box = useRef(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [cut, setCut] = useState(50);
  const hint = useRef(null);

  useEffect(() => {
    if (!seen || still) return;
    hint.current = animate(50, [50, 82, 20, 50], { duration: 3.6, delay: 0.3, ease: "easeInOut", onUpdate: setCut });
    return () => hint.current?.stop();
  }, [seen, still]);
  const hold = () => hint.current?.stop();

  return (
    <section id="one-team" data-chapter="One team" className="bg-black pb-[60px] pt-[60px]">
      <div className="gs-wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <RevealLines lines={["Hire four vendors, or one team"]} className="gs-h2 max-w-[760px]" />
          <FadeUp delay={0.15}><p className="max-w-[420px] text-[16px] font-light leading-[1.55] text-white/70 md:text-[18px]">Same campaign, two very different months for you. Drag the line and see.</p></FadeUp>
        </div>

        <div ref={box} className="relative mt-10 h-[540px] select-none overflow-hidden rounded-[24px] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white lg:mt-14 lg:h-[min(720px,78svh)] lg:min-h-[520px] lg:rounded-[40px]">
          <div className="absolute inset-0 bg-[#d8412f] text-white">
            <h3 className={`${TITLE} right-[6%] text-right`}>Four vendors</h3>
            {PARTS.map((it) => <span key={it.many} style={{ rotate: `${it.r}deg` }} className={`absolute ${it.at} ${PILL} bg-white text-[#0e0e10]`}>{it.many}</span>)}
            <p className={`${NOTE} right-[6%] text-right`}>You explain the same idea four times, then chase everyone yourself.</p>
          </div>
          <div style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }} className="absolute inset-0 bg-[var(--brand)] text-[#0e0e10]">
            <h3 className={`${TITLE} left-[6%]`}>One team</h3>
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 hidden h-1 -translate-y-1/2 bg-[#0e0e10] lg:block" />
            <div className="absolute left-[6%] top-[41%] flex -translate-y-1/2 flex-col items-start gap-3 lg:inset-x-[5%] lg:top-1/2 lg:flex-row lg:items-center lg:justify-between">
              {PARTS.map((it) => <span key={it.one} className={`${PILL} bg-[#0e0e10] text-white`}>{it.one}</span>)}
            </div>
            <p className={`${NOTE} left-[6%]`}>You explain it once. We plan it, make it, launch it and keep improving it.</p>
          </div>
          <div aria-hidden="true" style={{ left: `${cut}%` }} className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white">
            <span className="absolute left-1/2 top-[74%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[20px] text-black shadow-xl lg:h-[76px] lg:w-[76px] lg:text-[24px]">↔</span>
          </div>
          {/* The real control: a slider over the whole card. Up and down still scrolls the page on a phone. */}
          <input type="range" min="3" max="97" step="any" value={cut} onPointerDown={hold} onKeyDown={hold} onChange={(e) => { hold(); setCut(+e.target.value); }} aria-label="Compare one team with four vendors" className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
        </div>
      </div>
    </section>
  );
}

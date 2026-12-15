"use client";

import { useRef } from "react";
import { useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink, Button } from "@/components/gs/Blocks";
import { SCRIPTS } from "@/data/scripts";

// The same never-ending tilted wall as the CRM section, built from real reel scripts and shot lists.
const GAP = 24;
const TOP = -1850;
const BOTTOM = 1000;
const SPARE = 720;
const TALL = { script: 500, shot: 330 };

const pad = (n) => String(n).padStart(2, "0");
const SHOTS = SCRIPTS.filter((s) => s.props);
const card = (type, i) => (type === "script" ? { type, s: SCRIPTS[i % SCRIPTS.length] } : { type, s: SHOTS[i % SHOTS.length] });

function column(width, speed, list, start, phone = true) {
  const out = [];
  let y = 0;
  while (y < BOTTOM - TOP + SPARE) {
    for (const c of list) {
      const height = TALL[c.type];
      out.push({ ...c, height, y });
      y += height + GAP;
    }
  }
  return { width, speed, start, phone, cards: out, length: y };
}
const COLUMNS = [
  column(380, 24, [card("script", 0), card("shot", 0), card("script", 4)], 200, false),
  column(380, -30, [card("script", 1), card("script", 5), card("shot", 1)], 0),
  column(380, 27, [card("shot", 2), card("script", 2), card("script", 6)], 500),
  column(380, -33, [card("script", 3), card("shot", 3), card("script", 7)], 300),
  column(380, 25, [card("script", 6), card("script", 0), card("shot", 0)], 800, false),
];
const place = (c, y, moved) => `translate3d(0,${((((y + c.start + moved) % c.length) + c.length) % c.length) + TOP - SPARE}px,0)`;

const Label = ({ children }) => <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--brand)]">{children}</div>;

function ScriptCard({ s }) {
  return (
    <>
      <div className="flex items-center justify-between text-[12px] text-white/45">
        <span>Finance with RJ</span>
        <span className="font-mono">SCRIPT {pad(s.n)}</span>
      </div>
      <div className="mt-2 text-[20px] font-medium leading-tight">{s.topic}</div>
      <div className="mt-5"><Label>Hook</Label></div>
      <p className="mt-1.5 line-clamp-4 text-[17px] leading-[1.4] text-white">{s.hook}</p>
      <div className="mt-4"><Label>Story</Label></div>
      <p className="mt-1.5 line-clamp-3 text-[14px] leading-[1.5] text-white/60">{s.story}</p>
      <div className="mt-auto rounded-[10px] bg-white/[0.06] px-3.5 py-3 ring-1 ring-white/10">
        <Label>Call to action</Label>
        <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-white/85">{s.cta}</p>
      </div>
    </>
  );
}

function ShotCard({ s }) {
  return (
    <>
      <div className="flex items-center justify-between text-[12px] text-white/45">
        <span>Shot list · Hook</span>
        <span className="font-mono">SCRIPT {pad(s.n)}</span>
      </div>
      <div className="mt-4"><Label>Props</Label></div>
      <p className="mt-1.5 line-clamp-2 text-[15px] leading-snug text-white">{s.props}</p>
      <div className="mt-4"><Label>Direction</Label></div>
      <ul className="mt-1.5 space-y-1 text-[14px] leading-snug text-white/65">
        {s.direction.map((d) => <li key={d} className="line-clamp-2">· {d}</li>)}
      </ul>
      {s.edit[0] && (
        <div className="mt-auto flex items-center gap-2 text-[13px] text-white/55">
          <span className="rounded bg-[var(--brand)]/20 px-1.5 py-0.5 font-mono text-[10px] text-[var(--brand)]">EDIT</span>
          <span className="line-clamp-1">{s.edit[0]}</span>
        </div>
      )}
    </>
  );
}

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
      {c.cards.map((k, i) => (
        <div key={i} style={{ height: k.height, transform: place(c, k.y, 0) }} className="absolute inset-x-0 top-0 flex flex-col rounded-[20px] bg-[#131315] p-6 ring-1 ring-white/15 will-change-transform">
          {k.type === "script" ? <ScriptCard s={k.s} /> : <ShotCard s={k.s} />}
        </div>
      ))}
    </div>
  );
}

/** Reel scripts we write: hook, story, call to action and shot list, as a never-ending tilted wall. */
export default function HomeScripts() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const seen = useInView(ref, { margin: "200px" });
  return (
    <section ref={ref} id="scripts" className="relative flex flex-col overflow-hidden bg-[#000000] pt-[100px] lg:h-[min(100svh,980px)] lg:min-h-[700px] lg:justify-center lg:pt-0">
      <div aria-hidden="true" className="relative order-2 mt-6 h-[460px] overflow-hidden lg:absolute lg:inset-0 lg:mt-0 lg:h-auto [perspective:2200px]">
        <div className="absolute left-1/2 top-1/2 flex h-0 gap-6 [transform-style:preserve-3d] [transform:translateX(-50%)_rotateX(46deg)_rotateZ(26deg)_scale(0.62)] lg:left-[32%] lg:[transform:translateX(-50%)_rotateX(46deg)_rotateZ(26deg)]">
          {COLUMNS.map((c, i) => <Column key={i} c={c} run={seen && !still} />)}
        </div>
        <span className="absolute inset-0 bg-[linear-gradient(#000,transparent_24%,transparent_72%,#000)]" />
        <span className="absolute inset-0 hidden bg-[linear-gradient(270deg,#000_24%,rgba(0,0,0,0.72)_40%,transparent_60%,transparent_90%,#000)] lg:block" />
      </div>

      <div className="gs-wrap pointer-events-none relative z-10 order-1 flex w-full lg:justify-end">
        <div className="pointer-events-auto max-w-[480px]">
          <RevealLines lines={["Scripts that start", "conversations"]} className="gs-h2" />
          <FadeUp delay={0.1}>
            <p className="mt-5 text-[17px] leading-[1.55] text-white/85 md:text-[18px]">
              Every reel starts on paper. We write the hook, the story and the call to action, then plan each shot: props, direction and edit. These are real scripts from Finance with RJ.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/contact#form">Get scripts like these</Button>
              <ArrowLink href="/services/content">Content services</ArrowLink>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLink, Button } from "@/components/gs/Blocks";

// Function-form transforms keep scroll-linked values on the JS path
const range = (from, to, a, b) => (v) => a + (b - a) * Math.min(1, Math.max(0, (v - from) / (to - from)));

// The homepage banner film (made by the team, has its own words). Desktop: full screen edge to edge (wide
// screens fill completely; 16:10 laptops keep a thin black band top and bottom so no words get cut). Phones: a vertical cut
// of the film fills the screen. Soft edges let any band melt into the black around it. Bump ?v= when the file changes.
const FILM_BG = "#050505";
const EDGE_MD = "linear-gradient(to bottom, transparent, #000 5%, #000 95%, transparent)";
const EDGE = "linear-gradient(to right, transparent, #000 3%, #000 97%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 90%, transparent)";

function Showreel() {
  const ref = useRef(null);
  const btn = useRef(null);
  // Browsers only let a film play out loud after the visitor has clicked or tapped once: it starts quiet,
  // the first tap anywhere turns the sound on, and the button switches it off / on again.
  const [sound, setSound] = useState(false);
  const [fast, setFast] = useState(1);
  const toggle = (on) => {
    const v = ref.current;
    if (!v) return;
    v.muted = !on;
    if (on) v.play().catch(() => {});
    setSound(on);
  };
  useEffect(() => {
    const first = (e) => {
      if (btn.current?.contains(e.target)) return;
      toggle(true);
      off();
    };
    const off = () => ["pointerdown", "keydown"].forEach((t) => window.removeEventListener(t, first));
    ["pointerdown", "keydown"].forEach((t) => window.addEventListener(t, first));
    return off;
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return v.pause();
    // starts as the intro loader lifts, and rests while it is off screen
    let seen = true;
    let ready = false;
    let tried = false;
    const go = () => {
      if (!(seen && ready)) return v.pause();
      // First play: out loud if the browser allows it (people who visit often), else quietly
      if (!tried) {
        tried = true;
        v.muted = false;
        return v.play().then(
          () => setSound(true),
          () => {
            v.muted = true;
            v.play().catch(() => {});
          }
        );
      }
      v.play().catch(() => {});
    };
    const id = setTimeout(() => {
      ready = true;
      go();
    }, 3200);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      go();
    });
    io.observe(v);
    return () => {
      clearTimeout(id);
      io.disconnect();
    };
  }, []);
  // Scrolling fast-forwards the film: the quicker the scroll, the faster it plays (up to 4x), easing back to
  // normal once the page stops, so a visitor sees more of it before moving on.
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = scrollY;
    let rate = 1;
    let shown = 1;
    let id;
    const tick = () => {
      const dy = Math.abs(scrollY - last);
      last = scrollY;
      const aim = Math.min(4, 1 + dy * 0.18);
      // speed up quickly, slow down gently
      rate += (aim - rate) * (aim > rate ? 0.25 : 0.04);
      if (Math.abs(rate - v.playbackRate) > 0.05) v.playbackRate = rate < 1.05 ? 1 : rate;
      const label = rate < 1.3 ? 1 : Math.round(rate * 2) / 2;
      if (label !== shown) setFast((shown = label));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="absolute inset-0">
      {/* soft edges: some screens draw video black a shade off the page's black, so no hard line shows */}
      <video
        aria-hidden="true"
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-contain max-md:object-cover max-md:![mask-image:none] max-md:![-webkit-mask-image:none] md:![mask-image:var(--edge-md)] md:![-webkit-mask-image:var(--edge-md)] [@media(min-aspect-ratio:16/9)]:object-cover [@media(min-aspect-ratio:16/9)]:![mask-image:none] [@media(min-aspect-ratio:16/9)]:![-webkit-mask-image:none]"
        style={{ maskImage: EDGE, WebkitMaskImage: EDGE, maskComposite: "intersect", WebkitMaskComposite: "source-in", "--edge-md": EDGE_MD }}
      >
        <source src="/videos/hero-banner-vertical.mp4?v=1" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/hero-banner.mp4?v=3" type="video/mp4" />
      </video>
      {/* the film fills the screen, so the line and buttons at its foot get a dark floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-black/90 to-transparent md:h-[22%] md:from-black/85" />
      <button
        ref={btn}
        type="button"
        onClick={() => toggle(!sound)}
        aria-label={sound ? "Turn the film's sound off" : "Turn the film's sound on"}
        className="absolute right-4 top-[84px] z-10 flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/85 backdrop-blur transition hover:bg-black/70 md:right-8 md:top-[96px]"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H2v6h4l5 4V5z" />
          {sound ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="m22 9-6 6M16 9l6 6" />}
        </svg>
        {sound ? "Sound on" : "Sound off"}
      </button>
      {/* shows while scrolling has the film running fast */}
      <div aria-hidden className={`pointer-events-none absolute right-4 top-[130px] z-10 flex items-center gap-1.5 rounded-full bg-[var(--brand)] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-black transition-opacity duration-300 md:right-8 md:top-[146px] ${fast > 1 ? "opacity-100" : "opacity-0"}`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M2 5v14l9-7zM12 5v14l9-7z" /></svg>
        {fast > 1 ? `${fast}x` : ""}
      </div>
    </div>
  );
}

/** The hero: the film full screen, the words at its foot. It stays pinned for a long stretch of scrolling (which
 * fast-forwards the film, see Showreel) before the page slides up over it. */
export default function HomeHero() {
  const { scrollY } = useScroll();
  const words = useTransform(scrollY, range(80, 480, 1, 0));
  const lift = useTransform(scrollY, range(80, 480, 0, -50));

  return (
    <section className="relative h-[calc(100svh+2200px)] md:h-[calc(100svh+2600px)]" style={{ background: FILM_BG }}>
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <Showreel />
        <motion.div style={{ opacity: words, y: lift }} className="absolute inset-x-0 bottom-0 z-10 pb-8 md:pb-12">
          <div className="gs-wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <h1 className="max-w-[360px] text-balance text-[19px] font-medium leading-[1.3] text-white md:text-[22px]">
              Inloop Media, a creative marketing agency in India
            </h1>
            <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-4">
              <Button href="#contact">Share a brief with us</Button>
              <ArrowLink href="/work">See our work</ArrowLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

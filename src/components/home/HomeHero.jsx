"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLink, Button } from "@/components/gs/Blocks";

// Function-form transforms keep scroll-linked values on the JS path
const range = (from, to, a, b) => (v) => a + (b - a) * Math.min(1, Math.max(0, (v - from) / (to - from)));

const LOGOS = ["Meta", "Google", "Shopify", "TikTok", "YouTube", "Instagram", "LinkedIn", "Taboola", "Microsoft Ads", "Jio Ads"];

export function LogoStrip() {
  return (
    <div className="relative h-[160px] flex items-center overflow-hidden gs-marquee-mask">
      <div className="gs-marquee flex items-center w-max">
        {[...LOGOS, ...LOGOS].map((l, i) => (
          <span key={i} className="px-12 text-[30px] font-bold tracking-tight text-white/80 whitespace-nowrap">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

// The homepage banner film (made by the team, has its own words). Desktop: full screen edge to edge (wide
// screens fill completely; 16:10 laptops keep a thin black band top and bottom so no words get cut). Phones: shown
// whole (a tall screen would cut its words). Soft edges let any band melt into the black around it. Bump ?v= when the file changes.
const FILM_BG = "#050505";
const EDGE_MD = "linear-gradient(to bottom, transparent, #000 5%, #000 95%, transparent)";
const EDGE = "linear-gradient(to right, transparent, #000 3%, #000 97%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 90%, transparent)";

function Showreel() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return v.pause();
    // starts as the intro loader lifts, and rests while it is off screen
    let seen = true;
    let ready = false;
    const go = () => (seen && ready ? v.play().catch(() => {}) : v.pause());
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
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-[64px] bottom-[170px] md:inset-0">
      {/* soft edges: some screens draw video black a shade off the page's black, so no hard line shows */}
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-contain md:![mask-image:var(--edge-md)] md:![-webkit-mask-image:var(--edge-md)] [@media(min-aspect-ratio:16/9)]:object-cover [@media(min-aspect-ratio:16/9)]:![mask-image:none] [@media(min-aspect-ratio:16/9)]:![-webkit-mask-image:none]"
        style={{ maskImage: EDGE, WebkitMaskImage: EDGE, maskComposite: "intersect", WebkitMaskComposite: "source-in", "--edge-md": EDGE_MD }}
      >
        <source src="/videos/hero-banner-mobile.mp4?v=2" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/hero-banner.mp4?v=2" type="video/mp4" />
      </video>
      {/* desktop: the film fills the screen, so the line and buttons at its foot get a dark floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[22%] bg-gradient-to-t from-black/85 to-transparent md:block" />
    </div>
  );
}

/** The hero: the film full screen, the words at its foot. It stays pinned while the page slides up over it. */
export default function HomeHero() {
  const { scrollY } = useScroll();
  const words = useTransform(scrollY, range(80, 480, 1, 0));
  const lift = useTransform(scrollY, range(80, 480, 0, -50));

  return (
    <section className="relative h-[calc(100svh+700px)]" style={{ background: FILM_BG }}>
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

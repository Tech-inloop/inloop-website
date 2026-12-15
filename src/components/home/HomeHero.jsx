"use client";

import { useEffect, useRef, useState } from "react";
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

// The showreel: one still shot per word, each 1.6s (Monèshrey pouch, our studio shoot, Monèshrey faces,
// atmosfere.in, a Khuraak ad, the Transform campaign). Bump ?v= when the file changes so browsers fetch the new one. New edit? Update CUTS with the second each scene starts.
const CUTS = [0, 1.6, 3.2, 4.8, 6.4, 8.0];
const WORDS = ["Branding", "Content", "Social", "Websites", "Performance", "Campaigns"];

function Showreel() {
  const ref = useRef(null);
  const [word, setWord] = useState(0);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return v.pause();
    // starts as the intro loader lifts, and rests while it is off screen
    let seen = true;
    let ready = false;
    let raf = 0;
    const follow = () => {
      const cut = CUTS.findLastIndex((t) => v.currentTime >= t - 0.02);
      setWord(Math.max(0, cut));
      raf = requestAnimationFrame(follow);
    };
    const go = () => {
      cancelAnimationFrame(raf);
      if (!seen || !ready) return v.pause();
      v.play().catch(() => {});
      follow();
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
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <video ref={ref} muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover">
        <source src="/videos/hero-reel-mobile.mp4?v=3" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/hero-reel.mp4?v=3" type="video/mp4" />
      </video>
      {/* keeps the white word readable over the brightest shots */}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="whitespace-nowrap font-medium leading-none tracking-[-0.06em] text-white" style={{ fontSize: `${168 / Math.max(6.4, WORDS[word].length)}vw` }}>
          {WORDS[word]}
        </span>
      </div>
    </div>
  );
}

/** The hero: the film full screen, the words at its foot. It stays pinned while the page slides up over it. */
export default function HomeHero() {
  const { scrollY } = useScroll();
  const words = useTransform(scrollY, range(80, 480, 1, 0));
  const lift = useTransform(scrollY, range(80, 480, 0, -50));

  return (
    <section className="relative h-[calc(100svh+700px)] bg-[#000000]">
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <Showreel />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-black/70 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black via-black/60 to-transparent" />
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

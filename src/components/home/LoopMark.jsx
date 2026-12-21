"use client";

// Our infinity mark, small at the foot of the homepage: it fills up as you read and names where you are.
import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

const LOOP = "M200 100C160 40 120 22 84 22a78 78 0 0 0 0 156c36 0 76-18 116-78s80-78 116-78a78 78 0 0 1 0 156c-36 0-76-18-116-78Z";

/** The guide at the foot of the screen. Sections name themselves with data-chapter; a tap goes to the next one. */
export function LoopGuide() {
  const { scrollYProgress } = useScroll();
  const [now, setNow] = useState(null); // { name, next }
  useEffect(() => {
    const all = [...document.querySelectorAll("[data-chapter]")];
    const form = document.getElementById("contact");
    const check = () => {
      // Out of the way as soon as the form comes up
      const atForm = form && form.getBoundingClientRect().top < innerHeight;
      const i = atForm ? -1 : all.findIndex((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= innerHeight * 0.5 && r.bottom > innerHeight * 0.5;
      });
      setNow((was) => {
        const name = all[i]?.dataset.chapter || null;
        return was?.name === name ? was : name && { name, next: all[i + 1]?.id || "contact" };
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return (
    <a
      href={`#${now?.next || "contact"}`}
      aria-label="Go to the next section"
      tabIndex={now ? undefined : -1}
      className={`fixed bottom-5 left-1/2 z-[80] flex h-12 -translate-x-1/2 items-center gap-3 rounded-full bg-black/80 pl-4 pr-5 text-[14px] text-white ring-1 ring-white/20 backdrop-blur-md transition-[opacity,translate] duration-500 hover:ring-white/50 md:bottom-8 ${now ? "" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <svg viewBox="-14 8 428 184" className="h-[17px] w-[40px] overflow-visible" aria-hidden="true">
        <path d={LOOP} fill="none" stroke="currentColor" strokeWidth="34" opacity="0.25" />
        <motion.path d={LOOP} fill="none" stroke="var(--brand)" strokeWidth="34" style={{ pathLength: scrollYProgress }} />
      </svg>
      <span className="whitespace-nowrap">{now?.name}</span>
    </a>
  );
}

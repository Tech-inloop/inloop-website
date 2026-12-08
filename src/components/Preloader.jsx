"use client";

// Intro: the Inloop ∞ assembles from particles (same motion graphic as the coming-soon page) while the
// count runs to 100, then the particles burst outward and the screen fades onto the site.
import { useEffect, useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import ParticleLogo from "@/components/ParticleLogo";

// Runs once per full page load (the root layout never remounts on client navigation)
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [burst, setBurst] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 2.6,
      ease: [0.33, 0, 0.2, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setBurst(true);
        setTimeout(() => setDone(true), 700);
      },
    });
    // Safety net: never let the loader block the site
    const fallback = setTimeout(() => setDone(true), 4500);
    return () => {
      controls.stop();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-[#000000]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(closest-side, rgba(129,140,248,.22), transparent)", filter: "blur(30px)", opacity: 0.3 + count / 140 }}
          />
          {/* full-screen canvas: particles fly in from, and burst out to, the whole screen */}
          <div className="absolute inset-0">
            <ParticleLogo intro burst={burst} maxLogo={Math.min(typeof window === "undefined" ? 620 : window.innerWidth * 0.82, 620)} />
          </div>
          {/* shockwave as the particles burst */}
          {burst && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0.7 }}
                animate={{ scale: 3.2, opacity: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.17 }}
                className="pointer-events-none absolute left-1/2 top-1/2 -ml-[20vmin] -mt-[20vmin] h-[40vmin] w-[40vmin] rounded-full border border-[#c7d2fe]/50 shadow-[0_0_60px_rgba(129,140,248,.35),inset_0_0_60px_rgba(129,140,248,.25)]"
              />
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.35, 0] }}
                transition={{ duration: 0.6, delay: 0.15, times: [0, 0.2, 1] }}
                className="pointer-events-none absolute inset-0"
                style={{ background: "radial-gradient(circle at center, rgba(199,210,254,.5), transparent 55%)" }}
              />
            </>
          )}

          <motion.img
            src="/images/inloop-wordmark.svg"
            alt=""
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={burst ? { opacity: 0, y: -8, filter: "blur(6px)" } : count > 60 ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 mt-[min(22vw,190px)] h-5 w-auto -translate-x-1/2 md:h-6"
          />

          <motion.div
            animate={{ opacity: burst ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-8 left-5 right-5 flex items-end justify-between md:bottom-10 md:left-12 md:right-12"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Creative Agency</span>
            <span className="font-light tabular-nums tracking-[-0.04em] text-white">
              <span className="text-5xl md:text-6xl">{String(count).padStart(2, "0")}</span>
              <span className="ml-1 text-lg text-white/40 md:text-xl">%</span>
            </span>
          </motion.div>
          {/* hairline progress */}
          <motion.div animate={{ opacity: burst ? 0 : 1 }} className="absolute inset-x-0 bottom-0 h-px bg-white/10">
            <div className="h-full bg-gradient-to-r from-transparent via-[#a5b4fc] to-white" style={{ width: `${count}%` }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

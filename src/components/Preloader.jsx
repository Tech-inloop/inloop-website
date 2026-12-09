"use client";

// Intro: huge words rise through a mask one after another (Brands → Stories → Growth), then INLOOP —
// and the wordmark shrinks and flies to where the page's own logo sits, so the hand-off is seamless.
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = [
  { t: "Brands", cls: "text-white" },
  { t: "Stories", cls: "text-transparent [-webkit-text-stroke:2px_#fff]" },
  { t: "Growth", cls: "lt-chrome" },
];
const HOLD = 520; // ms per word
const MASK = [0.76, 0, 0.24, 1];
const RATIO = 1656 / 324; // wordmark aspect

// where the page's wordmark lives (the coming-soon header) — falls back to the top-left corner
function target() {
  // the coming-soon page's wordmark, else the site header's (the first one that's actually on screen)
  const shown = (x) => x && x.getBoundingClientRect().width > 0;
  const cs = document.querySelector('.cs header img[src*="inloop-wordmark"]');
  const el = shown(cs) ? cs : [...document.querySelectorAll("img[data-brand-mark]")].find(shown);
  if (el) {
    const r = el.getBoundingClientRect();
    const head = el.closest("header");
    const dy = head ? new DOMMatrix(getComputedStyle(head).transform).m42 : 0; // undo its entrance offset
    return { left: r.left, top: r.top - dy, width: r.width };
  }
  const md = window.innerWidth >= 768;
  return { left: md ? 48 : 20, top: md ? 34 : 22, width: (md ? 24 : 20) * RATIO };
}

export default function Preloader() {
  const [step, setStep] = useState(0); // 0..2 words, 3 = wordmark
  const [fly, setFly] = useState(null); // {from, to} once the wordmark leaves
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ids = [];
    WORDS.forEach((_, i) => ids.push(setTimeout(() => setStep(i + 1), 250 + HOLD * (i + 1))));
    const atMark = 250 + HOLD * (WORDS.length + 1);
    ids.push(
      setTimeout(() => {
        const w = Math.min(window.innerWidth * 0.7, 820);
        setFly({ from: { left: (window.innerWidth - w) / 2, top: (window.innerHeight - w / RATIO) / 2, width: w }, to: target() });
      }, atMark + 450)
    );
    ids.push(setTimeout(() => setDone(true), atMark + 450 + 1000));
    return () => ids.forEach(clearTimeout);
  }, []);

  const word = WORDS[step];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[300] overflow-hidden bg-[#000000]"
        >
          {/* the big words — each in its own mask, so the outgoing and incoming word never overlap */}
          <AnimatePresence>
            {word && (
              <div key={word.t} className="absolute inset-0 flex items-center justify-center">
                <div className="overflow-hidden pb-[0.06em]">
                  <motion.div
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-105%" }}
                    transition={{ duration: 0.5, ease: MASK }}
                    className={`text-[clamp(64px,19vw,300px)] font-medium uppercase leading-[0.9] tracking-[-0.05em] ${word.cls}`}
                  >
                    {word.t}
                  </motion.div>
                </div>
              </div>
            )}
          </AnimatePresence>

          {/* INLOOP: rises in at the centre, then flies to the logo spot */}
          {step >= WORDS.length && (
            <div className={fly ? "" : "absolute inset-0 flex items-center justify-center"}>
              <div className={fly ? "" : "overflow-hidden"}>
                <motion.img
                  src="/images/inloop-wordmark.svg"
                  alt=""
                  initial={{ y: "110%" }}
                  animate={fly ? { left: fly.to.left, top: fly.to.top, width: fly.to.width, y: 0 } : { y: 0 }}
                  transition={fly ? { duration: 0.95, ease: [0.83, 0, 0.17, 1] } : { duration: 0.6, ease: MASK, delay: 0.3 }}
                  style={fly ? { position: "fixed", left: fly.from.left, top: fly.from.top, width: fly.from.width } : undefined}
                  className={fly ? "h-auto" : "w-[min(70vw,820px)]"}
                />
              </div>
            </div>
          )}

          <motion.div
            animate={{ opacity: fly ? 0 : 1 }}
            className="absolute bottom-8 left-5 right-5 flex justify-between text-[10px] uppercase tracking-[0.3em] text-white/40 md:bottom-10 md:left-12 md:right-12"
          >
            <span>Inloop Media</span>
            <span>Creative Agency</span>
          </motion.div>

          <style>{`
            .lt-chrome{background:linear-gradient(100deg,#6b7280 0%,#e5e7eb 25%,#a5b4fc 50%,#f9fafb 70%,#6b7280 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

// One film that opens up to the full screen as you scroll, then changes chapter: what we make, and what it did.
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Media from "@/components/work/Media";

const CHAPTERS = [
  { vid: "flyball/amazon-ug-300-pro", title: "Films.", sub: "Flyball · Product film for Amazon" },
  { vid: "feminista/video-3", title: "Reels.", sub: "Feminista · Instagram reel" },
  { stat: true, title: "5M+ app downloads.", sub: "Apploft · Instagram and Google App Campaigns" },
  { img: "/images/websites/parts/5feet11.webp", title: "Stores.", sub: "5feet11 · Online store" },
  { vid: "evara/video-29", from: 4, title: "Places.", sub: "Evara · Venue reel" },
  { stat: true, title: "4.3x ROAS in month one.", sub: "Snack Shack · Branding, influencers and Meta ads" },
];

export default function WorkFilm() {
  const box = useRef(null);
  const [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  const n = CHAPTERS.length;
  const grow = 1 / (n + 1); // the first screen of scrolling opens the film up
  const y = useTransform(scrollYProgress, [0, grow], [30, 0]);
  const x = useTransform(scrollYProgress, [0, grow], [32, 0]);
  const r = useTransform(scrollYProgress, [0, grow], [28, 0]);
  // Worked out here on purpose: left to the browser's own scroll timeline, these two fades run out of step with the film
  const words = useTransform(() => Math.min(1, Math.max(0, (scrollYProgress.get() / grow - 0.6) / 0.4)));
  const head = useTransform(() => Math.max(0, 1 - scrollYProgress.get() / (grow * 0.6)));
  const clipPath = useMotionTemplate`inset(${y}% ${x}% round ${r}px)`;
  useMotionValueEvent(scrollYProgress, "change", (p) => setAt(Math.max(0, Math.min(n - 1, Math.floor((p - grow) / ((1 - grow) / n))))));
  return (
    <section ref={box} className="relative bg-black" style={{ height: `${(n + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.h2 style={{ opacity: head }} className="absolute inset-x-0 top-[13vh] text-center text-[40px] font-medium leading-none tracking-[-0.045em] lg:text-[96px]">Things we&apos;ve made</motion.h2>
        <motion.div style={{ clipPath }} className="absolute inset-0">
          {CHAPTERS.map((c, i) => (
            <div key={c.title} aria-hidden={i !== at} className={`absolute inset-0 transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${i <= at ? "[clip-path:inset(0)]" : "[clip-path:inset(100%_0_0_0)]"} ${c.stat ? "bg-[var(--brand)] text-[#0a0a0a]" : "bg-[#131315] text-white"}`}>
              {!c.stat && <Media vid={c.vid} from={c.from} img={c.img} w={1280} className="absolute inset-0 h-full w-full object-cover" />}
              {!c.stat && <span className="absolute inset-0 bg-[linear-gradient(transparent_45%,rgba(0,0,0,0.8))]" />}
              <motion.div style={{ opacity: words }} className="absolute inset-x-0 bottom-0 p-6 pb-12 lg:p-14">
                <p className="max-w-[12ch] text-[64px] font-medium leading-[0.92] tracking-[-0.055em] lg:text-[clamp(110px,14vw,230px)]">{c.title}</p>
                <p className="mt-5 text-[16px] opacity-80 lg:mt-8 lg:text-[20px]">{c.sub}</p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

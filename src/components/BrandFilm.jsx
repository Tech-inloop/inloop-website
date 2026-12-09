"use client";

// A looping motion-graphic "film" made in code (no video file): kinetic type over a light ground —
// Hi → brands → content (real reels playing) → performance → websites (several sites scrolling) →
// software (the Inloop CRM) — then the screen drops to black, the ∞ blooms in halftone, end card.
// Sizes are in container units (cqmin), so it scales to any box: a portrait card or half the screen.
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const RISE = [0.76, 0, 0.24, 1];
const SOFT = [0.16, 1, 0.3, 1];

// [scene, duration ms, dark?]
const SCENES = [
  ["hi", 1500, false],
  ["brands", 2400, false],
  ["content", 3800, false],
  ["performance", 2800, false],
  ["websites", 4200, false],
  ["software", 3000, false],
  ["loop", 3000, true],
  ["end", 2600, true],
];

const REELS = ["/videos/ai-saas.mp4", "/videos/ai-beauty.mp4", "/videos/ams-team-film-mobile.mp4", "/videos/ai-realestate.mp4", "/videos/ai-fashion.mp4"];
const SITES = [
  { name: "Summit Calling", full: "/images/websites/full/summitcalling.webp" },
  { name: "Shankara Build Pro", full: "/images/websites/full/shankara.webp" },
  { name: "Transform", full: "/images/websites/full/transform.webp" },
  { name: "Monèshrey", full: "/images/websites/full/monshrey.webp" },
  { name: "Atmosfere", full: "/images/websites/full/atmosfere-spaces.webp" },
];
const PLATFORMS = ["Meta", "Google", "YouTube", "LinkedIn", "Instagram", "Jio Ads"];

/** A line of type that rises out of a mask. */
function Line({ children, delay = 0, className = "" }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        exit={{ y: "-105%", transition: { duration: 0.25, ease: RISE } }}
        transition={{ duration: 0.5, ease: RISE, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** "We build" (small) + the big word, top-left — the big word rises letter by letter. */
function Caption({ small, big }) {
  return (
    <div className="absolute left-[6cqmin] top-[6cqmin] z-10 leading-none">
      <Line className="text-[3.6cqmin] font-normal tracking-[-0.02em] opacity-70">{small}</Line>
      <span className="flex overflow-hidden pb-[0.1em] text-[11.5cqmin] font-medium tracking-[-0.06em]">
        {big.split("").map((ch, k) => (
          <motion.span
            key={k}
            initial={{ y: "110%", rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.55, ease: RISE, delay: 0.05 + k * 0.025 }}
            className="inline-block origin-bottom-left"
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </div>
  );
}

/** A pointer that glides in and clicks (used on the UI scenes). */
function Cursor({ from = ["22cqmin", "16cqmin"], delay = 0.2, className = "" }) {
  return (
    <motion.span
      initial={{ x: from[0], y: from[1], opacity: 0 }}
      animate={{ x: 0, y: 0, opacity: 1, scale: [1, 1, 0.8, 1] }}
      transition={{ duration: 0.55, ease: SOFT, delay, scale: { duration: 0.9, times: [0, 0.6, 0.75, 1], delay } }}
      className={`pointer-events-none absolute z-30 block h-[4.4cqmin] w-[4.4cqmin] ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_0.4cqmin_0.8cqmin_rgba(0,0,0,0.35)]">
        <path d="M5 3l14 8-6 1.5L10 19z" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </motion.span>
  );
}

const out = { opacity: 0, transition: { duration: 0.2 } };

function Hi() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex items-end">
        <Line className="text-[26cqmin] font-medium leading-[0.85] tracking-[-0.07em]">Hi</Line>
        <motion.span
          initial={{ scale: 0, y: "-60%" }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 520, damping: 14, delay: 0.35 }}
          className="mb-[2.8cqmin] ml-[1cqmin] block h-[4.6cqmin] w-[4.6cqmin] rounded-full bg-[var(--brand)]"
        />
      </div>
    </div>
  );
}

function Brands() {
  return (
    <>
      <Caption small="We build" big="brands" />
      <div className="absolute inset-0 flex items-center justify-center pt-[12cqmin]">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -14 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 1.2, ...out }}
          transition={{ duration: 0.7, ease: SOFT, delay: 0.15 }}
          className="relative w-[58cqmin]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-logo.webp" alt="" className="w-full brightness-0" />
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 15, delay: 0.6 }}
            className="absolute right-[3%] top-[6%] block h-[5cqmin] w-[5cqmin] rounded-full bg-[var(--brand)]"
          />
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        exit={out}
        transition={{ delay: 0.7 }}
        className="absolute bottom-[6cqmin] left-[6cqmin] text-[2.6cqmin] uppercase tracking-[0.2em]"
      >
        Identity · Strategy · Voice
      </motion.p>
      {/* the kit: palette + type */}
      <div className="absolute bottom-[5.4cqmin] right-[6cqmin] flex items-center gap-[1.4cqmin]">
        {["#000000", "var(--brand)", "#c7d2fe", "#ffffff"].map((c, k) => (
          <motion.span
            key={c}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 480, damping: 16, delay: 0.75 + k * 0.07 }}
            className="block h-[4.4cqmin] w-[4.4cqmin] rounded-full border-[0.25cqmin] border-black/10"
            style={{ background: c }}
          />
        ))}
        <motion.span
          initial={{ opacity: 0, x: "2cqmin" }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: SOFT, delay: 1.05 }}
          className="ml-[1cqmin] text-[6cqmin] font-medium leading-none tracking-[-0.04em]"
        >
          Aa
        </motion.span>
      </div>
    </>
  );
}

/** Real reels playing inside phone frames. */
function Content() {
  return (
    <>
      <Caption small="We make" big="content" />
      <div className="absolute inset-x-0 bottom-[6cqmin] flex items-end justify-center gap-[2cqmin]">
        {REELS.map((src, i) => {
          const mid = (REELS.length - 1) / 2;
          return (
            <motion.div
              key={src}
              initial={{ y: "130%", rotate: (i - mid) * 7 }}
              animate={{ y: `${-Math.abs(mid - Math.abs(i - mid)) * 6}%`, rotate: (i - mid) * 3 }}
              exit={{ y: "130%", transition: { duration: 0.3, ease: RISE, delay: i * 0.03 } }}
              transition={{ duration: 0.65, ease: SOFT, delay: 0.15 + i * 0.07 }}
              className="relative aspect-[9/16] w-[16.5cqmin] shrink-0 overflow-hidden rounded-[2.2cqmin] border-[0.5cqmin] border-black bg-black shadow-[0_2cqmin_5cqmin_rgba(0,0,0,0.25)]"
            >
              <video src={src} autoPlay muted loop playsInline preload="auto" className="h-full w-full object-cover" />
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 3, ease: "linear", delay: 0.6 }}
                className="absolute left-[6%] right-[6%] top-[4%] block h-[0.45cqmin] origin-left rounded-full bg-white/90"
              />
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

function Performance() {
  const bars = [28, 36, 33, 48, 55, 52, 70, 82, 96];
  return (
    <>
      <Caption small="We run" big="performance" />
      {/* the platforms we run on */}
      <div className="absolute left-[6cqmin] right-[6cqmin] top-[29cqmin] flex flex-wrap gap-[1.4cqmin]">
        {PLATFORMS.map((p, i) => (
          <motion.span
            key={p}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={out}
            transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.3 + i * 0.06 }}
            className="rounded-full border-[0.25cqmin] border-black/15 bg-white px-[2.2cqmin] py-[1cqmin] text-[2.4cqmin]"
          >
            {p}
          </motion.span>
        ))}
      </div>
      <motion.div
        initial={{ y: "30%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "20%", ...out }}
        transition={{ duration: 0.6, ease: SOFT, delay: 0.2 }}
        className="absolute bottom-[6cqmin] left-[6cqmin] right-[6cqmin] rounded-[3cqmin] bg-[#111] p-[3.6cqmin] text-white shadow-[0_3cqmin_6cqmin_rgba(0,0,0,0.3)]"
      >
        <div className="flex items-center justify-between text-[2.6cqmin]">
          <span className="opacity-60">Campaign</span>
          <span className="flex items-center gap-[1.5cqmin]">
            <span className="opacity-60">Live</span>
            <span className="relative block h-[3.6cqmin] w-[6.4cqmin] rounded-full bg-white/15">
              <Cursor delay={0.15} className="left-[40%] top-[45%]" />
              <motion.span
                initial={{ x: 0, backgroundColor: "#666" }}
                animate={{ x: "2.8cqmin", backgroundColor: "var(--brand)" }}
                transition={{ type: "spring", stiffness: 500, damping: 26, delay: 0.55 }}
                className="absolute left-[0.4cqmin] top-[0.4cqmin] block h-[2.8cqmin] w-[2.8cqmin] rounded-full"
              />
            </span>
          </span>
        </div>
        <div className="mt-[3cqmin] flex h-[18cqmin] items-end gap-[1.4cqmin]">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: "4%" }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.7, ease: SOFT, delay: 0.6 + i * 0.05 }}
              className={`block flex-1 rounded-t-[0.8cqmin] ${i === bars.length - 1 ? "bg-[var(--brand)]" : "bg-white/25"}`}
            />
          ))}
        </div>
        <div className="mt-[1.6cqmin] flex justify-between text-[2.2cqmin] opacity-50">
          <span>Reach</span>
          <span>Leads</span>
          <span>Sales</span>
        </div>
      </motion.div>
    </>
  );
}

/** A browser window whose page scrolls on its own. */
function Browser({ site, delay, className = "", style }) {
  return (
    <motion.div
      initial={{ y: "60%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "40%", ...out }}
      transition={{ duration: 0.6, ease: SOFT, delay }}
      style={style}
      className={`absolute overflow-hidden rounded-[1.8cqmin] border-[0.35cqmin] border-black bg-white shadow-[0_2.5cqmin_5cqmin_rgba(0,0,0,0.28)] ${className}`}
    >
      <div className="flex h-[3.6cqmin] items-center gap-[0.8cqmin] border-b-[0.25cqmin] border-black/10 bg-white px-[1.6cqmin]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="block h-[1.1cqmin] w-[1.1cqmin] rounded-full bg-black/20" />
        ))}
        <span className="ml-[1cqmin] truncate text-[1.8cqmin] opacity-50">{site.name}</span>
      </div>
      { }
      <motion.img
        src={site.full}
        alt=""
        initial={{ y: "0%" }}
        animate={{ y: "-62%" }}
        transition={{ duration: 3.6, ease: [0.45, 0, 0.55, 1], delay: delay + 0.3 }}
        className="block w-full"
      />
    </motion.div>
  );
}

function Websites() {
  // a fan of windows: two at the back, three at the front
  const spots = [
    { left: "2%", top: "30%", w: "40%", rot: -6, z: 1 },
    { left: "58%", top: "30%", w: "40%", rot: 6, z: 1 },
    { left: "12%", top: "40%", w: "38%", rot: -2, z: 2 },
    { left: "50%", top: "40%", w: "38%", rot: 2, z: 2 },
    { left: "27%", top: "48%", w: "46%", rot: 0, z: 3 },
  ];
  return (
    <>
      <Caption small="We build" big="websites" />
      {SITES.map((site, i) => (
        <Browser
          key={site.name}
          site={site}
          delay={0.15 + i * 0.09}
          className="aspect-[4/3]"
          style={{ left: spots[i].left, top: spots[i].top, width: spots[i].w, rotate: `${spots[i].rot}deg`, zIndex: spots[i].z }}
        />
      ))}
    </>
  );
}

/** The Inloop CRM: a main screen with two panels floating off it. */
function Software() {
  return (
    <>
      <Caption small="We build" big="software" />
      <motion.div
        initial={{ y: "40%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "30%", ...out }}
        transition={{ duration: 0.6, ease: SOFT, delay: 0.15 }}
        className="absolute left-[10%] right-[10%] top-[34%] overflow-hidden rounded-[1.8cqmin] border-[0.35cqmin] border-black bg-black shadow-[0_3cqmin_6cqmin_rgba(0,0,0,0.3)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/websites/crm-task.webp" alt="" className="block w-full" />
      </motion.div>
      {[
        { src: "/images/websites/crm-calendar.webp", cls: "left-[3%] bottom-[6%] w-[38%] -rotate-3", d: 0.45 },
        { src: "/images/websites/crm-plans.webp", cls: "right-[3%] bottom-[10%] w-[38%] rotate-3", d: 0.6 },
      ].map((c) => (
        <motion.div
          key={c.src}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={out}
          transition={{ type: "spring", stiffness: 320, damping: 22, delay: c.d }}
          className={`absolute overflow-hidden rounded-[1.6cqmin] border-[0.35cqmin] border-black shadow-[0_3cqmin_6cqmin_rgba(0,0,0,0.35)] ${c.cls}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt="" className="block w-full" />
        </motion.div>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        exit={out}
        transition={{ delay: 0.5 }}
        className="absolute right-[6cqmin] top-[10cqmin] text-[2.6cqmin] uppercase tracking-[0.2em]"
      >
        Inloop CRM
      </motion.p>
    </>
  );
}

/** The ∞ redrawn as a halftone dot screen that blooms in from the centre. */
function Halftone() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = "/images/hero-logo.webp";
    let raf = 0;
    img.onload = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width: W, height: H } = canvas.getBoundingClientRect();
      if (!W || !H) return;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement("canvas");
      off.width = Math.round(W);
      off.height = Math.round(H);
      const o = off.getContext("2d", { willReadFrequently: true });
      o.drawImage(img, 0, 0, off.width, off.height);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const cell = Math.max(4, Math.round(W / 64));
      const dots = [];
      for (let y = cell / 2; y < H; y += cell)
        for (let x = cell / 2; x < W; x += cell) {
          const i = (Math.floor(y) * off.width + Math.floor(x)) * 4;
          const a = data[i + 3] / 255;
          if (a < 0.1) continue;
          const lum = (data[i] + data[i + 1] + data[i + 2]) / 765;
          dots.push({ x, y, r: (cell / 2) * (0.25 + 0.75 * lum) * a, d: Math.hypot(x - W / 2, y - H / 2) / (W / 2) });
        }
      const t0 = performance.now();
      const draw = (now) => {
        const t = (now - t0) / 1000;
        ctx.clearRect(0, 0, W, H);
        for (const p of dots) {
          const k = Math.min(1, Math.max(0, (t - p.d * 0.4) / 0.35));
          if (!k) continue;
          const e = 1 - (1 - k) ** 3;
          ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * e})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * e * (1 + 0.08 * Math.sin(t * 2 + p.x * 0.05)), 0, Math.PI * 2);
          ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    };
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="block h-full w-full" />;
}

function Loop() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={out}
        className="absolute left-1/2 top-[42%] aspect-[720/395] w-[80cqmin] -translate-x-1/2 -translate-y-1/2"
      >
        <Halftone />
      </motion.div>
      <div className="absolute bottom-[7cqmin] left-[6cqmin] leading-none">
        <Line delay={0.6} className="text-[7.5cqmin] font-medium tracking-[-0.05em]">
          One loop.
        </Line>
        <Line delay={0.7} className="text-[7.5cqmin] font-medium tracking-[-0.05em] text-white/45">
          Every channel.
        </Line>
      </div>
    </>
  );
}

function End() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="overflow-hidden">
        { }
        <motion.img
          src="/images/inloop-wordmark.svg"
          alt=""
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={out}
          transition={{ duration: 0.6, ease: RISE, delay: 0.05 }}
          className="w-[54cqmin]"
        />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 0.6, y: 0 }}
        exit={out}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-[3.5cqmin] text-[2.6cqmin] uppercase tracking-[0.3em]"
      >
        Creative agency · Noida
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={out}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="absolute bottom-[6cqmin] text-[2.8cqmin] text-[var(--brand)]"
      >
        inloopmedia.com
      </motion.p>
    </div>
  );
}

const VIEWS = { hi: Hi, brands: Brands, content: Content, performance: Performance, websites: Websites, software: Software, loop: Loop, end: End };

// film grain (an SVG noise tile)
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

export default function BrandFilm({ className = "" }) {
  const [i, setI] = useState(0);
  const [wipe, setWipe] = useState(0); // bumps for every cut; keys the wipe panel
  const [visible, setVisible] = useState(true);
  const [warm, setWarm] = useState(false); // start fetching the reels once the film is running
  const box = useRef(null);

  // pause while off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // each cut: a panel wipes across, and the next scene swaps in while it covers the frame
  useEffect(() => {
    if (!visible) return;
    let swap;
    const t = setTimeout(() => {
      setWipe((w) => w + 1);
      swap = setTimeout(() => setI((n) => (n + 1) % SCENES.length), 260);
    }, SCENES[i][1]);
    return () => {
      clearTimeout(t);
      clearTimeout(swap);
    };
  }, [i, visible]);

  useEffect(() => {
    if (i >= 1) setWarm(true); // eslint-disable-line react-hooks/set-state-in-effect -- one-way latch
  }, [i]);

  const [name, , dark] = SCENES[i];
  const View = VIEWS[name];
  const next = SCENES[(i + 1) % SCENES.length];

  return (
    <div
      ref={box}
      role="img"
      aria-label="Inloop Media — we build brands, make content, run performance, build websites and software"
      style={{ containerType: "size" }}
      className={`relative overflow-hidden text-left select-none ring-1 ring-white/10 shadow-[0_40px_120px_-30px_rgba(129,140,248,0.35)] ${dark ? "bg-[#000000] text-white" : "bg-[#efefec] text-black"} ${className}`}
    >
      {/* the scene (swapped instantly — the wipe hides the cut) */}
      <div key={`${name}-${i}`} className="absolute inset-0">
        <View />
      </div>

      {/* the wipe: brand colour going into the dark scenes, ink otherwise */}
      {wipe > 0 && (
        <motion.span
          key={wipe}
          aria-hidden="true"
          initial={{ x: "-101%" }}
          animate={{ x: ["-101%", "0%", "0%", "101%"] }}
          transition={{ duration: 0.62, times: [0, 0.42, 0.52, 1], ease: [0.76, 0, 0.24, 1] }}
          className={`pointer-events-none absolute inset-0 z-40 block ${next[2] !== dark || dark ? "bg-[var(--brand)]" : "bg-[#0b0b0b]"}`}
        />
      )}

      {/* grain + a soft vignette for a filmic finish */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 opacity-[0.07] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 shadow-[inset_0_0_12cqmin_rgba(0,0,0,0.12)]" />

      {/* progress ticks */}
      <div className="absolute right-[3.5cqmin] top-[3.5cqmin] z-50 flex gap-[0.8cqmin]">
        {SCENES.map((_, n) => (
          <span key={n} className={`block h-[0.6cqmin] w-[2.4cqmin] rounded-full transition-colors duration-300 ${n === i ? "bg-[var(--brand)]" : dark ? "bg-white/20" : "bg-black/15"}`} />
        ))}
      </div>

      {/* fetch the reels ahead of their scene so they don't pop in blank */}
      {warm && (
        <div aria-hidden="true" className="hidden">
          {REELS.map((src) => (
            <video key={src} src={src} preload="auto" muted />
          ))}
        </div>
      )}
    </div>
  );
}

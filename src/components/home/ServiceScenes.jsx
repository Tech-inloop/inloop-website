"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { posterOf } from "@/lib/media";

// One small moving picture per service (home page strips): each one shows the work being done.
// They are drawn in container units (cqh / cqw), so a scene fits whatever box it sits in. `play` starts and rests them.
const EASE = [0.76, 0, 0.24, 1];
const IMG = "/images/services/";
const INK = "#0e0e10";

const Img = ({ src, className = "" }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={/^(\/|http)/.test(src) ? src : `${IMG}${src}.webp`} alt="" loading="lazy" draggable={false} className={`h-full w-full object-cover ${className}`} />
);

function Clip({ src, play, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (play) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [play]);
  return <video ref={ref} src={src} poster={posterOf(src)} muted loop playsInline preload="none" className={`h-full w-full object-cover ${className}`} />;
}

/** Counts 0, 1, 2… up to n-1 and round again while the scene plays. */
function useBeat(play, n, ms) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(id);
  }, [play, n, ms]);
  return i;
}

// Branding: our mark, drawn over its construction lines
const LOOP = "M200 100C160 40 120 22 84 22a78 78 0 0 0 0 156c36 0 76-18 116-78s80-78 116-78a78 78 0 0 1 0 156c-36 0-76-18-116-78Z";
function Branding({ play }) {
  const line = { fill: "none", stroke: INK, strokeWidth: 0.7, opacity: 0.45 };
  const draw = (delay, d = 1.1) => ({ initial: false, animate: { pathLength: play ? 1 : 0 }, transition: { duration: play ? d : 0, delay: play ? delay : 0, ease: EASE } });
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[6cqh]">
      <svg viewBox="-20 -14 440 228" className="h-full w-full overflow-visible">
        {[["M-20 22H420", 0], ["M-20 178H420", 0.08], ["M-20 100H420", 0.16], ["M84 -14V214", 0.24], ["M316 -14V214", 0.32], ["M200 -14V214", 0.4]].map(([d, t]) => (
          <motion.path key={d} d={d} {...line} {...draw(t)} />
        ))}
        {[84, 316].map((cx) => [78, 40].map((r) => <motion.circle key={`${cx}${r}`} cx={cx} cy={100} r={r} {...line} {...draw(0.5)} />))}
        <motion.path d={LOOP} fill="none" stroke={INK} strokeWidth="38" strokeLinejoin="round" {...draw(0.9, 1.7)} />
        {[[84, 22], [84, 178], [316, 22], [316, 178], [200, 100]].map(([x, y], i) => (
          <motion.rect key={i} x={x - 3.5} y={y - 3.5} width="7" height="7" fill="#ece7df" stroke="#2a25c9" strokeWidth="1.6" initial={false} animate={{ opacity: play ? 1 : 0 }} transition={{ delay: play ? 0.6 + i * 0.08 : 0 }} />
        ))}
      </svg>
    </div>
  );
}

// Social: a feed being scrolled, post by post
function Social({ play }) {
  const posts = ["https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_800/inloop/rayve/post-1.jpg", "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_800/inloop/rayve/post-2.jpg", "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_800/inloop/rayve/post-3.jpg", "https://res.cloudinary.com/ttndngfd/video/upload/so_2,f_auto,q_auto,w_800/inloop/rayve/film-1.jpg"]; // House of Rayve
  const i = useBeat(play, posts.length, 1500);
  return (
    <div className="absolute inset-0 flex justify-center gap-[5cqw] pt-[8cqh]">
      <div className="relative h-[120cqh] w-[58cqh] overflow-hidden rounded-[7cqh] border-[1.4cqh] border-[#0e0e10] bg-white">
        <motion.div initial={false} animate={{ y: `${-i * 70}cqh` }} transition={{ duration: 0.7, ease: EASE }}>
          {[...posts, posts[0]].map((p, k) => (
            <div key={k} className="relative h-[70cqh]">
              <div className="flex h-[10cqh] items-center gap-[2cqh] px-[3cqh]">
                <span className="h-[5.5cqh] w-[5.5cqh] rounded-full bg-[#d8412f]" />
                <span className="h-[1.8cqh] w-[17cqh] rounded-full bg-black/80" />
              </div>
              <div className="h-[54cqh]"><Img src={p} /></div>
            </div>
          ))}
        </motion.div>
      </div>
      <motion.svg key={i} initial={{ scale: 0, rotate: -18 }} animate={play ? { scale: [0, 1.15, 1], rotate: -10 } : { scale: 0 }} transition={{ duration: 0.5, delay: 0.75 }} viewBox="0 0 24 24" fill="#d8412f" className="absolute right-[12cqw] top-[34cqh] h-[34cqh] w-[34cqh]">
        <path d="M12 21s-8-5.2-10-10.2C.6 7 2.800 3.500 6.500 3.500c2.300 0 4.200 1.200 5.500 3.200 1.300-2 3.200-3.200 5.500-3.200 3.700 0 5.900 3.500 4.500 7.300C20 15.800 12 21 12 21Z" />
      </motion.svg>
    </div>
  );
}

// Content: the clip in the edit, with its captions and timeline
function Content({ play }) {
  const words = ["Real", "hands.", "Real", "use."];
  const i = useBeat(play, 4, 520);
  return (
    <div className="absolute inset-0 flex flex-col gap-[3cqh] px-[5cqw] pt-[7cqh]">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <Clip src="https://res.cloudinary.com/ttndngfd/video/upload/q_auto/inloop/moneshrey/ugc-video-1.mp4" play={play} />
        {["left-[2cqh] top-[2cqh] border-l-2 border-t-2", "right-[2cqh] top-[2cqh] border-r-2 border-t-2", "bottom-[2cqh] left-[2cqh] border-b-2 border-l-2", "bottom-[2cqh] right-[2cqh] border-b-2 border-r-2"].map((c) => <i key={c} className={`absolute h-[7cqh] w-[7cqh] border-white ${c}`} />)}
        <span className="absolute left-[6cqh] top-[6cqh] flex items-center gap-[1.6cqh] text-[4cqh] leading-none text-white"><motion.i initial={false} animate={play ? { opacity: [1, 0.15, 1] } : { opacity: 1 }} transition={{ duration: 1, repeat: play ? Infinity : 0 }} className="h-[3cqh] w-[3cqh] rounded-full bg-[#ff3b30]" />REC</span>
        <p className="absolute inset-x-0 bottom-[7cqh] whitespace-nowrap text-center text-[min(11cqh,7.5cqw)] font-semibold leading-none tracking-[-0.04em]">
          {words.map((w, k) => <span key={k} className={`mx-[1cqh] inline-block px-[1.5cqh] py-[0.5cqh] ${k === i ? "bg-[#f4b9c7] text-[#0e0e10]" : "text-white"}`}>{w}</span>)}
        </p>
      </div>
      <div className="relative flex h-[15cqh] gap-[0.6cqh]">
        {[2, 1.2, 2.6, 1, 1.8].map((g, k) => <span key={k} style={{ flexGrow: g, background: ["#818cf8", "#f4b9c7", "#d8412f", "#ece7df", "#818cf8"][k] }} className="basis-0" />)}
        <motion.i initial={false} animate={{ left: play ? ["0%", "100%"] : "0%" }} transition={play ? { duration: 4.2, ease: "linear", repeat: Infinity } : { duration: 0 }} className="absolute -inset-y-[1.6cqh] w-[0.7cqh] bg-white" />
      </div>
    </div>
  );
}

// Influencer: going through creators until one fits
function Influencer({ play }) {
  const cards = ["model", "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_1080/inloop/transform/image-2.jpg", "https://res.cloudinary.com/ttndngfd/video/upload/so_1,f_auto,q_auto,w_640/inloop/moneshrey/ugc-video-1.jpg"];
  const i = useBeat(play, 3, 1700);
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {cards.map((c, k) => {
        const at = (k - i + 3) % 3;
        return (
          <motion.div key={c} initial={false} animate={{ x: ["0cqh", "34cqh", "-34cqh"][at], rotate: [-3, 9, -13][at], scale: [1, 0.82, 0.82][at] }} transition={{ duration: 0.8, ease: EASE }} style={{ zIndex: at ? 1 : 2 }} className="absolute h-[78cqh] w-[58cqh] bg-white p-[2cqh] pb-[12cqh] shadow-[0_2cqh_6cqh_rgba(0,0,0,0.35)]">
            <Img src={c} />
            <motion.span initial={false} animate={{ scale: at ? 0 : 1 }} transition={{ duration: 0.35, delay: at ? 0 : 0.65 }} className="absolute -right-[7cqh] bottom-[7cqh] rotate-[8deg] bg-[#0e0e10] px-[4cqh] py-[2.4cqh] text-[6.5cqh] font-medium leading-none tracking-[-0.03em] text-white">That&apos;s the one</motion.span>
          </motion.div>
        );
      })}
    </div>
  );
}

// Creative studio: pencil storyboard turns into the finished frames
const SKETCH = [
  "M30 78c4-22 14-30 30-30s26 8 30 30M60 46a14 14 0 1 0 0-28 14 14 0 0 0 0 28M96 70l16-34 10 5-14 34",
  "M44 82V34l22-4v50zM50 30V16l10-2v14M78 80c10-30 34-30 42-8M84 52c10-16 26-14 30 2",
  "M18 60c18-30 50-30 66-6M30 64c14 20 44 18 56-6M96 80V30l18-4v52zM100 26V12h10v12",
];
function Studio({ play }) {
  const i = useBeat(play, 5, 900);
  const shots = ["https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_640/inloop/moneshrey/b-c2-a7.jpg", "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_640/inloop/moneshrey/b-c1-a13.jpg", "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_640/inloop/moneshrey/c-c1-a6.jpg"];
  return (
    <div className="absolute inset-0 grid grid-cols-3 items-center gap-[2.4cqw] px-[5cqw] pt-[4cqh] text-[#0e0e10]">
      {shots.map((s, k) => (
        <div key={s} className={["-rotate-2", "translate-y-[5cqh] rotate-1", "-rotate-1"][k]}>
          <div className="relative aspect-[4/5] overflow-hidden border-2 border-[#0e0e10] bg-white">
            <svg viewBox="0 0 140 96" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet"><path d={SKETCH[k]} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <motion.div initial={false} animate={{ clipPath: i > k && play ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }} transition={{ duration: 0.8, ease: EASE }} className="absolute inset-0"><Img src={s} /></motion.div>
          </div>
          <p className="mt-[2.5cqh] text-[6cqh] font-medium leading-none tracking-[-0.03em]">{["The hook", "The proof", "The ask"][k]}</p>
        </div>
      ))}
    </div>
  );
}

// Websites: one of ours, scrolling
function Website({ play }) {
  return (
    <div className="absolute inset-0 px-[6cqw] pt-[9cqh]">
      <div className="relative h-full overflow-hidden rounded-t-[2.4cqh] bg-white">
        <div className="relative z-10 flex h-[8cqh] items-center gap-[1.6cqh] bg-[#0e0e10] px-[3cqh]">{["#d8412f", "#f4b9c7", "#818cf8"].map((c) => <i key={c} style={{ background: c }} className="h-[2.4cqh] w-[2.4cqh] rounded-full" />)}</div>
        <motion.div initial={false} animate={{ y: play ? ["0%", "0%", "-17%", "-17%", "-33%", "-33%", "-50%", "0%"] : "0%" }} transition={play ? { duration: 11, times: [0, 0.08, 0.2, 0.34, 0.46, 0.6, 0.74, 1], ease: "easeInOut", repeat: Infinity } : { duration: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/websites/full/atmosfere-spaces.webp" alt="" loading="lazy" className="w-full" />
        </motion.div>
      </div>
    </div>
  );
}

// Performance: four ads go out, three stop, the winner takes the budget
function Performance({ play }) {
  const i = useBeat(play, 4, 1300);
  const won = play && i >= 2;
  return (
    <div className="absolute inset-0 px-[5cqw] pt-[8cqh] text-[#0e0e10]">
      <div className="relative h-[74cqh]">
        {["gloss", "can", "drip", "pack"].map((s, k) => {
          const win = k === 2;
          const out = play && i >= 1 && !win;
          return (
            <motion.div key={s} initial={false} animate={{ left: won && win ? "0%" : `${k * 25.4}%`, width: won && win ? "100%" : "23.8%", opacity: won && !win ? 0 : 1 }} transition={{ duration: 0.8, ease: EASE }} style={{ zIndex: win ? 2 : 1 }} className="absolute inset-y-0 overflow-hidden bg-white">
              <Img src={s} className={`transition-[filter] duration-500 ${out ? "opacity-40 grayscale" : ""}`} />
              {out && <svg viewBox="0 0 10 10" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M0 0 10 10M10 0 0 10" stroke={INK} strokeWidth="0.25" /></svg>}
            </motion.div>
          );
        })}
      </div>
      <p className="mt-[4cqh] text-[9cqh] font-medium leading-none tracking-[-0.04em]">{["Test four.", "Cut three.", "Scale one.", "Scale one."][play ? i : 0]}</p>
    </div>
  );
}

// SEO: your page climbs the results
function Seo({ play }) {
  const i = useBeat(play, 6, 800);
  const place = play ? Math.max(0, 3 - i) : 3;
  const q = "lipstick that lasts all day";
  return (
    <div className="absolute inset-0 px-[6cqw] pt-[8cqh] text-[#0e0e10]">
      <div className="flex h-[17cqh] items-center gap-[3cqh] rounded-full border-2 border-[#0e0e10] bg-white px-[5cqh] text-[6.6cqh] leading-none tracking-[-0.02em]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className="h-[7cqh] w-[7cqh] shrink-0"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <span className="truncate">{q}</span>
      </div>
      <div className="relative mt-[4cqh] h-[68cqh]">
        {[0, 1, 2].map((k) => (
          <motion.div key={k} initial={false} animate={{ y: `${(k >= place ? k + 1 : k) * 17}cqh` }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-x-0 flex h-[15cqh] flex-col justify-center gap-[2cqh] px-[5cqh]">
            <i style={{ width: `${[52, 64, 44][k]}%` }} className="h-[2.6cqh] bg-black/25" />
            <i style={{ width: `${[80, 70, 76][k]}%` }} className="h-[1.6cqh] bg-black/12" />
          </motion.div>
        ))}
        <motion.div initial={false} animate={{ y: `${place * 17}cqh` }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-x-0 z-10 flex h-[15cqh] items-center justify-between bg-[#2a25c9] px-[5cqh] text-[7.6cqh] font-medium leading-none tracking-[-0.03em] text-white">
          Your brand<span>{place + 1}</span>
        </motion.div>
      </div>
    </div>
  );
}

// Events: the crowd, and your pass swinging in front
function Events({ play }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-[5cqw] bottom-0 top-[8cqh] overflow-hidden"><Clip src="https://res.cloudinary.com/ttndngfd/video/upload/q_auto/inloop/evara/video-29.mp4" play={play} /></div>
      <motion.div initial={false} animate={{ rotate: play ? [9, -9, 9] : 0 }} transition={play ? { duration: 3.4, ease: "easeInOut", repeat: Infinity } : { duration: 0.4 }} style={{ transformOrigin: "50% -20cqh" }} className="absolute right-[13cqw] top-0 flex w-[40cqh] flex-col items-center">
        <span className="h-[22cqh] w-[5cqh] bg-[#d8412f]" />
        <span className="flex h-[56cqh] w-full flex-col justify-between bg-[#ece7df] p-[4cqh] text-[#0e0e10]">
          <span className="mx-auto h-[2.4cqh] w-[11cqh] rounded-full bg-[#0e0e10]" />
          <span className="text-[12.5cqh] font-medium leading-[0.86] tracking-[-0.06em]">Front<br />row</span>
          <span className="flex items-end justify-between text-[4cqh] leading-none"><span>Brand<br />launch</span><span className="flex h-[8cqh] gap-[0.5cqh]">{[1, 2, 1, 3, 1, 2].map((w, k) => <i key={k} style={{ width: `${w * 0.6}cqh` }} className="bg-[#0e0e10]" />)}</span></span>
        </span>
      </motion.div>
    </div>
  );
}

// ATL and BTL: a hoarding whose slats turn from one poster to the next
const SLATS = 9;
function Hoarding({ play }) {
  const i = useBeat(play, 2, 2600);
  const face = (src) => ({ backgroundImage: `url(${IMG}${src}.webp)`, backgroundSize: `${SLATS * 100}% auto` });
  return (
    <div className="absolute inset-0 flex flex-col items-center pt-[10cqh]">
      <div className="flex h-[62cqh] w-[84cqw] border-[1.4cqh] border-[#0e0e10] bg-[#0e0e10] [perspective:900px]">
        {Array.from({ length: SLATS }, (_, k) => (
          <motion.span key={k} initial={false} animate={{ rotateY: i ? 180 : 0 }} transition={{ duration: 0.9, delay: k * 0.06, ease: EASE }} className="relative h-full flex-1 [transform-style:preserve-3d]">
            {["pack", "drip"].map((s, f) => (
              <i key={s} style={{ ...face(s), backgroundPosition: `${(k / (SLATS - 1)) * 100}% 45%`, transform: f ? "rotateY(180deg)" : undefined }} className="absolute inset-0 bg-no-repeat [backface-visibility:hidden]" />
            ))}
          </motion.span>
        ))}
      </div>
      <div className="flex w-[46cqw] flex-1 justify-between">{[0, 1].map((k) => <i key={k} className="h-full w-[3cqh] bg-[#0e0e10]" />)}</div>
    </div>
  );
}

// Campaigns: one picture, every format
function Campaign({ play }) {
  const boxes = ["col-span-3 row-span-4", "col-span-5 row-span-2", "col-span-2 row-span-2", "col-span-3 row-span-2"];
  return (
    <div className="absolute inset-0 grid grid-cols-8 grid-rows-4 gap-[1.8cqh] px-[5cqw] pt-[8cqh] pb-[3cqh]">
      {boxes.map((b, k) => (
        <motion.div key={k} initial={false} animate={{ clipPath: play ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)" }} transition={{ duration: play ? 0.9 : 0, delay: play ? 0.25 + k * 0.22 : 0, ease: EASE }} className={`relative overflow-hidden bg-[#0e0e10] ${b}`}>
          <motion.div initial={false} animate={{ scale: play ? [1.35, 1] : 1.35 }} transition={{ duration: 5, ease: "easeOut" }} className="h-full w-full"><Img src="https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_1080/inloop/transform/image-2.jpg" className="object-[50%_60%]" /></motion.div>
        </motion.div>
      ))}
    </div>
  );
}

/** href → the name on the closed strip, its colours and its scene */
export const SCENES = {
  "/services/branding": { name: "Branding", bg: "#ece7df", ink: INK, Scene: Branding },
  "/services/social-media": { name: "Social", bg: "#f4b9c7", ink: INK, Scene: Social },
  "/services/content": { name: "Content", bg: "#19191c", ink: "#fff", Scene: Content },
  "/services/influencer": { name: "Influencers", bg: "#d8412f", ink: "#fff", Scene: Influencer },
  "/services/creative-studio": { name: "Studio", bg: "#ece7df", ink: INK, Scene: Studio },
  "/services/website": { name: "Websites", bg: "#2a25c9", ink: "#fff", Scene: Website },
  "/services/performance": { name: "Performance", bg: "#818cf8", ink: INK, Scene: Performance },
  "/services/seo": { name: "SEO", bg: "#ece7df", ink: INK, Scene: Seo },
  "/services/experiential": { name: "Events", bg: "#19191c", ink: "#fff", Scene: Events },
  "/services/atl-btl": { name: "ATL + BTL", bg: "#f4b9c7", ink: INK, Scene: Hoarding },
  "/services/campaigns": { name: "Campaigns", bg: "#d8412f", ink: "#fff", Scene: Campaign },
};

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink, Button } from "@/components/gs/Blocks";
import { PRODUCT } from "@/data/websites";

const EASE = [0.16, 1, 0.3, 1];
const EVERY = 5; // seconds each screen stays on
const W = 1600; // the screenshots are 1600 × 1000
const H = 1000;

// Parts of each screen that come out of the laptop.
// box: where the part sits in the screenshot [x, y, w, h]. to: where its centre ends up, in % of the screen [x, y, size, how far forward]
const PARTS = [
  [
    { box: [277, 152, 851, 298], to: [-9, 28, 0.92, 90] },
    { box: [819, 466, 309, 313], to: [115, 17, 1, 60] },
    { box: [277, 466, 526, 313], to: [-7, 74, 1.05, 120] },
  ],
  [
    { box: [297, 258, 494, 93], to: [-8, 30, 1.35, 90] },
    { box: [1008, 742, 536, 238], to: [115, 19, 0.9, 60] },
    { box: [277, 388, 560, 122], to: [-6, 70, 1, 120] },
  ],
  [
    { box: [1144, 183, 417, 298], to: [115, 18, 0.85, 60] },
    { box: [277, 505, 415, 289], to: [-9, 48, 1.3, 130] },
  ],
  [
    { box: [277, 133, 885, 193], to: [-7, 24, 0.94, 100] },
    { box: [1181, 133, 380, 381], to: [115, 18, 0.75, 60] },
    { box: [318, 626, 397, 176], to: [-8, 70, 1.35, 130] },
  ],
];
const VIEWS = [{ tag: "Dashboard", text: PRODUCT.headline, img: PRODUCT.img }, ...PRODUCT.modules.map((m) => ({ tag: m.tag, text: m.title, img: m.img }))].map((v, k) => ({ ...v, parts: PARTS[k] }));
const N = VIEWS.length;

const WIDE = "(min-width: 1024px)";
const watch = (cb) => {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

function Part({ img, box: [x, y, w, h], to: [wideX, cy, wideS, z], out, i, still, wide }) {
  // a small screen has no room beside the laptop: the parts stay closer in, and the right side is left to the phone
  const s = wide ? wideS : wideS * 0.9;
  const show = out && (wide || wideX < 50);
  const edge = ((w / W) * 100 * s) / 2 - 1;
  const cx = wide ? wideX : wideX < 50 ? edge : 100 - edge;
  const away = { x: `${(((cx / 100) * W - (x + w / 2)) / w) * 100}%`, y: `${(((cy / 100) * H - (y + h / 2)) / h) * 100}%`, z, scale: s, opacity: 1 };
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={show ? away : { x: "0%", y: "0%", z: 0, scale: 1, opacity: 0 }}
      transition={still ? { duration: 0 } : { duration: out ? 1.3 : 0.6, delay: out ? 0.35 + i * 0.14 : 0, ease: EASE, opacity: { duration: 0.3, delay: out ? 0.35 + i * 0.14 : 0.15 } }}
      style={{
        left: `${(x / W) * 100}%`,
        top: `${(y / H) * 100}%`,
        width: `${(w / W) * 100}%`,
        height: `${(h / H) * 100}%`,
        backgroundImage: `url(${img})`,
        backgroundSize: `${(W / w) * 100}% ${(H / h) * 100}%`,
        backgroundPosition: `${(x / (W - w)) * 100}% ${(y / (H - h)) * 100}%`,
      }}
      className="pointer-events-none absolute rounded-[6px] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.95)] ring-1 ring-white/20 lg:rounded-[10px]"
    />
  );
}

// One row of the keyboard, as key widths
const KEYS = [Array(14).fill(1), [...Array(13).fill(1), 1.6], [1.6, ...Array(13).fill(1)], [1.9, ...Array(11).fill(1), 1.9], [2.4, ...Array(10).fill(1), 2.4], [1, 1, 1, 1.3, 5.6, 1.3, 1, 1, 1, 1]];

function Keyboard({ glow }) {
  return (
    <div aria-hidden="true" className="absolute inset-x-[-1%] top-full aspect-[16/8.6] [transform-origin:50%_0%] [transform-style:preserve-3d] [transform:rotateX(90deg)]">
      <div className="absolute inset-0 overflow-hidden rounded-b-[14px] bg-[linear-gradient(100deg,#47484c,#6d6e73_32%,#54555a_55%,#77787d_80%,#4c4d51)] lg:rounded-b-[22px]">
        <span className="absolute inset-x-0 top-0 h-[5%] bg-[#08080a]" />
        {["left-[2.2%]", "right-[2.2%]"].map((c) => (
          <span key={c} className={`absolute top-[11%] h-[46%] w-[5%] bg-[radial-gradient(#1b1b1e_38%,transparent_42%)] bg-[size:4px_4px] opacity-70 ${c}`} />
        ))}
        <div className="absolute left-[9%] right-[9%] top-[10%] flex h-[49%] flex-col gap-[3%] rounded-[4px] bg-[#101012] p-[0.7%] lg:rounded-[7px]">
          {KEYS.map((row, i) => (
            <div key={i} className="flex flex-1 gap-[0.6%]">
              {row.map((w, k) => <i key={k} style={{ flexGrow: w }} className="h-full basis-0 rounded-[2px] bg-[linear-gradient(#2d2d31,#1c1c1f)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] lg:rounded-[4px]" />)}
            </div>
          ))}
        </div>
        <span className="absolute bottom-[4%] left-[32%] h-[32%] w-[36%] rounded-[5px] bg-[linear-gradient(#66676c,#5a5b60)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.35)] lg:rounded-[9px]" />
        {/* the screen lights the metal nearest to it */}
        <motion.span style={{ opacity: glow }} className="absolute inset-0 bg-[linear-gradient(rgba(255,120,120,0.28),transparent_45%)]" />
        <span className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.12)_60%,transparent)]" />
      </div>
      {/* the front edge, with the notch you open it by */}
      <div className="absolute inset-x-0 top-full h-[9px] rounded-b-[9px] bg-[linear-gradient(#a9aaae,#4b4c50_35%,#1b1b1e)] [transform-origin:50%_0%] [transform:rotateX(-90deg)] lg:h-[15px] lg:rounded-b-[14px]">
        <span className="absolute left-[43%] top-0 h-[42%] w-[14%] rounded-b-[6px] bg-[#1d1d20]" />
      </div>
    </div>
  );
}

function Phone({ on, open, still }) {
  return (
    <motion.div
      initial={false}
      animate={open || still ? { y: "0%", opacity: 1 } : { y: "45%", opacity: 0 }}
      transition={{ duration: still ? 0 : 1.3, delay: open ? 0.25 : 0, ease: EASE }}
      className="absolute -bottom-[34%] -right-[9%] z-10 w-[32%] lg:bottom-[2%] lg:-right-[5%] lg:w-[20%]"
    >
      <span aria-hidden="true" className="absolute -bottom-[3%] left-[-12%] h-[7%] w-[124%] rounded-full bg-black/80 blur-[10px]" />
      <div className="relative rounded-[13.5%/6.4%] bg-[linear-gradient(115deg,#d2d2d5,#6b6c70_18%,#a1a2a6_45%,#55565a_72%,#c3c3c7)] p-[1.6%] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.95)]">
        <i aria-hidden="true" className="absolute -right-[1.2%] top-[27%] h-[11%] w-[1.4%] rounded-r-[2px] bg-[#8b8c90]" />
        <i aria-hidden="true" className="absolute -left-[1.2%] top-[22%] h-[7%] w-[1.4%] rounded-l-[2px] bg-[#8b8c90]" />
        <i aria-hidden="true" className="absolute -left-[1.2%] top-[31%] h-[7%] w-[1.4%] rounded-l-[2px] bg-[#8b8c90]" />
        <div className="rounded-[12.6%/6%] bg-black p-[2.6%]">
          <div className="relative aspect-[441/955] overflow-hidden rounded-[10.8%/5%] bg-[#0b0b0c]">
            {VIEWS.map((v, k) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={v.tag} src={`/images/crm/phone-${k + 1}.webp`} alt={`Inloop CRM on a phone: ${v.tag}`} aria-hidden={k !== on || undefined} className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ${k === on ? "opacity-100" : "translate-y-[3%] opacity-0"}`} />
            ))}
            <span aria-hidden="true" className="absolute left-1/2 top-[1.5%] h-[3.5%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
            <span aria-hidden="true" className="absolute bottom-[1%] left-1/2 h-[0.5%] w-[36%] -translate-x-1/2 rounded-full bg-white/80" />
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0.13),rgba(255,255,255,0.03)_30%,transparent_30.5%)]" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/** Our own CRM: a laptop opens as you scroll, a phone comes up beside it, and the parts of each screen come out. */
export default function HomeCrm() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(0);
  const wide = useSyncExternalStore(watch, () => window.matchMedia(WIDE).matches, () => true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.45", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.0005 });
  const lid = useTransform(p, [0.12, 0.72], still ? [5, 5] : [-90, 5]);
  const tilt = useTransform(p, [0.12, 0.72], still ? [-8, -8] : [-30, -8]);
  const size = useTransform(p, [0.12, 0.72], still ? [1, 1] : [0.82, 1]);
  const light = useTransform(p, [0.45, 0.7], still ? [1, 1] : [0, 1]);
  const dark = useTransform(light, (v) => 1 - v);
  useMotionValueEvent(p, "change", (v) => setOpen(v > 0.66));

  // the whole thing turns a little towards the mouse
  const mouse = useMotionValue(0);
  const turn = useSpring(mouse, { stiffness: 60, damping: 18 });
  const look = (e) => {
    if (e.pointerType === "mouse" && !still) mouse.set((e.clientX / window.innerWidth - 0.5) * 9);
  };

  useEffect(() => {
    if (!open || still) return;
    const id = setTimeout(() => setOn((v) => (v + 1) % N), EVERY * 1000);
    return () => clearTimeout(id);
  }, [open, on, still]);

  return (
    <section ref={ref} id="crm" onPointerMove={look} className="relative h-[210vh] bg-[#000000]">
      <div className="sticky top-0 flex h-[100svh] min-h-[700px] flex-col overflow-hidden pt-[88px] lg:pt-[96px]">
        <div className="gs-wrap relative z-10 w-full">
          <RevealLines lines={[PRODUCT.title]} className="gs-h2" />
          <FadeUp delay={0.1} className="mt-4 lg:mt-2 lg:flex lg:items-center lg:justify-between lg:gap-16">
            <p className="hidden max-w-[800px] text-[17px] font-light leading-[1.5] text-white/80 lg:block">{PRODUCT.body}</p>
            <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/contact#form">Get a demo</Button>
              <ArrowLink href="/work#product">See the full CRM</ArrowLink>
            </div>
          </FadeUp>
        </div>

        <div className="relative flex flex-1 items-center justify-center [perspective:1700px]">
          <motion.span aria-hidden="true" style={{ opacity: light }} className="absolute left-1/2 top-[46%] h-[80%] w-[min(1200px,120%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(239,68,68,0.3),transparent)]" />
          <motion.div style={{ rotateX: tilt, rotateY: turn, scale: size }} className="relative mb-[24%] mr-[5%] w-[80vw] [transform-style:preserve-3d] lg:mb-[104px] lg:mr-[3%] lg:w-[min(860px,calc((100svh-490px)*1.6))]">
            {/* the lid */}
            <motion.div style={{ rotateX: lid, transformOrigin: "50% 100%" }} className="relative aspect-[16/10] [transform-style:preserve-3d]">
              <div className="absolute -inset-x-[1%] -bottom-[1.2%] -top-[1.6%] rounded-t-[10px] bg-[#050506] shadow-[0_0_0_1.5px_#8d8e92,0_0_0_2.5px_#2a2a2d] [backface-visibility:hidden] lg:rounded-t-[18px]">
                <div className="absolute bottom-[2.6%] left-[1%] right-[1%] top-[1.6%] overflow-hidden rounded-t-[6px] bg-black lg:rounded-t-[10px]">
                  {VIEWS.map((v, k) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={v.tag} src={v.img} alt={`Inloop CRM: ${v.tag}`} aria-hidden={k !== on || undefined} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${k === on ? "opacity-100" : "opacity-0"}`} />
                  ))}
                  <motion.span aria-hidden="true" animate={{ opacity: open ? 0.25 : 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 bg-black" />
                  <motion.span aria-hidden="true" style={{ opacity: dark }} className="absolute inset-0 bg-black" />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.1),rgba(255,255,255,0.025)_34%,transparent_34.3%)]" />
                </div>
                <span aria-hidden="true" className="absolute left-1/2 top-0 grid h-[3.6%] w-[11%] -translate-x-1/2 place-items-center rounded-b-[4px] bg-[#050506] lg:rounded-b-[8px]"><i className="h-[3px] w-[3px] rounded-full bg-[#26344d] lg:h-[5px] lg:w-[5px]" /></span>
              </div>
              <div aria-hidden="true" className="absolute -inset-x-[1%] -bottom-[1.2%] -top-[1.6%] grid place-items-center rounded-t-[10px] bg-[linear-gradient(160deg,#77787c,#4a4b4f_45%,#5f6064)] [backface-visibility:hidden] [transform:rotateX(180deg)_translateZ(3px)] lg:rounded-t-[18px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/hero-logo.webp" alt="" className="w-[24%] rotate-180" />
              </div>
              {VIEWS.map((v, k) => v.parts.map((q, i) => <Part key={`${k}-${i}`} img={v.img} {...q} i={i} still={still} wide={wide} out={k === on && (open || still)} />))}
            </motion.div>
            <Keyboard glow={light} />
            <div className="absolute inset-0 [transform:translateZ(190px)] lg:[transform:translateZ(390px)]">
              <Phone on={on} open={open} still={still} />
            </div>
          </motion.div>
        </div>

        <div className="gs-wrap relative z-10 grid w-full grid-cols-4 gap-x-3 pb-8 lg:gap-x-6 lg:pb-10">
          {VIEWS.map((v, k) => (
            <button key={v.tag} type="button" aria-label={v.tag} aria-pressed={k === on} onClick={() => setOn(k)} className={`flex cursor-pointer flex-col text-left transition-colors duration-500 ${k === on ? "text-white" : "text-white/60 hover:text-white"}`}>
              <span className="block h-[2px] w-full shrink-0 overflow-hidden bg-white/20">
                {k === on && <motion.span key={`${on}-${open}`} initial={{ scaleX: open && !still ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: open && !still ? EVERY : 0, ease: "linear" }} className="block h-full origin-left bg-white" />}
              </span>
              <span className="mt-3 text-[13px] font-medium leading-[1.2] tracking-[-0.01em] lg:text-[20px]">{v.tag}</span>
              <span className="mt-1 hidden text-[15px] leading-[1.4] lg:block">{v.text}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

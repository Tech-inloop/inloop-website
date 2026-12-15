"use client";

import { useEffect, useRef } from "react";
import { posterOf } from "@/lib/media";

// Our own work, by industry (home: Industries we market).
//   pics: src, by (whose it is), ratio (width / height). No src: a result we publish in the Apploft case study.
const I = "/images/industries/";
const S = "/images/services/";
const W = "/images/websites/";
export const INDUSTRY_WORK = [
  { name: "Mobile apps", lines: ["Mobile", "apps"], pics: [{ big: "5M+", small: "app downloads", by: "Apploft", ratio: 1.15, bg: "var(--brand)", tone: "text-[#0a0a0a]" }, { big: "3.2x", small: "monthly installs in 60 days", by: "Apploft", ratio: 0.9, bg: "#2a25c9", tone: "text-white" }] },
  { name: "Fashion and luxury", lines: ["Fashion", "and luxury"], pics: [{ src: I + "feminista.webp", by: "Feminista", ratio: 0.97 }, { src: I + "rayve.webp", by: "House of Rayve", ratio: 1.7 }, { src: I + "tee.webp", by: "Twohiigh", ratio: 0.7, at: "50% 0%" }] },
  { name: "FMCG and health foods", lines: ["FMCG and", "health foods"], pics: [{ src: I + "athlete.webp", by: "Transform", ratio: 1.03 }, { src: S + "can.webp", by: "Transform", ratio: 0.7 }, { src: "https://res.cloudinary.com/ttndngfd/image/upload/f_auto,q_auto,w_1080/inloop/transform/image-2.jpg", by: "Transform", ratio: 0.82 }] },
  { name: "SaaS", lines: ["SaaS"], pics: [{ src: I + "crm.webp", by: "Loop, our own CRM", ratio: 1.6 }, { src: W + "crm-plans.webp", by: "Loop", ratio: 1.6 }, { src: W + "crm-task.webp", by: "Loop", ratio: 1.6 }] },
  { name: "D2C e-commerce", lines: ["D2C", "e‑commerce"], pics: [{ src: I + "gloss.webp", by: "Monèshrey Beauty", ratio: 1.25 }, { src: S + "model.webp", by: "Monèshrey Beauty", ratio: 0.8 }, { src: S + "pack.webp", by: "Monèshrey Beauty", ratio: 0.96 }] },
  { name: "Professional services", lines: ["Professional", "services"], pics: [{ src: "https://res.cloudinary.com/ttndngfd/video/upload/q_auto/inloop/atmosfere/video-18.mp4", by: "Atmosfere", ratio: 0.8 }, { src: "https://res.cloudinary.com/ttndngfd/video/upload/q_auto/inloop/atmosfere/video-19.mp4", by: "Atmosfere", ratio: 0.8 }] },
  { name: "Real estate", lines: ["Real", "estate"], pics: [{ src: I + "interior.webp", by: "Atmosfere", ratio: 1.05 }, { src: I + "villas.webp", by: "Shankara", ratio: 1.5 }, { src: I + "lobby.webp", by: "Atmosfere", ratio: 0.62 }] },
];

/** One picture, film or result, filling its box. */
export function WorkPic({ pic }) {
  const ref = useRef(null);
  const video = pic.src?.endsWith(".mp4");
  useEffect(() => {
    if (!video) return;
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [video]);
  if (!pic.src)
    return (
      <div style={{ background: pic.bg }} className={`h-full w-full [container-type:size] ${pic.tone}`}>
        <div className="flex h-full flex-col justify-end p-[8cqmin]">
          <span className="text-[36cqmin] font-medium leading-[0.85] tracking-[-0.07em]">{pic.big}</span>
          <span className="mt-[5cqmin] text-[8cqmin] leading-[1.15] tracking-[-0.02em]">{pic.small}</span>
        </div>
      </div>
    );
  if (video) return <video ref={ref} src={pic.src} poster={posterOf(pic.src)} muted loop playsInline preload="none" className="h-full w-full object-cover" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={pic.src} alt={pic.by ? `Our work for ${pic.by}` : ""} loading="lazy" draggable={false} style={{ objectPosition: pic.at }} className="h-full w-full object-cover" />;
}

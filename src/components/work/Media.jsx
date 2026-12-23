"use client";

import { useEffect, useRef } from "react";
import { clip, isLocal } from "@/data/placements";
import { posterOf } from "@/lib/media";

const still = (f, w, from) => isLocal(f) ? posterOf(clip(f)) : `https://res.cloudinary.com/ttndngfd/video/upload/so_${from + 1},f_auto,q_auto,w_${w}/inloop/${f}.jpg`;

/** A picture or a clip. Clips load near the screen and play only on it; `from` is the second they start at. */
export default function Media({ vid, from = 0, img, w = 480, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { rootMargin: "100px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  if (vid) return <video ref={ref} src={clip(vid, w, from)} poster={still(vid, w, from)} muted loop playsInline preload="none" className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={img} alt="" loading="lazy" decoding="async" className={className} />;
}

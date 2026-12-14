"use client";

import { useEffect, useRef } from "react";
import { posterOf, sizeOf } from "@/lib/media";

const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

// Image or muted looping video; videos load and play only when they come on screen (a still shows until then)
export default function Media({ src, alt = "", className = "", position = "center" }) {
  const ref = useRef(null);
  const video = isVideo(src);

  useEffect(() => {
    if (!video || !ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { rootMargin: "150px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [video]);

  if (video) {
    return (
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        poster={posterOf(src)}
        {...(alt ? { "aria-label": alt } : { "aria-hidden": true })}
        style={{ objectPosition: position }}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} {...sizeOf(src)} loading="lazy" style={{ objectPosition: position }} className={`w-full h-full object-cover ${className}`} />;
}

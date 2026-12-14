"use client";

// A wall of our real work that never stops: columns of websites and reels drifting up and down in turn.
// Hover the wall and it slows to a crawl; hover a piece and it lifts and says what it is.
// Videos only play while they're on screen.
import { useEffect, useRef, useState } from "react";
import { WEBSITES } from "@/data/websites";
import { CLIPS } from "@/data/reels";
import { sizeOf, posterOf } from "@/lib/media";

const sites = WEBSITES.map((w) => ({ kind: "site", src: w.img, title: w.name, sub: w.industry }));
const reels = CLIPS.map((r) => ({ kind: "reel", ...r }));

/** Spread the work over n columns, a reel every few sites, so no column is all one kind. */
function columns(n) {
  const cols = Array.from({ length: n }, () => []);
  let s = 0;
  let r = 0;
  for (let k = 0; s < sites.length || r < reels.length; k++) {
    const col = cols[k % n];
    const wantReel = (k + Math.floor(k / n)) % 3 === 1;
    if ((wantReel && r < reels.length) || s >= sites.length) col.push(reels[r++]);
    else col.push(sites[s++]);
  }
  return cols;
}

function Tile({ item }) {
  const vid = useRef(null);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className={`group/tile relative overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10 transition duration-500 ease-out hover:z-10 hover:scale-[1.03] hover:ring-white/30 ${item.kind === "reel" ? "aspect-[9/16]" : "aspect-[16/10]"}`}>
      {item.kind === "reel" ? (
        <video ref={vid} src={item.src} muted loop playsInline preload="none" poster={posterOf(item.src)} className="h-full w-full object-cover" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.src} alt="" {...sizeOf(item.src)} loading="lazy" className="h-full w-full object-cover object-top" />
      )}
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3.5 pb-3 pt-8 opacity-0 transition duration-300 group-hover/tile:translate-y-0 group-hover/tile:opacity-100">
        <span className="block text-[13px] font-medium text-white">{item.title}</span>
        <span className="block text-[11px] text-white/60">
          {item.kind === "reel" ? "Reel · " : "Website · "}
          {item.sub}
        </span>
      </figcaption>
    </figure>
  );
}

/** One column, looping forever. dir 1 = up, -1 = down. */
function Column({ items, dir, speed, slow }) {
  const track = useRef(null);
  useEffect(() => {
    const el = track.current;
    let y = dir > 0 ? 0 : -0.5;
    let v = speed;
    let last = 0;
    let raf;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      v += ((slow.current ? speed * 0.12 : speed) - v) * 0.06; // ease into / out of the slow-down
      const gap = parseFloat(getComputedStyle(el).rowGap) || 0;
      const h = (el.scrollHeight + gap) / 2 || 1; // the items are there twice: one copy + its gap
      y -= (dir * v * dt) / 1000 / h;
      if (y <= -1) y += 1;
      if (y > 0) y -= 1;
      el.style.transform = `translate3d(0, ${y * h}px, 0)`;
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dir, speed, slow]);
  return (
    <div className="min-w-0 flex-1 overflow-hidden">
      <div ref={track} className="flex flex-col gap-3 will-change-transform md:gap-4">
        {[...items, ...items].map((it, k) => (
          <Tile key={k} item={it} />
        ))}
      </div>
    </div>
  );
}

export default function WorkWall({ className = "" }) {
  const box = useRef(null);
  const slow = useRef(false);
  const [n, setN] = useState(3);
  // 3 columns on a wide box, 2 on a small one
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setN(e.contentRect.width < 420 ? 2 : 3));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  const cols = columns(n);
  return (
    <div
      ref={box}
      onPointerEnter={() => (slow.current = true)}
      onPointerLeave={() => (slow.current = false)}
      aria-label="Our work — websites and reels by Inloop Media"
      className={`relative overflow-hidden bg-[#070707] ${className}`}
    >
      <div className="absolute inset-0 flex gap-3 px-3 md:-top-[6%] md:gap-4 md:px-4">
        {cols.map((items, k) => (
          <Column key={`${n}-${k}`} items={items} dir={k % 2 ? -1 : 1} speed={k % 2 ? 26 : 34} slow={slow} />
        ))}
      </div>
      {/* soft fade at the top and bottom edges, and a vignette toward the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070707] to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070707] to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-black/70 to-transparent md:block" />
    </div>
  );
}

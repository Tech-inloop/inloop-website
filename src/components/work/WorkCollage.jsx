"use client";

// A wall of our work with no edges: it drifts on its own, you can drag it any way you like, and a click opens a piece
// in full. Each piece is on the wall once and wraps round to the far side, so nothing shows twice.
import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "@/components/gs/Blocks";
import { clip, isLocal, photo } from "@/data/placements";
import Media from "@/components/work/Media";

const post = (f) => ({ f, img: photo(f, 560), tall: 5 / 4 });
const reel = (f, from) => ({ f, vid: f, from, tall: 16 / 9 });
const film = (f) => ({ f, vid: f, tall: 9 / 16 });
// In the order they fill the wall: brands and formats mixed, so neighbours differ
const TILES = [
  post("evara/image-12"), post("feminista/image-14"), post("moneshrey/b-c3-a7"), post("lume/image-5"), reel("evara/video-35", 1),
  reel("atmosfere-living/ig-night"), reel("flyball/reel-slm-520-vl"), post("khuraak/ad6"), post("evara/image-41"), post("atmosfere/image-8"),
  post("lume/image-2"), post("evara/image-8"), reel("feminista/video-5"), reel("house-of-rayve/ig-presence"), post("atmosfere-living/ig-glass"),
  reel("dear-massami/video-3"), post("atmosfere/image-16"), post("feminista/image-19"), post("moneshrey/a-c1-c2"), reel("evara/video-30", 1),
  post("khuraak/ad11"), film("flyball/amazon-ug-300"), reel("flyball/reel-ug-900-uhh"), post("feminista/image-12"), post("khuraak/native-ad2"),
  post("moneshrey/a-c3-c2"), post("atmosfere-living/image-9"), post("khuraak/ad17"), post("moneshrey/b-c2-a10"), post("atmosfere/image-15"),
  post("evara/image-17"), post("atmosfere/image-10"), post("evara/image-38"),
];
const brand = (f) => f.split("/")[0].replaceAll("-", " ");
const full = (f) => isLocal(f) ? clip(f) : `https://res.cloudinary.com/ttndngfd/video/upload/q_auto,w_900/inloop/${f}.mp4`;
const mod = (a, b) => ((a % b) + b) % b;

/** Where every tile sits. The wall is always wider and taller than the screen, or a tile would vanish at the edge. */
function layout(vw, vh) {
  const n = vw < 760 ? 5 : 8;
  const gap = vw < 760 ? 8 : 16;
  const tall = Array(n).fill(0);
  const cols = TILES.map((t) => {
    const c = tall.indexOf(Math.min(...tall));
    tall[c] += t.tall;
    return c;
  });
  const w = Math.max(vw * (vw < 760 ? 0.46 : 0.19), vw / (n - 1), vh / (Math.min(...tall) - 16 / 9));
  const high = Array(n).fill(0);
  const at = TILES.map((t, i) => {
    const spot = { c: cols[i], y: high[cols[i]], h: w * t.tall };
    high[cols[i]] += spot.h + gap;
    return spot;
  });
  return { w, gap, at, high, wide: n * (w + gap) };
}

export default function WorkCollage() {
  const stage = useRef(null);
  const dialog = useRef(null);
  const dragged = useRef(0);
  const [open, setOpen] = useState(null);
  const [grab, setGrab] = useState(false); // while someone moves the wall, the headline steps aside

  useEffect(() => {
    const el = stage.current;
    const tiles = [...el.children];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let L, x = 0, y = 0, vx = 0, vy = 0, from = null, was = 0, raf = 0, rest = 0, scroll = scrollY;

    const place = () => tiles.forEach((t, i) => {
      const { c, y: top, h } = L.at[i];
      const px = mod(c * (L.w + L.gap) + x + L.w, L.wide) - L.w;
      const py = mod(top + y + (c % 2 ? L.high[c] * 0.3 : 0) + h, L.high[c]) - h;
      t.style.transform = `translate3d(${px}px,${py}px,0)`;
    });
    const size = () => {
      L = layout(el.clientWidth, el.clientHeight);
      tiles.forEach((t, i) => Object.assign(t.style, { width: `${L.w}px`, height: `${L.at[i].h}px` }));
      place();
      el.style.opacity = 1;
    };
    const frame = (now) => {
      const f = Math.min(6, (now - (was || now)) / 16.7);
      was = now;
      if (!from) {
        x += vx * f - (calm ? 0 : 0.3 * f);
        y += vy * f - (calm ? 0 : 0.14 * f);
        vx *= 0.94 ** f;
        vy *= 0.94 ** f;
      }
      y -= (scrollY - scroll) * 0.2;
      scroll = scrollY;
      place();
      raf = requestAnimationFrame(frame);
    };
    const down = (e) => {
      if (e.button) return;
      from = [e.clientX, e.clientY];
      dragged.current = vx = vy = 0;
    };
    const drag = (e) => {
      if (!from) return;
      vx = e.clientX - from[0];
      vy = e.clientY - from[1];
      x += vx;
      y += vy;
      from = [e.clientX, e.clientY];
      dragged.current += Math.abs(vx) + Math.abs(vy);
      if (dragged.current > 6) {
        clearTimeout(rest);
        setGrab(true);
      }
    };
    const up = () => {
      if (!from) return;
      from = null;
      clearTimeout(rest);
      rest = setTimeout(() => setGrab(false), 1600);
    };
    // Still while it's off the screen
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      was = 0;
      scroll = scrollY;
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    // All the pictures come in just before the wall does, so a drag never uncovers empty tiles
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
      near.disconnect();
    }, { rootMargin: "800px" });
    const resize = new ResizeObserver(size);
    size();
    seen.observe(el);
    near.observe(el);
    resize.observe(el);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", drag);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rest);
      seen.disconnect();
      near.disconnect();
      resize.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  useEffect(() => {
    if (open) dialog.current.showModal();
  }, [open]);

  return (
    <section id="our-work" data-chapter="Our work" data-grab={grab || undefined} className="group/wall relative h-[100svh] min-h-[600px] overflow-clip bg-black">
      <div ref={stage} className="absolute inset-0 cursor-grab touch-pan-y select-none opacity-0 transition-opacity duration-700 active:cursor-grabbing">
        {TILES.map((t) => (
          <button
            key={t.f}
            type="button"
            tabIndex={-1}
            aria-label={`Open ${brand(t.f)} work`}
            onClick={() => dragged.current <= 6 && setOpen(t)}
            className="absolute left-0 top-0 cursor-[inherit] overflow-hidden rounded-[10px] bg-[#131315] brightness-[0.55] transition-[filter] duration-500 hover:brightness-100 group-data-grab/wall:brightness-100 lg:rounded-[16px]"
          >
            <Media vid={t.vid} from={t.from} img={t.img} w={400} className="pointer-events-none h-full w-full object-cover object-top" />
          </button>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 group-data-grab/wall:opacity-0">
        <h2 className="text-center text-[60px] font-medium leading-[0.9] tracking-[-0.055em] text-white [text-shadow:0_2px_50px_rgba(0,0,0,0.65)] lg:text-[clamp(110px,13vw,210px)]">Made to<br />be noticed</h2>
        <p className="mt-6 max-w-[300px] text-center text-[17px] leading-[1.4] text-white [text-shadow:0_1px_24px_#000] lg:mt-9 lg:max-w-none lg:text-[24px]">For beauty, audio, food, furniture, fashion and wedding brands.</p>
        <ArrowLink href="/work" className="mt-8 rounded-full bg-black/75 px-6 py-3.5 backdrop-blur-sm lg:mt-10 [section:not([data-grab])_&]:pointer-events-auto">See all our work</ArrowLink>
        <p className="mt-5 text-[16px] text-white [text-shadow:0_1px_16px_#000]">Or drag the wall to look around</p>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[16vh] bg-[linear-gradient(#000,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[16vh] bg-[linear-gradient(transparent,#000)]" />

      <dialog
        ref={dialog}
        aria-label={open ? `${brand(open.f)} work` : "Our work"}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        {open && (open.vid ? (
          <video src={full(open.vid)} controls autoPlay loop playsInline style={{ aspectRatio: 1 / open.tall, height: `min(84svh, ${92 * open.tall}vw)` }} className="rounded-[14px] bg-[#131315]" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo(open.f, 1200)} alt={`${brand(open.f)} post`} className="max-h-[84svh] max-w-[92vw] rounded-[14px]" />
        ))}
        <button type="button" aria-label="Close" onClick={() => dialog.current.close()} className="fixed right-5 top-5 grid size-12 place-items-center rounded-full bg-white text-black">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </dialog>
    </section>
  );
}

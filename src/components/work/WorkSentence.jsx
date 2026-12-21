"use client";

// One big sentence about what we make, over a hill of small shapes (dots, squares, triangles, pluses and little
// infinity marks) that pours in when the section comes into view. Move the pointer (or a finger) through the
// hill and the shapes scatter, then settle back.
import { useEffect, useRef } from "react";
import { ArrowLink } from "@/components/gs/Blocks";

const BRAND = "#818cf8";

export default function WorkSentence() {
  const sec = useRef(null);
  const cvs = useRef(null);

  useEffect(() => {
    const s = sec.current;
    const canvas = cvs.current;
    const g = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, unit = 7, room = 16; // room: how close two shapes may sit
    let P = [];
    let seen = false;
    let poured = false;
    const ptr = { x: -9999, y: -9999, px: -9999, py: -9999 };

    // the hill: a gentle uneven line, highest a little right of centre
    const top = (x) => {
      const u = x / W;
      const h = 0.31 + 0.09 * Math.sin(u * Math.PI * 1.25 + 0.35) + 0.04 * Math.sin(u * Math.PI * 3.3 + 1.1) + 0.02 * Math.sin(u * Math.PI * 7.1);
      return H - H * h;
    };
    const layout = () => {
      W = s.clientWidth;
      H = s.clientHeight;
      dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      const gap = W < 700 ? 15 : 21;
      room = gap * 0.78;
      unit = W < 700 ? 4.6 : 6.4;
      P = [];
      for (let y = H - gap / 2; y > 0; y -= gap * 0.87)
        for (let x = (Math.round(y / gap) % 2) * (gap / 2); x < W + gap; x += gap) {
          const hx = x + (Math.random() - 0.5) * gap * 0.5;
          const hy = y + (Math.random() - 0.5) * gap * 0.5;
          // thin out near the top edge so the hill's outline looks loose, not cut
          const edge = hy - top(hx);
          if (edge < 0 || (edge < gap * 2.5 && Math.random() > edge / (gap * 2.5) + 0.25)) continue;
          P.push({
            hx, hy,
            x: hx,
            y: poured || still ? hy : hy - H * (1 + Math.random() * 0.8),
            vx: 0, vy: 0,
            a: Math.random() * Math.PI * 2,
            va: 0,
            kind: Math.random() < 0.06 ? 4 : (Math.random() * 4) | 0, // 0 dot, 1 square, 2 triangle, 3 plus, 4 infinity
            size: 0.75 + Math.random() * 0.5,
            col: Math.random() < 0.16 ? BRAND : "#ffffff",
          });
        }
    };

    const shape = (p) => {
      const r = unit * p.size;
      g.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr);
      g.rotate(p.a);
      g.fillStyle = g.strokeStyle = p.col;
      if (p.kind === 0) {
        g.beginPath();
        g.arc(0, 0, r * 0.8, 0, 6.2832);
        g.fill();
      } else if (p.kind === 1) g.fillRect(-r * 0.72, -r * 0.72, r * 1.44, r * 1.44);
      else if (p.kind === 2) {
        g.beginPath();
        g.moveTo(0, -r);
        g.lineTo(r * 0.9, r * 0.6);
        g.lineTo(-r * 0.9, r * 0.6);
        g.closePath();
        g.fill();
      } else if (p.kind === 3) {
        const t = r * 0.32;
        g.fillRect(-r, -t / 2, r * 2, t);
        g.fillRect(-t / 2, -r, t, r * 2);
      } else {
        g.lineWidth = r * 0.34;
        g.beginPath();
        g.ellipse(-r * 0.62, 0, r * 0.62, r * 0.48, 0, 0, 6.2832);
        g.moveTo(r * 1.24, 0);
        g.ellipse(r * 0.62, 0, r * 0.62, r * 0.48, 0, 0, 6.2832);
        g.stroke();
      }
    };

    const move = (e) => {
      const r = s.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
    };
    const leave = (e) => {
      if (e.type === "pointerup" && e.pointerType === "mouse") return;
      ptr.x = ptr.y = ptr.px = ptr.py = -9999;
    };
    s.addEventListener("pointermove", move);
    s.addEventListener("pointerdown", move);
    s.addEventListener("pointerleave", leave);
    s.addEventListener("pointerup", leave);

    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        if (seen) poured = true;
      },
      { threshold: 0.25 },
    );
    io.observe(s);

    let id;
    const tick = () => {
      id = requestAnimationFrame(tick);
      if (!seen || !P.length) return;
      // pointer speed makes the push stronger, so a quick swipe throws shapes further
      const pv = ptr.px > -9000 ? Math.min(40, Math.hypot(ptr.x - ptr.px, ptr.y - ptr.py)) : 0;
      const R = (W < 700 ? 70 : 120) + pv * 2;
      ptr.px = ptr.x;
      ptr.py = ptr.y;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, canvas.width, canvas.height);
      if (!still) {
        // shapes bump into each other: sort them into a grid so each only checks its neighbours
        const grid = new Map();
        const key = (cx, cy) => cx * 100003 + cy;
        for (const p of P) {
          const k = key(Math.floor(p.x / room), Math.floor(p.y / room));
          const list = grid.get(k);
          list ? list.push(p) : grid.set(k, [p]);
        }
        for (const p of P) {
          const cx = Math.floor(p.x / room);
          const cy = Math.floor(p.y / room);
          for (let ox = -1; ox <= 1; ox++)
            for (let oy = -1; oy <= 1; oy++) {
              const list = grid.get(key(cx + ox, cy + oy));
              if (!list) continue;
              for (const q of list) {
                if (q === p) continue;
                const dx = q.x - p.x;
                const dy = q.y - p.y;
                const d2 = dx * dx + dy * dy;
                if (d2 >= room * room || d2 === 0) continue;
                const d = Math.sqrt(d2);
                const push = ((room - d) / room) * 0.9;
                p.vx -= (dx / d) * push;
                p.vy -= (dy / d) * push;
              }
            }
        }
      }
      for (const p of P) {
        if (!still) {
          // a soft pull back to the hill (weak, so shapes roam and tumble before they find their way back),
          // and a little gravity while they're above it
          p.vx += (p.hx - p.x) * 0.0035;
          p.vy += (p.hy - p.y) * 0.0035 + (p.y < p.hy - 4 ? 0.32 : 0);
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * (2.2 + pv * 0.22);
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f - f * 0.35; // flicked a little upwards, so they fly and fall back
          }
          p.vx *= 0.955;
          p.vy *= 0.955;
          p.x += p.vx;
          p.y += p.vy;
          // keep them inside the section; they bounce off the floor and sides
          if (p.y > H - 3) (p.y = H - 3), (p.vy *= -0.4);
          if (p.x < 3) (p.x = 3), (p.vx *= -0.5);
          if (p.x > W - 3) (p.x = W - 3), (p.vx *= -0.5);
          // they roll as they move
          p.va = p.va * 0.9 + p.vx * 0.012;
          p.a += p.va;
        }
        shape(p);
      }
    };
    layout();
    id = requestAnimationFrame(tick);
    let t;
    let lastW = innerWidth;
    const resize = () => {
      // phones change height while scrolling; only rebuild when the width really changes
      if (innerWidth === lastW) return;
      lastW = innerWidth;
      clearTimeout(t);
      t = setTimeout(layout, 200);
    };
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(t);
      io.disconnect();
      removeEventListener("resize", resize);
      s.removeEventListener("pointermove", move);
      s.removeEventListener("pointerdown", move);
      s.removeEventListener("pointerleave", leave);
      s.removeEventListener("pointerup", leave);
    };
  }, []);

  return (
    <section ref={sec} id="what" data-chapter="What we make" className="relative z-10 -mb-0.5 h-[100svh] min-h-[720px] touch-pan-y overflow-hidden bg-black px-5 pt-14 lg:min-h-[800px] lg:px-20 lg:pt-20">
      <canvas ref={cvs} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
      {/* The shapes sink into black here, so the work wall below reads as its own section */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] bg-[linear-gradient(transparent,#000_82%)] lg:h-[240px]" />
      <div className="relative">
        <h2 className="text-[46px] font-medium leading-[1.05] tracking-[-0.05em] lg:max-w-[11.5em] lg:text-[clamp(76px,7.4vw,150px)]">
          We make <span className="text-[var(--brand)]">films, stores, reels and ads</span> people stop for.
        </h2>
        <div className="mt-6 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <p className="max-w-[580px] text-[17px] font-light leading-[1.5] text-white/70 lg:text-[20px]">
            Inloop is one team for strategy, creative, tech and growth. We come up with the idea, make it, build the place it sells and bring people to it, for brands across India.
          </p>
          <ArrowLink href="/about" className="shrink-0">Who we are</ArrowLink>
        </div>
      </div>
    </section>
  );
}

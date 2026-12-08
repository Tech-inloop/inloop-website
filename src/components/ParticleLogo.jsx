"use client";

// The Inloop ∞ as a motion graphic: thousands of particles (sampled from the chrome logo, keeping its
// shading) fly in and assemble the mark, a light sweeps across it, and they scatter from the cursor.
import { useEffect, useRef } from "react";

const SRC = "/images/hero-logo.webp";

export default function ParticleLogo({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let parts = [];
    let W = 0;
    let H = 0;
    let start = 0;
    const mouse = { x: -9999, y: -9999 };
    const img = new Image();
    img.src = SRC;

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // the logo sits in the middle 76% of the canvas; the rest is room to scatter
      const lw = W * 0.76;
      const lh = lw * (img.height / img.width);
      const ox = (W - lw) / 2;
      const oy = (H - lh) / 2;
      const off = document.createElement("canvas");
      off.width = Math.round(lw);
      off.height = Math.round(lh);
      if (!off.width || !off.height) return; // not laid out yet (hidden tab / zero size) — the resize handler sets it up later
      const o = off.getContext("2d", { willReadFrequently: true });
      o.drawImage(img, 0, 0, off.width, off.height);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const gap = W < 500 ? 3 : 4; // whole pixels — a fractional step reads the wrong pixels and warps the mark
      parts = [];
      for (let y = 0; y < off.height; y += gap)
        for (let x = 0; x < off.width; x += gap) {
          const i = (Math.floor(y) * off.width + Math.floor(x)) * 4;
          if (data[i + 3] < 140) continue;
          const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
          const tx = ox + x;
          const ty = oy + y;
          // fly in from a wide ring around the mark
          const a = Math.random() * Math.PI * 2;
          const r = Math.max(W, H) * (0.6 + Math.random() * 0.5);
          parts.push({
            tx,
            ty,
            x: reduce ? tx : W / 2 + Math.cos(a) * r,
            y: reduce ? ty : H / 2 + Math.sin(a) * r,
            vx: 0,
            vy: 0,
            lum,
            s: gap * 0.6,
            delay: Math.random() * 0.9 + (x / off.width) * 0.6,
          });
        }
      start = performance.now();
    }

    function frame(now) {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, W, H);
      // a light band sweeping left → right every ~5s
      const sweep = ((t % 5) / 5) * (W * 1.6) - W * 0.3;
      for (const p of parts) {
        if (t > p.delay) {
          // spring to home + a gentle breathing wave
          const hx = p.tx + Math.sin(t * 1.4 + p.ty * 0.04) * 0.8;
          const hy = p.ty + Math.cos(t * 1.2 + p.tx * 0.03) * 0.8;
          p.vx += (hx - p.x) * 0.045;
          p.vy += (hy - p.y) * 0.045;
        }
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 6400) {
          const f = (6400 - d2) / 6400;
          const d = Math.sqrt(d2) || 1;
          p.vx += (dx / d) * f * 4;
          p.vy += (dy / d) * f * 4;
        }
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;
        const glow = Math.max(0, 1 - Math.abs(p.x + p.y * 0.35 - sweep) / 70);
        const l = Math.min(255, p.lum + glow * 120);
        const b = Math.min(255, l + glow * 40);
        ctx.fillStyle = `rgba(${l - glow * 20},${l - glow * 10},${b},${0.75 + glow * 0.25})`;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = mouse.y = -9999;
    };
    const resize = () => {
      if (!img.complete) return;
      setup();
      for (const p of parts) {
        p.x = p.tx;
        p.y = p.ty;
      }
      if (reduce) frame(performance.now());
    };

    img.onload = () => {
      setup();
      raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-label="Inloop Media" role="img" className={`block h-full w-full ${className}`} />;
}

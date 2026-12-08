"use client";

// Under-construction homepage: the chrome infinity mark assembles from particles (ParticleLogo). Covers the header / footer until the site is live.
import { useEffect } from "react";
import { motion } from "framer-motion";
import { SOCIALS } from "@/components/layout/socials";
import ParticleLogo from "@/components/ParticleLogo";

const EASE = [0.16, 1, 0.3, 1];

const WORDS = ["Branding", "Content", "Production", "Performance", "Websites", "Strategy"];

export default function ComingSoon() {
  // The page is one screen: no scrolling into the (hidden) footer
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  return (
    <section className="cs fixed inset-0 z-[120] overflow-hidden bg-[#000000] text-white">
      {/* ground: drifting glow + faint grid + grain */}
      <div aria-hidden="true" className="cs-glow absolute left-1/2 top-[42%] h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div aria-hidden="true" className="cs-grid absolute inset-0" />

      {/* top bar */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 2.2 }}
        className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5 md:px-12 md:py-8"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/inloop-wordmark.svg" alt="Inloop Media" className="h-5 w-auto md:h-6" />
        <span className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-white/70">
          <span className="cs-dot h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
          Building
        </span>
      </motion.header>

      <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
        {/* the mark, as particles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          className="relative -my-[6%] aspect-[16/9] w-[min(96vw,680px)]"
        >
          <ParticleLogo />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 2.5 }}
          className="mt-12 text-[11px] uppercase tracking-[0.35em] text-[var(--brand)] md:mt-20"
        >
          New website · Under construction
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 2.6 }}
          className="mt-4 max-w-3xl text-[40px] font-medium leading-[1.02] tracking-[-0.035em] md:text-[72px]"
        >
          Something new is <span className="text-white/55">in the loop.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 2.75 }}
          className="mt-5 max-w-md text-[15px] leading-relaxed text-white/55 md:text-base"
        >
          We&apos;re building a new home for our work. Till then, the studio is open — say hello.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 2.9 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm transition duration-300 ${
                label === "Email" ? "bg-white text-black hover:bg-white/85" : "border border-white/15 text-white/80 hover:border-white/40 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label === "Email" ? "Get in touch" : label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* bottom: what we do, on a slow loop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 3.1 }}
        className="absolute inset-x-0 bottom-0 border-t border-white/10 py-4"
        aria-hidden="true"
      >
        <div className="cs-marquee flex w-max gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.3em] text-white/35">
          {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              {w} <span className="text-[var(--brand)]">∞</span>
            </span>
          ))}
        </div>
      </motion.div>

      <style>{`
        .cs-glow{background:radial-gradient(closest-side,rgba(129,140,248,.22),rgba(129,140,248,.06) 55%,transparent);filter:blur(20px);animation:cs-breathe 9s ease-in-out infinite}
        .cs-grid{background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 50% 45%,#000 20%,transparent 70%);-webkit-mask-image:radial-gradient(ellipse at 50% 45%,#000 20%,transparent 70%)}
        .cs-dot{animation:cs-blink 1.6s ease-in-out infinite}
        .cs-marquee{animation:cs-marquee 40s linear infinite}
        @keyframes cs-breathe{0%,100%{opacity:.8;transform:translate(-50%,-50%) scale(1)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}}
        @keyframes cs-blink{0%,100%{opacity:1}50%{opacity:.25}}
        @keyframes cs-marquee{to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion:reduce){.cs *{animation:none!important}}
      `}</style>
    </section>
  );
}

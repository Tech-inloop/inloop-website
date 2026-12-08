"use client";

// Under-construction homepage: the chrome infinity mark assembles from particles (ParticleLogo). Covers the header / footer until the site is live.
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOCIALS } from "@/components/layout/socials";
import ParticleLogo from "@/components/ParticleLogo";
import LeadForm from "@/components/LeadForm";

const EASE = [0.16, 1, 0.3, 1];

const WORDS = ["Branding", "Content", "Production", "Performance", "Websites", "Strategy"];

export default function ComingSoon() {
  const [formOpen, setFormOpen] = useState(false);

  // Esc closes the enquiry popup
  useEffect(() => {
    if (!formOpen) return;
    const onKey = (e) => e.key === "Escape" && setFormOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [formOpen]);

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
      <div aria-hidden="true" className="cs-glow absolute left-1/2 top-[42%] md:left-[72%] md:top-1/2 h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />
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

      {/* mobile: mark on top, text below (centred) · desktop: text left, the mark large on the right */}
      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col items-center justify-center px-5 text-center md:grid md:grid-cols-[1.05fr_1fr] md:items-center md:gap-6 md:px-12 md:text-left lg:px-20">
        {/* the mark, as particles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          className="relative -my-[6%] aspect-[16/9] w-[min(96vw,680px)] md:order-2 md:my-0 md:w-[118%] md:max-w-none md:justify-self-center"
        >
          <ParticleLogo />
        </motion.div>

        <div className="flex flex-col items-center md:order-1 md:items-start">

        {/* status pill: live dot · what's happening · what it is */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: EASE, delay: 2.5 }}
          className="cs-pill relative mt-12 inline-flex items-center gap-3 overflow-hidden rounded-full py-2 pl-3 pr-4 text-[10px] uppercase tracking-[0.24em] md:mt-0 md:text-[11px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[var(--brand)] opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-[var(--brand)] shadow-[0_0_10px_var(--brand)]" />
          </span>
          <span className="font-medium text-white/85">Under construction</span>
          <span className="h-3 w-px bg-white/15" />
          <span className="text-white/45">New website</span>
        </motion.div>

        {/* headline: two deliberate lines, each rising out of a mask */}
        <h1 className="mt-6 text-[44px] font-medium leading-[0.98] tracking-[-0.045em] md:mt-8 md:whitespace-nowrap md:text-[clamp(48px,5.8vw,104px)]">
          {["Something new is", "in the loop"].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 2.55 + i * 0.12 }}
                className={`block ${i ? "cs-chrome" : "bg-gradient-to-b from-white to-white/75 bg-clip-text text-transparent"}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 2.85 }}
          className="mt-7 max-w-[400px] text-[14px] font-light leading-[1.7] text-white/45 md:text-[15px]"
        >
          We&apos;re building a new home for our work.
          <br className="hidden md:block" /> Till then, the studio is open — say hello.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 2.9 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-10 md:justify-start"
        >
          {SOCIALS.map(({ label, href, Icon }) =>
            label === "Email" ? (
              // "Get in touch" opens the enquiry form (same as the full site's contact form)
              <button
                key={label}
                type="button"
                onClick={() => setFormOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-3 text-sm text-black transition duration-300 hover:bg-white/85"
              >
                <Icon className="h-4 w-4" />
                Get in touch
              </button>
            ) : (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/80 transition duration-300 hover:border-white/40 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            )
          )}
        </motion.div>
        </div>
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

      {/* enquiry popup */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            key="lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[130] flex items-end justify-center bg-black/70 backdrop-blur-md md:items-center md:p-6"
            onClick={() => setFormOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Get in touch"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-[760px] overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0a0a0a] px-6 pb-10 pt-8 text-left md:rounded-3xl md:px-12 md:pb-12 md:pt-10"
            >
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-white/40 hover:text-white md:right-6 md:top-6"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--brand)]">Get in touch</p>
              <h2 className="mt-3 text-[28px] font-medium leading-tight tracking-[-0.03em] md:text-[36px]">Tell us about your brand</h2>
              <p className="mt-2 text-[14px] font-light text-white/50">Most engagements begin within a week of enquiry.</p>
              <LeadForm className="mt-10" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .cs-glow{background:radial-gradient(closest-side,rgba(129,140,248,.22),rgba(129,140,248,.06) 55%,transparent);filter:blur(20px);animation:cs-breathe 9s ease-in-out infinite}
        .cs-grid{background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 50% 45%,#000 20%,transparent 70%);-webkit-mask-image:radial-gradient(ellipse at 50% 45%,#000 20%,transparent 70%)}
        .cs-dot{animation:cs-blink 1.6s ease-in-out infinite}
        .cs-pill{background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.08),0 10px 30px -10px rgba(129,140,248,.35);backdrop-filter:blur(10px)}
        .cs-pill::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(199,210,254,.14) 50%,transparent 70%);transform:translateX(-100%);animation:cs-pill 4s ease-in-out 3.5s infinite}
        @keyframes cs-pill{0%{transform:translateX(-100%)}45%,100%{transform:translateX(100%)}}
        .cs-chrome{background:linear-gradient(100deg,#6b7280 0%,#e5e7eb 22%,#9ca3af 40%,#c7d2fe 55%,#f9fafb 70%,#6b7280 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cs-chrome 7s ease-in-out infinite}
        @keyframes cs-chrome{0%,100%{background-position:0% 0}50%{background-position:100% 0}}
        .cs-marquee{animation:cs-marquee 40s linear infinite}
        @keyframes cs-breathe{0%,100%{opacity:.8;transform:translate(-50%,-50%) scale(1)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}}
        @keyframes cs-blink{0%,100%{opacity:1}50%{opacity:.25}}
        @keyframes cs-marquee{to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion:reduce){.cs *{animation:none!important}}
      `}</style>
    </section>
  );
}

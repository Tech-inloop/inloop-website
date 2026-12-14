"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { MAIN_SERVICES } from "@/data/services";
import { EMAIL, PHONES } from "@/data/team";
import { SOCIALS } from "@/components/layout/socials";

const MENU_LINKS = [
  { name: "Services", path: "/services", dropdown: true },
  { name: "Work", path: "/work" },
  { name: "About", path: "/about" },
  { name: "Insights", path: "/blog" },
  { name: "Careers", path: "/careers" },
];
const PROPOSAL = "/contact#form";

const EASE = [0.16, 1, 0.3, 1];

export function BrandMark({ size = "nav" }) {
  return (
    // The INLOOP wordmark — the same mark the intro loader lands on (data-brand-mark), so the hand-off is seamless
    <span className="flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-brand-mark src="/images/inloop-wordmark.svg" alt="Inloop Media logo" width="640" height="125" className={size === "nav" ? "h-5 w-auto md:h-6" : "h-7 w-auto"} />
    </span>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const lastY = useRef(0);
  const lenis = useLenis();
  const pathname = usePathname();

  // Fresh page: show the bar and make sure the menu is closed
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setHidden(false);
    setIsOpen(false);
    setServicesOpen(false);
  }

  // Floating bar once scrolled; hide while scrolling down, reveal on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > 400 && y > lastY.current + 2);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Freeze the smooth-scrolled page while the menu is open
  useEffect(() => {
    if (!lenis) return;
    if (isOpen) lenis.stop();
    else lenis.start();
  }, [isOpen, lenis]);

  const close = () => {
    setIsOpen(false);
    setServicesOpen(false);
  };

  const floating = scrolled && !isOpen;

  const bar = (n) => {
    const base = "absolute left-1 w-6 h-[2px] transition-all duration-300";
    const color = hover ? "bg-[var(--brand)]" : "bg-white";
    if (n === 1) return `${base} ${color} top-[9px] ${isOpen ? (hover ? "translate-y-[6.5px] rotate-[135deg]" : "translate-y-[6.5px] rotate-45") : hover ? "translate-x-[3px]" : ""}`;
    if (n === 2) return `${base} ${color} top-[15px] ${isOpen ? "opacity-0 rotate-45" : hover ? "-translate-x-[3px]" : ""}`;
    return `${base} ${color} top-[22px] ${isOpen ? (hover ? "-translate-y-[6.5px] rotate-45" : "-translate-y-[6.5px] -rotate-45") : hover ? "translate-x-[3px]" : ""}`;
  };

  return (
    <>
      <header
        style={{ transitionProperty: "width, top, padding, border-radius, background-color, border-color, transform, opacity" }}
        className={`fixed left-1/2 z-[120] flex items-center justify-between duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          floating
            ? "top-3 md:top-6 w-[calc(100%-40px)] md:w-[calc(100%-200px)] max-w-[1560px] rounded-[24px] px-5 py-3 bg-[rgba(20,20,20,0.4)] border border-white/[0.08] backdrop-blur-[16px]"
            : "top-0 w-full px-5 md:px-20 py-5 md:py-[30px] border border-transparent"
        } ${hidden && !isOpen ? "-translate-x-1/2 -translate-y-[150px] opacity-0 pointer-events-none" : "-translate-x-1/2 opacity-100"}`}
      >
        <Link href="/" onClick={close} className="flex items-center gap-5 shrink-0">
          <BrandMark />
        </Link>

        {/* Desktop: every page one click away. The services list opens on hover or keyboard focus. */}
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {MENU_LINKS.map((l) => {
            const here = pathname === l.path || pathname.startsWith(`${l.path}/`);
            const cls = `text-[15px] transition-colors hover:text-[var(--brand)] ${here ? "text-[var(--brand)]" : "text-white"}`;
            if (!l.dropdown) return <Link key={l.name} href={l.path} className={cls}>{l.name}</Link>;
            return (
              <div key={l.name} className="group/menu relative">
                <Link href={l.path} aria-haspopup="true" className={`${cls} flex items-center gap-1.5 py-3`}>
                  {l.name}
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 transition-transform duration-300 group-hover/menu:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg>
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[310px] -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
                  <ul className="list-none rounded-2xl border border-white/12 bg-[#0c0c0f] p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
                    {MAIN_SERVICES.map((sv) => (
                      <li key={sv.slug}>
                        <Link href={`/services/${sv.slug}`} onClick={(e) => e.currentTarget.blur()} className="block rounded-xl px-4 py-2.5 text-[15px] text-white transition-colors hover:bg-white/[0.07] hover:text-[var(--brand)]">{sv.nav}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={PROPOSAL} onClick={close} className="liquid-btn liquid-btn-white hidden sm:inline-flex">
            <span>Get a proposal</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="relative h-8 w-8 cursor-pointer lg:hidden"
          >
            <span className={bar(1)} />
            <span className={bar(2)} />
            <span className={bar(3)} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.5, ease: EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.3, ease: EASE } }}
            className="fixed inset-0 z-[110] bg-[#000000] overflow-y-auto"
            data-lenis-prevent
          >
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-[55%] left-1/2 w-[120vw] h-[40vh] -translate-x-1/2 -translate-y-1/2 -rotate-[10deg] blur-[80px] bg-[radial-gradient(ellipse_at_center,rgba(129,140,248,0.15)_0%,rgba(129,140,248,0)_60%)]" />
            </div>

            <div className="relative min-h-full grid grid-cols-1 md:grid-cols-[1fr_1px_auto] items-center px-6 md:px-[164px] pt-32 pb-16 gap-12 md:gap-0">
              <nav className="flex flex-col gap-4 md:gap-6">
                {MENU_LINKS.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.1 + i * 0.08, ease: EASE } }}
                    exit={{ opacity: 0, y: 20, transition: { duration: 0.3, delay: i * 0.04 } }}
                  >
                    {link.dropdown ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          className="group flex items-start gap-1 text-[40px] md:text-[48px] font-normal leading-[1.1] tracking-[0.5px] text-white hover:text-[var(--brand)] transition-colors cursor-pointer"
                        >
                          {link.name}
                          <span className={`text-[20px] leading-none mt-1 transition-transform duration-300 ${servicesOpen ? "rotate-[135deg]" : "group-hover:rotate-[135deg]"}`}>↗</span>
                        </button>
                        <AnimatePresence initial={false}>
                          {servicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.5, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 pt-5 pb-2 max-w-3xl">
                                {MAIN_SERVICES.map((s) => (
                                  <Link
                                    key={s.slug}
                                    href={`/services/${s.slug}`}
                                    onClick={close}
                                    className="text-[20px] md:text-[24px] font-light leading-[1.2] text-white hover:text-[var(--brand)] transition-colors"
                                  >
                                    {s.nav}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.path}
                        onClick={close}
                        className="inline-block text-[40px] md:text-[48px] font-normal leading-[1.1] tracking-[0.5px] text-white hover:text-[var(--brand)] transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
                <Link href={PROPOSAL} onClick={close} className="liquid-btn liquid-btn-white mt-4"><span>Get a proposal</span></Link>
              </nav>

              <div className="hidden md:block w-px self-stretch bg-white/10 my-10" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.4, ease: EASE } }}
                exit={{ opacity: 0, y: 20, transition: { duration: 0.3, delay: 0.1 } }}
                className="flex flex-col gap-4 md:pl-24"
              >
                <div className="text-[14px] tracking-[0.3px] text-[var(--brand)]">Talk to us</div>
                <a href={`mailto:${EMAIL}`} className="text-[14px] font-light text-white hover:text-[var(--brand)] transition-colors">{EMAIL}</a>
                {PHONES.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="text-[14px] font-light text-white hover:text-[var(--brand)] transition-colors">{p.label}</a>
                ))}
                <span className="text-[14px] font-light text-white">Noida, India</span>
                <div className="flex w-fit border border-[#5b5b5b] mt-4">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 grid place-items-center text-white hover:text-[var(--brand)] transition-colors"
                    >
                      <Icon className="w-[19px] h-[19px]" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

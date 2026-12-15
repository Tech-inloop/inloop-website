// The building blocks shared by the inner pages. Plain HTML first: everything is in the page for search engines.
import Link from "next/link";
import { Kicker } from "@/components/gs/Type";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";

export const H2 = "max-w-[1000px] text-[34px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.02em] text-white";
const BODY = "text-[17px] md:text-[18px] font-light leading-[1.6] text-white/80";

export function Section({ kicker, title, id, children, className = "" }) {
  return (
    <section id={id} className={`bg-[#000000] py-16 md:py-20 ${className}`}>
      <div className="gs-wrap-64">
        {kicker && <Kicker size="sm" className="mb-4">{kicker}</Kicker>}
        {title && <RevealLines lines={[title]} className={H2} />}
        {children}
      </div>
    </section>
  );
}

/** Page top without a film: kicker, H1, intro, buttons. */
export function PageHead({ kicker, h1, sub, children, actions }) {
  return (
    <section className="relative overflow-hidden bg-[#000000] pt-[150px] md:pt-[190px] pb-12 md:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[40%] h-[120%] w-[70%] bg-[radial-gradient(closest-side,rgba(129,140,248,0.22),transparent)]" />
      <div className="gs-wrap-64 relative">
        {kicker && <Kicker size="sm">{kicker}</Kicker>}
        <RevealLines as="h1" lines={[h1]} className="mt-4 max-w-[1100px] text-[40px] md:text-[76px] font-medium leading-[1.04] tracking-[-0.03em] text-white" />
        <FadeUp delay={0.2} className="mt-8 flex max-w-[760px] flex-col gap-5">
          {sub && <p className="text-[20px] md:text-[26px] font-light leading-[1.4] text-white">{sub}</p>}
          {children}
        </FadeUp>
        {actions && <FadeUp delay={0.3} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">{actions}</FadeUp>}
      </div>
    </section>
  );
}

export const P = ({ children, className = "" }) => <p className={`${BODY} ${className}`}>{children}</p>;

/** A white button; ArrowLink is the quiet text link next to it. */
export function Button({ href, children }) {
  return <SmartLink href={href} className="liquid-btn liquid-btn-white"><span>{children}</span></SmartLink>;
}
export function ArrowLink({ href, children, className = "" }) {
  return <SmartLink href={href} className={`arrow-link ${className}`}>{children} <span aria-hidden="true">→</span></SmartLink>;
}
function SmartLink({ href, ...props }) {
  if (/^(tel:|mailto:|#)/.test(href)) return <a href={href} {...props} />;
  if (/^http/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  return <Link href={href} {...props} />;
}

/** Numbered cards in a hairline grid: what's included in a service. */
export function CardGrid({ items, numbered = true, cols = "sm:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={`mt-12 grid grid-cols-1 gap-x-10 gap-y-12 ${cols}`}>
      {items.map((it, i) => (
        <FadeUp key={it.t} delay={(i % 3) * 0.08} className="border-t border-white/20 pt-6">
          {numbered && <div className="text-[14px] font-light tabular-nums text-[var(--brand)]">{String(i + 1).padStart(2, "0")}</div>}
          <h3 className="mt-3 text-[23px] md:text-[26px] font-medium leading-[1.2] text-white">{it.t}</h3>
          <P className="mt-3">{it.d}</P>
          {it.href && <ArrowLink href={it.href} className="mt-5">{it.cta}</ArrowLink>}
        </FadeUp>
      ))}
    </div>
  );
}

/** Process steps, one per row with a big number. h = heading level text style stays the same. */
// Step card colours, the same set as the homepage service strips: [background, text]
const STEP_TONES = [["#ece7df", "#0e0e10"], ["#f4b9c7", "#0e0e10"], ["#818cf8", "#0e0e10"], ["#d8412f", "#fff"], ["#2a25c9", "#fff"], ["#19191c", "#fff"]];

/** Numbered steps as a staircase: each card stands a little taller than the one before, so the process reads as climbing. */
export function Steps({ items, headings = false }) {
  const T = headings ? "h3" : "strong";
  const n = items.length;
  return (
    <ol className="mt-12 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:items-end lg:gap-3 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]" style={{ "--n": n }}>
      {items.map((s, i) => {
        const [bg, ink] = STEP_TONES[i % STEP_TONES.length];
        return (
          <li key={s.t || s.d} className="contents">
            <FadeUp delay={i * 0.08} className="h-full lg:h-auto">
              <div
                style={{ background: bg, color: ink, "--h": `${300 + (i * 220) / Math.max(1, n - 1)}px` }}
                className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[22px] p-6 lg:h-(--h) lg:min-h-0 lg:p-7"
              >
                <div className="flex items-start justify-between">
                  <span aria-hidden="true" className="text-[64px] font-medium leading-[0.8] tracking-[-0.06em] lg:text-[clamp(56px,5.5vw,96px)]">{String(i + 1).padStart(2, "0")}</span>
                  {i < n - 1 && <span aria-hidden="true" className="mt-1 text-[22px] leading-none opacity-60">↗</span>}
                </div>
                <div className="mt-8">
                  {s.t && <T className="block text-[26px] font-medium leading-none tracking-[-0.04em] lg:text-[30px]">{s.t}</T>}
                  <p className={`text-[15px] leading-[1.5] opacity-85 ${s.t ? "mt-3" : "text-[17px]"}`}>{s.d}</p>
                </div>
              </div>
            </FadeUp>
          </li>
        );
      })}
    </ol>
  );
}

/** Examples as coloured cards. */
export function Examples({ items }) {
  return (
    <ul className="mt-12 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {items.map((x, i) => {
        const [bg, ink] = STEP_TONES[i % STEP_TONES.length];
        return (
          <li key={x.t || x.d} className="contents">
            <FadeUp delay={(i % 3) * 0.08}>
              <div
                style={{ background: bg, color: ink }}
                className="flex h-full min-h-[240px] flex-col justify-between rounded-[22px] p-7 lg:min-h-[280px] lg:p-8"
              >
                <span className="text-[13px] uppercase tracking-[0.14em] opacity-60">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                <div className="mt-10">
                  {x.t && <h3 className="text-[28px] font-medium leading-[1] tracking-[-0.04em] lg:text-[34px]">{x.t}</h3>}
                  <p className="mt-3 text-[15px] leading-[1.5] opacity-85 lg:text-[16px]">{x.d}</p>
                </div>
              </div>
            </FadeUp>
          </li>
        );
      })}
    </ul>
  );
}

/** A table shown as cards: the first column names each card (on a coloured band), the other columns become numbered frames, like a storyboard. */
export function TableCards({ head, rows }) {
  return (
    <ul className="mt-12 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
      {rows.map((r, i) => {
        const [bg, ink] = STEP_TONES[i % STEP_TONES.length];
        return (
          <li key={r.join("|")} className="contents">
            <FadeUp delay={(i % 3) * 0.08}>
              <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0d0d10]">
                <div style={{ background: bg, color: ink }} className="px-7 pb-6 pt-7">
                  <span className="text-[12px] uppercase tracking-[0.14em] opacity-60">{head[0]}</span>
                  <h3 className="mt-2 text-[26px] font-medium leading-none tracking-[-0.04em] lg:text-[30px]">{r[0]}</h3>
                </div>
                <ol className="flex flex-1 list-none flex-col p-0">
                  {r.slice(1).map((c, j) => (
                    <li key={j} className="flex gap-4 border-t border-white/10 px-7 py-5 first:border-t-0">
                      <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 text-[12px] text-white/70">{j + 1}</span>
                      <span>
                        <span className="block text-[12px] uppercase tracking-[0.14em] text-[var(--brand)]">{head[j + 1]}</span>
                        <span className={`mt-1 block leading-[1.4] text-white ${j === 0 ? "text-[19px] font-medium" : "text-[16px] font-light text-white/85"}`}>{c}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeUp>
          </li>
        );
      })}
    </ul>
  );
}

/** "Term: explanation" bullets. */
export function Points({ items }) {
  return (
    <ul className="mt-10 grid list-none gap-x-14 gap-y-0 border-b border-white/15 p-0">
      {items.map((it) => {
        const o = typeof it === "string" ? { d: it } : it;
        return (
          <li key={o.t || o.d} className="border-t border-white/15 py-5 md:grid md:grid-cols-[340px_1fr_auto] md:items-baseline md:gap-10">
            {o.t && <h3 className="text-[20px] md:text-[22px] font-medium leading-[1.3] text-white">{o.t}</h3>}
            <P className={o.t ? "mt-1 md:mt-0" : "md:col-span-3 !text-white md:!text-[22px]"}>{o.d}</P>
            {o.href && <ArrowLink href={o.href} className="mt-3 md:mt-0">{o.cta || "Explore"}</ArrowLink>}
          </li>
        );
      })}
    </ul>
  );
}

/** Questions and answers: the answers are always in the HTML, the browser folds them. */
export function Faq({ title, items, id = "faq", wrap = "gs-wrap-64" }) {
  return (
    <section id={id} className="bg-[#000000] py-16 md:py-20">
      <div className={`${wrap} grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-24`}>
        <RevealLines lines={[title]} className="text-[34px] md:text-[48px] font-medium leading-[1.08] tracking-[-0.02em] text-white" />
        <div className="border-t border-white/15">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className="gs-details group border-b border-white/15">
              <summary className="flex cursor-pointer list-none items-start gap-6 py-6">
                <h3 className="flex-1 text-[19px] md:text-[21px] font-normal leading-[1.45] text-white transition-colors group-open:text-[var(--brand)]">{f.q}</h3>
                <span aria-hidden="true" className="text-[26px] leading-none text-[var(--brand)] transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <P className="max-w-[760px] pb-7">{f.a}</P>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A list of plain names: industries, areas, related services. */
export function Chips({ items }) {
  const cls = "inline-block rounded-full border border-white/25 px-5 py-2.5 text-[15px] md:text-[17px] text-white";
  return (
    <ul className="mt-8 flex list-none flex-wrap gap-3 p-0">
      {items.map((it) => (
        <li key={it.label || it}>
          {it.href ? <Link href={it.href} className={`${cls} transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]`}>{it.label}</Link> : <span className={cls}>{it}</span>}
        </li>
      ))}
    </ul>
  );
}

/** A table that scrolls sideways on a phone. */
export function Table({ head, rows, className = "" }) {
  return (
    <div className={`overflow-x-auto ${className}`} data-lenis-prevent-horizontal>
      <table className="w-full min-w-[620px] border-collapse text-left text-[15px] md:text-[16px]">
        <thead>
          <tr>{head.map((h, i) => <th key={i} scope="col" className="border-b border-white/30 py-3 pr-6 align-bottom font-medium text-[var(--brand)]">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>
              {r.map((c, i) => <td key={i} className={`border-b border-white/12 py-4 pr-6 align-top leading-[1.5] ${i ? "font-light text-white/80" : "text-white"}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The closing line of a page: heading, a sentence, a button. */
export function Closing({ title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-[#000000] py-24 md:py-32 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(60%_70%_at_50%_110%,rgba(129,140,248,0.28),transparent)]" />
      <div className="gs-wrap-64 relative flex flex-col items-center">
        <RevealLines lines={[title]} className={`${H2} mx-auto`} />
        {text && <P className="mt-5 max-w-[640px]">{text}</P>}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">{children}</div>
      </div>
    </section>
  );
}

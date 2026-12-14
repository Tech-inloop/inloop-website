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
export function Steps({ items, headings = false }) {
  const T = headings ? "h3" : "strong";
  return (
    <ol className="mt-12 list-none border-b border-white/15 p-0">
      {items.map((s, i) => (
        <li key={s.t || s.d} className="border-t border-white/15">
          <FadeUp className="grid grid-cols-[56px_1fr] items-baseline gap-x-4 py-7 md:grid-cols-[120px_320px_1fr] md:gap-x-10 md:py-9">
            <span aria-hidden="true" className="text-[30px] md:text-[44px] font-light leading-none text-[var(--brand)]">{i + 1}</span>
            {s.t && <T className="block text-[22px] md:text-[28px] font-medium leading-[1.2] text-white">{s.t}</T>}
            <P className={s.t ? "col-start-2 mt-2 md:col-start-3 md:mt-0" : "col-start-2 md:col-span-2 !text-white"}>{s.d}</P>
          </FadeUp>
        </li>
      ))}
    </ol>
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

import CaseVisual from "@/components/gs/CaseVisual";
import Media from "@/components/gs/Media";
import { Kicker } from "@/components/gs/Type";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";
import { Button, CardGrid, Chips, Closing, P, Section } from "@/components/gs/Blocks";
import { getCaseStudy } from "@/data/caseStudies";
import { getService } from "@/data/services";

const upper = (t) => t.charAt(0).toUpperCase() + t.slice(1);

function Row({ title, children }) {
  return (
    <FadeUp className="grid grid-cols-1 gap-4 border-t border-white/15 py-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
      <h2 className="text-[28px] md:text-[38px] font-medium leading-[1.1] tracking-[-0.02em] text-white">{title}</h2>
      <P className="max-w-[820px] md:!text-[20px]">{children}</P>
    </FadeUp>
  );
}

export default function CaseStudyClient({ slug }) {
  const c = getCaseStudy(slug);
  return (
    <>
      <section className="relative overflow-hidden bg-[#000000] pb-14 pt-[140px] md:pt-[180px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[30%] h-[110%] w-[70%] bg-[radial-gradient(closest-side,rgba(129,140,248,0.22),transparent)]" />
        <div className="gs-wrap-64 relative">
          <Kicker size="sm">{c.category}</Kicker>
          <RevealLines as="h1" lines={[c.h1]} className="mt-4 max-w-[1150px] text-[38px] md:text-[72px] font-medium leading-[1.05] tracking-[-0.03em] text-white" />
          <ul className="mt-12 grid list-none grid-cols-1 border-y border-white/20 p-0 md:grid-cols-3">
            {c.strip.map((x) => (
              <li key={x} className="border-b border-white/15 py-6 text-[20px] md:text-[24px] font-medium leading-[1.3] text-white last:border-b-0 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#000000]">
        <div className="gs-wrap-64 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden"><CaseVisual c={c} /></div>
          <div className="relative aspect-[4/3] overflow-hidden bg-[#111]"><Media src={c.media} /></div>
        </div>
      </section>

      <Section>
        <Row title="Overview">{c.overview}</Row>
        <Row title="The challenge">{c.challenge}</Row>
        <Row title="The goal">{c.goal}</Row>
      </Section>

      <Section title="What we did" className="!pt-0">
        <CardGrid items={c.did} cols={c.did.length === 2 ? "md:grid-cols-2" : undefined} />
      </Section>

      <Section title="Results">
        <ul className="mt-10 list-none border-b border-white/15 p-0">
          {c.results.map((r) => (
            <li key={r} className="border-t border-white/15 py-6 text-[22px] md:text-[32px] font-medium leading-[1.25] tracking-[-0.01em] text-white">{r}</li>
          ))}
        </ul>
        <dl className="mt-10 flex flex-col gap-3 text-[17px] md:text-[18px]">
          <div><dt className="inline text-[var(--brand)]">Scope: </dt><dd className="inline font-light text-white/85">{upper(c.scope)}</dd></div>
          <div><dt className="inline text-[var(--brand)]">Timeline: </dt><dd className="inline font-light text-white/85">{upper(c.timeline)}</dd></div>
        </dl>
      </Section>

      <Closing title={c.cta.h}>
        <Button href="/contact#form">{c.cta.label}</Button>
      </Closing>

      <Section kicker="Related" className="!pt-0 md:!pt-0">
        <Chips items={c.related.map((r) => ({ label: getService(r).nav, href: `/services/${r}` }))} />
      </Section>
    </>
  );
}

import CTA from "@/components/CTA";
import CaseVisual from "@/components/gs/CaseVisual";
import WebsiteCards from "@/components/WebsiteCards";
import { ServiceScene } from "@/components/ServiceCards";
import { Kicker } from "@/components/gs/Type";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";
import { ArrowLink, Button, CardGrid, Chips, Examples, Faq, H2, P, Points, Section, Steps, TableCards } from "@/components/gs/Blocks";
import { getService } from "@/data/services";
import { getCaseStudy } from "@/data/caseStudies";

function Hero({ s }) {
  return (
    <section className="relative overflow-hidden bg-[#000000] pb-16 pt-[130px] md:pb-20 lg:pt-[160px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[40%] h-[120%] w-[70%] bg-[radial-gradient(closest-side,rgba(129,140,248,0.18),transparent)]" />
      <div className="gs-wrap-64 relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
        <Kicker size="sm">{s.kicker}</Kicker>
        <RevealLines as="h1" lines={[s.h1]} className="mt-5 max-w-[960px] text-[40px] md:text-[64px] font-medium leading-[1.04] tracking-[-0.03em] text-white" />
        <FadeUp delay={0.25}>
          <p className="mt-7 max-w-[640px] text-[17px] md:text-[19px] font-light leading-[1.55] text-white/85">{s.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href="#contact">{s.cta}</Button>
            <ArrowLink href={s.link.href}>{s.link.label}</ArrowLink>
          </div>
        </FadeUp>
        </div>
        <FadeUp delay={0.15}>
          <ServiceScene href={`/services/${s.slug}`} className="aspect-[4/3.4] w-full rounded-[22px]" />
        </FadeUp>
      </div>
    </section>
  );
}

/** One case study that matches this service: its number on the left, the story on the right. */
function Result({ slug, title, text, link }) {
  return (
    <div className="grid grid-cols-1 overflow-hidden border border-white/20 lg:grid-cols-2">
      <div className="relative min-h-[260px] overflow-hidden lg:min-h-[360px]"><CaseVisual c={getCaseStudy(slug)} /></div>
      <div className="flex flex-col justify-center p-7 md:p-12">
        {title && <h3 className="mb-3 text-[26px] md:text-[32px] font-medium leading-[1.15] text-white">{title}</h3>}
        <P>{text}</P>
        <ArrowLink href={link.href} className="mt-7">{link.label}</ArrowLink>
      </div>
    </div>
  );
}

const upper = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export default function ServiceDetailClient({ slug }) {
  const s = getService(slug);
  return (
    <>
      <Hero s={s} />

      {s.services && (
        <Section kicker="What's included" title={s.services.h}>
          <CardGrid items={s.services.items} />
        </Section>
      )}

      {s.approach && (
        <section className="relative overflow-hidden bg-[#000000] py-16 md:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_85%_40%,rgba(129,140,248,0.2),transparent)]" />
          <div className="gs-wrap-64 relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-24">
            <div>
              <Kicker size="sm" className="mb-4">{s.approach.kicker}</Kicker>
              <RevealLines lines={[s.approach.h]} className={H2} />
            </div>
            <FadeUp delay={0.15} className="flex flex-col gap-6 lg:pt-10">
              {s.approach.p.map((t) => <P key={t} className="md:!text-[21px]">{t}</P>)}
            </FadeUp>
          </div>
        </section>
      )}

      {s.process && (
        <Section kicker="Process" title={s.process.h}>
          <Steps items={s.process.steps.map((x) => ({ ...x, d: upper(x.d) }))} headings />
        </Section>
      )}

      {s.examples && (
        <Section kicker="Examples" title={s.examples.h}>
          <Examples items={s.examples.items.map((x) => ({ ...x, d: upper(x.d) }))} />
        </Section>
      )}

      {s.table && (
        <Section kicker={s.table.kicker} title={s.table.h}>
          <TableCards head={s.table.head} rows={s.table.rows} />
        </Section>
      )}

      {s.portfolio && (
        <Section id="websites" kicker="Portfolio" title="Websites and online stores we've built">
          <WebsiteCards />
        </Section>
      )}

      {s.results && (
        <Section kicker="Results" title={s.results.h}>
          <div className="mt-12 flex flex-col gap-6">
            {s.results.items
              ? s.results.items.map((r) => <Result key={r.t} slug={r.caseSlug} title={r.t} text={upper(r.d)} link={r.link} />)
              : <Result slug={s.results.caseSlug} text={s.results.p} link={s.results.link} />}
          </div>
        </Section>
      )}

      {s.fit && (
        <Section kicker="Who it's for" title={s.fit.h}>
          <Points items={s.fit.items} />
        </Section>
      )}

      {s.pricing && (
        <Section kicker="Investment" title={s.pricing.h}>
          <P className="mt-8 max-w-[820px]">{s.pricing.p}</P>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {s.pricing.tiers.map(([t, d]) => (
              <div key={t} className="border border-white/20 p-7">
                <h3 className="text-[26px] font-medium text-white">{t}</h3>
                <P className="mt-2">{d}</P>
              </div>
            ))}
          </div>
        </Section>
      )}

      {s.faqs && <Faq title={s.faqTitle} items={s.faqs} />}

      <Section kicker="Related services" className="!pb-0">
        <Chips items={s.related.map((r) => ({ label: getService(r).nav, href: `/services/${r}` }))} />
      </Section>

      <CTA />
    </>
  );
}

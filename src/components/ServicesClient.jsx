import { ArrowLink, Button, Closing, P, PageHead, Section } from "@/components/gs/Blocks";
import { FadeUp } from "@/components/home/SectionHead";
import { MAIN_SERVICES } from "@/data/services";

const GROUPS = [...new Set(MAIN_SERVICES.map((s) => s.group))];
const upper = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export default function ServicesClient() {
  return (
    <>
      <PageHead h1="Digital marketing services that work as one system">
        <P>
          Inloop Media brings strategy, creative, tech and growth under one roof for brands across India. Each service below works on its own, but works best together, because one team owns the plan and the results.
        </P>
      </PageHead>

      {GROUPS.map((g) => (
        <Section key={g} className="!py-8 md:!py-10">
          <div className="grid grid-cols-1 gap-6 border-t border-white/20 pt-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
            <h2 className="text-[30px] md:text-[40px] font-medium leading-[1.1] tracking-[-0.02em] text-white">{g}</h2>
            <div className="flex flex-col gap-10">
              {MAIN_SERVICES.filter((s) => s.group === g).map((s) => (
                <FadeUp key={s.slug} className="border-b border-white/10 pb-10 last:border-0 last:pb-4">
                  <h3 className="text-[23px] md:text-[28px] font-medium leading-[1.2] text-white">{s.hub.t}</h3>
                  <P className="mt-2">{upper(s.hub.d)}</P>
                  <ArrowLink href={`/services/${s.slug}`} className="mt-5">{s.hub.cta}</ArrowLink>
                </FadeUp>
              ))}
            </div>
          </div>
        </Section>
      ))}

      <Closing title="Not sure where to start?" text="Tell us your goal. After a 48-hour deep dive, we'll recommend the mix of services that gets you there fastest.">
        <Button href="/contact#form">Get a recommendation</Button>
      </Closing>
    </>
  );
}

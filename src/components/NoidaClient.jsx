import CTA from "@/components/CTA";
import { ArrowLink, Button, CardGrid, Chips, Faq, P, PageHead, Points, Section, Steps } from "@/components/gs/Blocks";
import { NOIDA } from "@/data/noida";
import { EMAIL, PHONES } from "@/data/team";
import { ADDRESS, DIRECTIONS, GOOGLE_PROFILE, MAP_EMBED, OFFICE_HOURS } from "@/data/site";

const upper = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const lift = (items) => items.map((x) => ({ ...x, d: upper(x.d) }));

export default function NoidaClient() {
  const [phone] = PHONES;
  return (
    <>
      <PageHead
        kicker="Based in Noida, working across Delhi NCR and India"
        h1="Digital marketing agency in Noida for brands that want to grow"
        actions={
          <>
            <Button href="#contact">Book a meeting in Noida</Button>
            <ArrowLink href={`tel:${phone.tel}`}>Call {phone.label}</ArrowLink>
          </>
        }
      >
        <P>
          Inloop Media is a creative and digital marketing agency based in Noida, Uttar Pradesh. We help Noida and Delhi NCR brands grow with branding, social media marketing, content, websites, SEO and performance marketing, all from one senior-led team you can meet in person.
        </P>
      </PageHead>

      <Section kicker="Why a local partner" title="Why brands in Noida choose Inloop Media">
        <Points items={lift(NOIDA.why)} />
      </Section>

      <Section kicker="Services" title="Digital marketing services in Noida">
        <CardGrid items={lift(NOIDA.services).map((s) => ({ ...s, cta: "See the service" }))} numbered={false} />
      </Section>

      <Section kicker="Who we work with" title="Industries we serve in Noida and Delhi NCR">
        <P className="mt-7 max-w-[820px]">
          Noida is home to startups, IT and SaaS companies, D2C brands, real estate developers and professional services firms. We have grown brands in mobile apps, fashion, FMCG health, SaaS, D2C, professional services and real estate.
        </P>
      </Section>

      <Section title="Areas we serve">
        <Chips items={NOIDA.areas} />
        <P className="mt-6">Plus brands across India and abroad, working remotely.</P>
      </Section>

      <Section kicker="Process" title="How we start">
        <Steps items={lift(NOIDA.steps)} />
      </Section>

      <Faq title="FAQs about hiring a digital marketing agency in Noida" items={NOIDA.faqs} />

      <Section id="visit" title="Visit Inloop Media in Noida">
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
          <address className="flex flex-col gap-4 text-[18px] font-light not-italic leading-[1.6] text-white">
            <p>{ADDRESS.line}{ADDRESS.pin && ` ${ADDRESS.pin}`}</p>
            <a href={`tel:${phone.tel}`} className="hover:text-[var(--brand)]">{phone.label}</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-[var(--brand)]">{EMAIL}</a>
            {OFFICE_HOURS && <p>Office hours: {OFFICE_HOURS}</p>}
            <ArrowLink href={DIRECTIONS} className="mt-3">Get directions</ArrowLink>
            {GOOGLE_PROFILE && <ArrowLink href={GOOGLE_PROFILE}>See us on Google</ArrowLink>}
          </address>
          <iframe src={MAP_EMBED} title="Map of the Inloop Media office in Noida" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full rounded-[14px] border border-white/15" />
        </div>
      </Section>

      <CTA />
    </>
  );
}

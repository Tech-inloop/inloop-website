import CTA from "@/components/CTA";
import { ArrowLink, P, PageHead, Section, Steps } from "@/components/gs/Blocks";
import { FadeUp } from "@/components/home/SectionHead";
import { EMAIL, PHONES, INSTAGRAM } from "@/data/team";
import { ADDRESS, DIRECTIONS } from "@/data/site";

const WAYS = [
  { h: "Email", v: [{ t: EMAIL, href: `mailto:${EMAIL}` }], cta: "Write to us", href: `mailto:${EMAIL}` },
  { h: "Phone", v: PHONES.map((p) => ({ t: p.label, href: `tel:${p.tel}` })), cta: "Call us", href: `tel:${PHONES[0].tel}` },
  { h: "Instagram", v: [{ t: "@inloop.media", href: INSTAGRAM }], cta: "Message us", href: INSTAGRAM },
  { h: "Office", v: [{ t: ADDRESS.line, href: DIRECTIONS }], cta: "Get directions", href: DIRECTIONS },
];

const NEXT = [
  { d: "We reply and book a short intro call." },
  { d: "We run a 48-hour deep dive into your brand, numbers and competitors." },
  { d: "We share a channel plan with targets, budgets and creative angles." },
  { d: "Most engagements kick off within a week." },
];

export default function ContactClient() {
  return (
    <>
      <PageHead h1="Contact Inloop Media, a digital marketing agency in India" sub="You don't need all the answers before you begin.">
        <P>Early conversations make better growth plans. Tell us about your brand, and we&apos;ll tell you exactly how we&apos;d grow it. Most engagements begin within a week of enquiry.</P>
      </PageHead>

      <CTA id="form" />

      <Section title="Other ways to reach us">
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {WAYS.map((w, i) => (
            <FadeUp key={w.h} delay={i * 0.06} className="flex flex-col rounded-[14px] border border-white/20 p-7">
              <h3 className="text-[24px] font-medium text-white">{w.h}</h3>
              <div className="mt-3 flex flex-1 flex-col gap-1">
                {w.v.map((v) => (
                  <a key={v.t} href={v.href} target={v.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="break-words text-[16px] font-light leading-[1.5] text-white/80 transition-colors hover:text-white">{v.t}</a>
                ))}
              </div>
              <ArrowLink href={w.href} className="mt-6">{w.cta}</ArrowLink>
            </FadeUp>
          ))}
        </div>
      </Section>

      <Section title="What happens after you get in touch">
        <Steps items={NEXT} />
      </Section>
    </>
  );
}

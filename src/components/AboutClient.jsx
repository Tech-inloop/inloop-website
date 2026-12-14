import Media from "@/components/gs/Media";
import { sizeOf } from "@/lib/media";
import { ArrowLink, Button, Closing, H2, P, PageHead, Section, Steps } from "@/components/gs/Blocks";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";
import { FOUNDERS, TEAM, COMPANY_LINKEDIN, altOf } from "@/data/team";

const STEPS = [
  { t: "Discover", d: "We learn your vision, numbers, audience and competitors. A 48-hour deep dive shows what works today and where the biggest opportunity sits." },
  { t: "Strategy", d: "Our strategists read the data, find the opportunity and set direction: a channel plan with clear targets, budgets and creative angles to test." },
  { t: "Create", d: "Our creators produce and test content, video, design and ads at scale, all held to your brand." },
  { t: "Launch", d: "One team ships creative, campaigns, landing pages and tracking, fast. No hand-offs and no gaps between agencies." },
  { t: "Optimise", d: "Our optimisers watch performance live and refine targeting, budgets and creative every week, with transparent reporting." },
  { t: "Scale", d: "We double down on what converts, so growth compounds instead of spiking." },
];

const FACTS = [
  { value: "25+", text: "brands grown across India and global markets" },
  { value: "AMS Group", text: "heritage, backed by a diversified business group" },
  { value: "4", text: "disciplines, one team: strategy, creative, performance and technology" },
];

// The founders share one photo; each card frames one person from it
// FOUNDERS order: Sarthak (standing, right of the photo), Mayank (seated, left of the photo)
const FOUNDER_CROPS = [
  { scale: "w-[190%] max-w-none", pos: "left-[-82%] top-[-2%]" },
  { scale: "w-[190%] max-w-none", pos: "left-[-26%] top-[-54%]" },
];

function Person({ p, children, delay }) {
  return (
    <FadeUp delay={delay} className="group w-full max-w-[360px]">
      <div className="relative aspect-square w-full overflow-hidden bg-[#111]">{children}</div>
      <h3 className="mt-6 text-[22px] font-medium leading-[1.2] text-white">{p.name}</h3>
      <p className="mt-1.5 text-[15px] text-[var(--brand)]">{p.role}</p>
      <p className="mt-4 text-[16px] font-light leading-[1.6] text-white/80">{p.bio}</p>
      <ArrowLink href={p.linkedin || COMPANY_LINKEDIN} className="mt-5">LinkedIn</ArrowLink>
    </FadeUp>
  );
}

export default function AboutClient() {
  return (
    <>
      <PageHead kicker="About Inloop Media" h1="A growth marketing agency in India where creativity leads" sub="Your creative brand and growth partner." />

      <Section id="who-we-are">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-24">
          <RevealLines lines={["Who we are"]} className={H2} />
          <FadeUp className="flex max-w-[860px] flex-col gap-6">
            <p className="text-[22px] md:text-[28px] font-light leading-[1.4] text-white">
              Inloop Media is a full-service brand growth agency based in <a href="/digital-marketing-agency-noida" className="underline decoration-white/30 underline-offset-[6px] hover:text-[var(--brand)]">Noida, India</a>. We work with brands that treat marketing as a strategic lever, not a cost line. Human creativity leads every decision, and every result is measured.
            </p>
            <P>As part of AMS Group, Inloop brings the backing of a diversified business group to every brand it grows. Senior operators lead every engagement across strategy, creative, performance and technology. There are no extra layers between the people thinking and the people doing.</P>
            <P>From the outside, marketing looks like creatives, ads and campaigns. Sustainable growth comes from how content, distribution, data and execution work together. That is why our work starts with systems.</P>
            <P className="!text-white">We believe growth compounds when it is engineered, not improvised. When strategy, creative and performance line up, the brand compounds. When they don&apos;t, even strong campaigns fall apart.</P>
          </FadeUp>
        </div>
        <ul className="mt-20 grid list-none grid-cols-1 border-y border-white/20 p-0 md:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.value} className="border-b border-white/15 py-8 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <span className="block text-[42px] md:text-[56px] font-light leading-none tracking-[-0.03em] text-white">{f.value}</span>
              <span className="mt-4 block max-w-[300px] text-[16px] font-light leading-[1.5] text-white/80">{f.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how-we-work" title="How we work: our six-step growth process">
        <Steps items={STEPS} headings />
      </Section>

      <Section title="Our founders">
        <div className="mt-12 flex flex-wrap gap-x-16 gap-y-14">
          {FOUNDERS.map((f, i) => (
            <Person key={f.name} p={f} delay={i * 0.1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/team/founders.webp" alt={altOf(f)} {...sizeOf("/images/team/founders.webp")} loading="lazy" className={`absolute h-auto ${FOUNDER_CROPS[i].scale} ${FOUNDER_CROPS[i].pos} transition-transform duration-[1.2s] group-hover:scale-[1.04]`} />
            </Person>
          ))}
        </div>
      </Section>

      <Section id="team" title="The Inloop team">
        <div className="mt-12 flex flex-wrap gap-x-16 gap-y-14">
          {TEAM.map((m, i) => (
            <Person key={m.name} p={m} delay={i * 0.1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.photo} alt={altOf(m)} {...sizeOf(m.photo)} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
            </Person>
          ))}
        </div>
      </Section>

      <section className="relative h-[60svh] overflow-hidden md:h-[85svh]"><Media src="/videos/ams-team-film.mp4" /></section>

      <Closing title="Want a growth partner, not another vendor?" text="Tell us about your brand. We'll share how we'd grow it within a week.">
        <Button href="/contact#form">Get a proposal</Button>
        <ArrowLink href="/work">See our work</ArrowLink>
      </Closing>
    </>
  );
}

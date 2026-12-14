import Link from "next/link";
import Media from "@/components/gs/Media";
import { ArrowLink, H2, P, Section, Steps } from "@/components/gs/Blocks";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ROLES, HIRING_STEPS } from "@/data/careers";
import { EMAIL, COMPANY_LINKEDIN } from "@/data/team";

const upper = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export const applyHref = (r) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${r.title}`)}`;

/** Everything about a role: used on the careers list and on the role's own page. */
export function RoleDetails({ r }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-20">
        {[["Responsibilities", r.responsibilities], ["Requirements", r.requirements]].map(([h, list]) => (
          <div key={h}>
            <h4 className="text-[20px] font-medium text-white">{h}</h4>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5">
              {list.map((li) => <li key={li} className="text-[16px] font-light leading-[1.55] text-white/85">{li}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-8 text-[16px] text-white/85"><span className="text-[var(--brand)]">Tools: </span>{r.skills.join(", ")}.</p>
    </>
  );
}

export default function CareersClient() {
  return (
    <>
      <section className="relative flex min-h-[85svh] items-end overflow-hidden bg-[#000000] pb-14 pt-[140px]">
        <div className="absolute inset-0"><Media src="/videos/ai-fashion.mp4" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black/60 to-black/50" />
        <div className="gs-wrap-64 relative">
          <RevealLines as="h1" lines={["Marketing and creative jobs in Noida at Inloop Media"]} className="max-w-[1050px] text-[40px] md:text-[72px] font-medium leading-[1.04] tracking-[-0.03em] text-white" />
          <FadeUp delay={0.2}>
            <p className="mt-6 text-[20px] md:text-[26px] font-light leading-[1.4] text-white">Do the best work of your career, in the loop.</p>
            <P className="mt-4 max-w-[720px]">We&apos;re a lean, senior-led team building growth for ambitious brands, with craft and taste in every decision. Based in Noida, remote-friendly.</P>
          </FadeUp>
        </div>
      </section>

      <Section id="open-positions" title="Open positions">
        <div className="mt-12 border-t border-white/30">
          {ROLES.map((r, i) => (
            <FadeUp key={r.slug} className="border-b border-white/20 py-10">
              <h3 className="text-[26px] md:text-[34px] font-medium leading-[1.15] tracking-[-0.01em] text-white">
                <Link href={`/careers/${r.slug}`} className="transition-colors hover:text-[var(--brand)]">{r.title}, Noida ({r.mode})</Link>
              </h3>
              <P className="mt-3 max-w-[820px]">{r.experience} {r.summary}</P>
              <details open={i === 0} className="gs-details group mt-5">
                <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-[16px] text-[var(--brand)]">
                  Responsibilities and requirements
                  <span aria-hidden="true" className="text-[22px] leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="pb-2 pt-8"><RoleDetails r={r} /></div>
              </details>
              <a href={applyHref(r)} aria-label={`Apply now: ${r.title}`} className="liquid-btn liquid-btn-white mt-7"><span>Apply now</span></a>
            </FadeUp>
          ))}
        </div>
        <FadeUp className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <p className="text-[20px] md:text-[22px] text-white">Don&apos;t see your role? Pitch yourself anyway. We read every message.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <ArrowLink href={`mailto:${EMAIL}?subject=${encodeURIComponent("Pitch: Inloop Media")}`}>Pitch yourself</ArrowLink>
            <ArrowLink href={COMPANY_LINKEDIN}>Openings on LinkedIn</ArrowLink>
          </div>
        </FadeUp>
      </Section>

      <Section title="Our hiring process: four steps, no black holes">
        <Steps items={HIRING_STEPS.map((x) => ({ ...x, d: upper(x.d) }))} />
      </Section>
    </>
  );
}

/** One role on its own page. */
export function RolePage({ r }) {
  return (
    <section className="bg-[#000000] pb-24 pt-[150px] md:pt-[190px]">
      <div className="gs-wrap-64">
        <Link href="/careers#open-positions" className="text-[15px] text-white/70 transition-colors hover:text-[var(--brand)]">← All open positions</Link>
        <h1 className={`mt-8 ${H2} md:!text-[72px]`}>{r.title}</h1>
        <p className="mt-5 text-[18px] text-[var(--brand)]">Noida ({r.mode})</p>
        <P className="mt-6 max-w-[760px] md:!text-[21px]">{r.experience} {r.summary}</P>
        <a href={applyHref(r)} className="liquid-btn liquid-btn-white mt-9"><span>Apply now</span></a>
        <div className="mt-16 border-t border-white/20 pt-12"><RoleDetails r={r} /></div>
      </div>
    </section>
  );
}

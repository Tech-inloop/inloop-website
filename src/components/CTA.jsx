import { Kicker } from "@/components/gs/Type";
import { FadeUp, RevealLines } from "@/components/home/SectionHead";
import LeadForm from "@/components/LeadForm";

/** The contact section of the service, Work and Noida pages. Home and Contact use GetInTouch. */
export default function CTA({ id = "contact" }) {
  return (
    <section id={id} className="bg-[#000000] py-[100px]">
      <div className="gs-wrap grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-[8vw]">
        <div>
          <Kicker size="sm">Start a project</Kicker>
          <RevealLines lines={["Let's talk about growing your brand"]} className="gs-h2 mt-4" />
          <FadeUp delay={0.1}>
            <p className="mt-6 max-w-[400px] text-[17px] font-light leading-[1.6] text-white/80">
              Tell us where your brand is today and where you want it to be. We reply within 24 hours, and most engagements start within a week of the first call.
            </p>
          </FadeUp>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}

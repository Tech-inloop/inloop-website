import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink, Button } from "@/components/gs/Blocks";
import WorkWall from "@/components/WorkWall";

export default function HomeIntro() {
  return (
    <section className="bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20">
        <div>
          <RevealLines lines={["A growth partner for brands building for the long term"]} className="gs-h2 max-w-[720px]" />
          <FadeUp delay={0.15} className="mt-9 flex max-w-[680px] flex-col gap-6 text-[18px] md:text-[21px] font-light leading-[1.55] text-white/80">
            <p>Most brands don&apos;t have a marketing problem. They have a system problem. Content, ads, website and data run in separate silos, so even good campaigns fade.</p>
            <p>We fix the system first. Every engagement starts with a 48-hour deep dive into your brand, numbers, audience and competitors. Then one team plans, creates, launches and optimises across every channel, so results compound instead of spiking.</p>
          </FadeUp>
          <FadeUp delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href="#contact">Share a brief with us →</Button>
            <ArrowLink href="#how-we-work">How we work</ArrowLink>
          </FadeUp>
        </div>
        <WorkWall className="mx-auto aspect-[4/5] w-full max-w-[520px] rounded-[28px]" />
      </div>
    </section>
  );
}

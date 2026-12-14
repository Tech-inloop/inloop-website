import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink, Button } from "@/components/gs/Blocks";
import WorkWall from "@/components/WorkWall";

export default function HomeIntro() {
  return (
    <section className="relative overflow-hidden bg-[#000000] pt-[100px] lg:pt-0">
      {/* the wall fills the right side from edge to edge; below lg it sits under the words, full width */}
      <div className="gs-wrap lg:flex lg:min-h-[100svh] lg:items-center">
        <div className="lg:w-[42%] lg:py-[120px]">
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
      </div>
      {/* black at the top and bottom, so the work comes out of the page and goes back into it */}
      <WorkWall className="!bg-black before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-20 before:h-[36%] before:bg-[linear-gradient(to_bottom,#000_8%,rgba(0,0,0,0.82)_32%,rgba(0,0,0,0.4)_64%,transparent)] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:h-[36%] after:bg-[linear-gradient(to_top,#000_8%,rgba(0,0,0,0.82)_32%,rgba(0,0,0,0.4)_64%,transparent)] mt-14 aspect-[4/5] w-full sm:aspect-square lg:!absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[52%]" />
    </section>
  );
}

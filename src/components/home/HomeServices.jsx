import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { ArrowLink } from "@/components/gs/Blocks";
import { HOME_SERVICES } from "@/data/home";

// The heading stays in view on the left while the eleven services scroll by on the right
export default function HomeServices() {
  return (
    <section id="our-services" className="bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-24">
        <div className="h-fit lg:sticky lg:top-32">
          <RevealLines lines={["Digital and on\u2011ground marketing services under one roof"]} className="gs-h2" />
          <FadeUp delay={0.15}>
            <p className="mt-7 max-w-[440px] text-[18px] font-light leading-[1.55] text-white/80">
              Strategy, creative, tech, growth and real-world activations, built to work together. Pick one service or bring us the whole funnel.
            </p>
          </FadeUp>
        </div>
        <div className="border-b border-white/15">
          {HOME_SERVICES.map((s) => (
            <FadeUp key={s.href} className="border-t border-white/15 py-8 md:py-10">
              <h3 className="text-[24px] md:text-[32px] font-medium leading-[1.15] tracking-[-0.01em] text-white">{s.t}</h3>
              <p className="mt-3 max-w-[680px] text-[17px] font-light leading-[1.55] text-white/80">{s.d}</p>
              <ArrowLink href={s.href} className="mt-5">{s.cta}</ArrowLink>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

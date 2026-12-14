import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import { Chips } from "@/components/gs/Blocks";
import { INDUSTRIES, INDUSTRIES_LINE } from "@/data/home";

export default function HomeIndustries() {
  return (
    <section className="bg-[#000000] pt-[100px] pb-[100px]">
      <div className="gs-wrap">
        <RevealLines lines={["Industries we market"]} className="gs-h2" />
        <FadeUp delay={0.1}>
          <p className="mt-6 max-w-[820px] text-[18px] md:text-[21px] font-light leading-[1.55] text-white/80">{INDUSTRIES_LINE}</p>
          <Chips items={INDUSTRIES} />
        </FadeUp>
      </div>
    </section>
  );
}

// The full homepage — restore it in src/app/page.js when the site goes live (it shows ComingSoon for now).
import HomeHero, { LogoStrip } from "@/components/home/HomeHero";
import HomeIntro from "@/components/home/HomeIntro";
import HomeFlipCards from "@/components/home/HomeFlipCards";
import HomeWork from "@/components/home/HomeWork";
import HomeReels from "@/components/home/HomeReels";
import HomeServices from "@/components/home/HomeServices";
import HomeTeam from "@/components/home/HomeTeam";
import HomeMethod from "@/components/home/HomeMethod";
import HomeArticle from "@/components/home/HomeArticle";
import CTA from "@/components/CTA";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";
import BrandFilm from "@/components/BrandFilm";

export default function FullHome() {
  return (
    <>
      <HomeHero />
      {/* The next sections slide up over the pinned film, as on GreySpace */}
      <div className="relative z-10 -mt-[300px]">
        <div className="bg-gradient-to-b from-transparent via-[#000000]/60 to-[#000000]">
          <LogoStrip />
        </div>
        <HomeIntro />
        {/* the brand film: what we do, as kinetic type */}
        <section className="bg-[#000000] pb-[100px]">
          <div className="gs-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
            <div>
              <RevealLines lines={["Everything your", "brand needs,", "in one loop"]} className="gs-h2" />
              <FadeUp delay={0.15}>
                <p className="mt-8 max-w-[520px] text-[18px] font-light leading-[1.6] text-white/70 md:text-[20px]">
                  Brand, content, performance and websites — planned together, made by one team.
                </p>
              </FadeUp>
            </div>
            <BrandFilm className="mx-auto aspect-[4/5] w-full max-w-[460px] rounded-[28px]" />
          </div>
        </section>
        <HomeFlipCards />
        <HomeWork />
        <HomeReels />
        <HomeServices />
        <HomeTeam />
        <HomeMethod />
        <HomeArticle />
        <CTA />
      </div>
    </>
  );
}

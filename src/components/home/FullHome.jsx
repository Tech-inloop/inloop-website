// The full homepage. src/app/page.js shows it once COMING_SOON (src/data/site.js) is off.
import HomeHero, { LogoStrip } from "@/components/home/HomeHero";
import HomeIntro from "@/components/home/HomeIntro";
import HomeBuild from "@/components/home/HomeBuild";
import HomeReels from "@/components/home/HomeReels";
import HomeScripts from "@/components/home/HomeScripts";
import HomeServices from "@/components/home/HomeServices";
import IndustriesRing from "@/components/home/IndustriesRing";
import WorkCollage from "@/components/work/WorkCollage";
import WorkSentence from "@/components/work/WorkSentence";
import HomeCrm from "@/components/home/HomeCrm";
import HomeTeam from "@/components/home/HomeTeam";
import HomeMethod from "@/components/home/HomeMethod";
import GetInTouch from "@/components/GetInTouch";

export default function FullHome() {
  return (
    <>
      <HomeHero />
      {/* The next sections slide up over the pinned film */}
      <div className="relative z-10 -mt-[300px]">
        <div className="bg-gradient-to-b from-transparent via-[#000000]/60 to-[#000000]">
          <LogoStrip />
        </div>
        <HomeIntro />
        <HomeBuild />
        <WorkSentence />
        <HomeReels />
        <HomeScripts />
        <HomeServices />
        <IndustriesRing />
        <WorkCollage />
        <HomeCrm />
        <HomeTeam />
        <HomeMethod />
        <GetInTouch />
      </div>
    </>
  );
}

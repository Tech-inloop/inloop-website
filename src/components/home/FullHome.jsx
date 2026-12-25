// The full homepage. src/app/page.js shows it once COMING_SOON (src/data/site.js) is off.
// It reads as one story, each section answering the question the last one raises. Keep the order, and keep it short:
//   film (who) → sentence (what we make) → collage (show me) → results (did it work?) → belief (why?)
//   → build (how?) → our CRM (proof we build) → services (what can I get?) → compare (why one team?) → team (who does it?) → contact
// Everything else lives on its own page: reels and scripts on Content, industries on About.
import HomeHero from "@/components/home/HomeHero";
import WorkSentence from "@/components/work/WorkSentence";
import WorkCollage from "@/components/work/WorkCollage";
import HomeResults from "@/components/home/HomeResults";
import HomeBelief from "@/components/home/HomeBelief";
import HomeBuild from "@/components/home/HomeBuild";
import HomeCrm from "@/components/home/HomeCrm";
import HomeServices from "@/components/home/HomeServices";
import HomeCompare from "@/components/home/HomeCompare";
import HomeTeam from "@/components/home/HomeTeam";
import { LoopGuide } from "@/components/home/LoopMark";
import GetInTouch from "@/components/GetInTouch";

export default function FullHome() {
  return (
    <>
      <HomeHero />
      {/* The next sections slide up over the pinned film */}
      <div className="relative z-10 -mt-[300px]">
        <div className="h-[200px] bg-gradient-to-b from-transparent via-[#000000]/60 to-[#000000]" />
        <WorkSentence />
        <WorkCollage />
        <HomeResults />
        <HomeBelief />
        <HomeBuild />
        <HomeCrm />
        <HomeServices />
        <HomeCompare />
        <HomeTeam />
        <GetInTouch />
      </div>
      <LoopGuide />
    </>
  );
}

// What the work did: one case study per screen, its number as big as the screen allows. Each panel slides over the last.
import Link from "next/link";
import { RevealLines, FadeUp } from "@/components/home/SectionHead";

// The numbers are the ones on the case study pages (src/data/caseStudies.js)
const RESULTS = [
  { slug: "apploft", name: "Apploft", kind: "Mobile apps", big: "5M+", what: "app downloads", how: "An Instagram page started from zero, and Google App Campaigns we kept testing and tuning. Monthly installs went up 3.2x in the first 60 days.", bg: "#818cf8", ink: "#0e0e10" },
  { slug: "luxe-apparel", name: "The Luxe Drop & DaLuxera", kind: "Luxury fashion", big: "+40%", what: "conversion rate", how: "Real people styling the clothes on Instagram, and a new store for DaLuxera that makes a high-value purchase feel safe. More of its visitors now buy.", bg: "#f4b9c7", ink: "#0e0e10" },
  { slug: "snack-shack-fmcg-brand-launch", name: "Snack Shack", kind: "Healthy snacks", big: "4.3x", what: "return on ad spend, month one", how: "It came to us as an idea. We made the logo and the packaging, then launched it with influencers and Meta ads.", bg: "#d8412f", ink: "#fff" },
];

export default function HomeResults() {
  return (
    <section id="results" data-chapter="Results" className="bg-black">
      <div className="gs-wrap flex flex-col gap-6 pb-14 pt-[90px] lg:flex-row lg:items-end lg:justify-between lg:gap-20 lg:pb-20 lg:pt-[120px]">
        <RevealLines lines={["Noticed is nice.", "Results are better."]} className="text-[44px] font-medium leading-[1] tracking-[-0.05em] text-white lg:text-[clamp(72px,7vw,120px)]" />
        <FadeUp delay={0.15}>
          <p className="max-w-[420px] text-[17px] font-light leading-[1.55] text-white/75 md:text-[19px]">
            People stopping to look is where our job starts, not where it ends. This is what happened next for three brands.
          </p>
        </FadeUp>
      </div>
      {RESULTS.map((r, i) => (
        <Link
          key={r.slug}
          href={`/work/${r.slug}`}
          data-cursor="Read"
          style={{ background: r.bg, color: r.ink }}
          className={`group sticky top-0 flex h-[100svh] min-h-[560px] flex-col justify-between overflow-hidden rounded-t-[28px] px-5 pb-[92px] pt-[92px] md:px-8 lg:rounded-t-[44px] lg:px-20 lg:pb-[112px] lg:pt-[110px] ${i ? "shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.35)]" : ""}`}
        >
          <span className="flex items-baseline justify-between gap-6 text-[16px] lg:text-[20px]">
            <span className="font-medium">{r.name}</span>
            <span className="text-right opacity-75">{r.kind}</span>
          </span>
          <h3 className="lg:flex lg:items-end lg:gap-[3vw]">
            <RevealLines as="span" lines={[r.big]} lineClassName="pr-[0.08em]" className="block shrink-0 text-[31vw] font-medium leading-[0.86] tracking-[-0.07em] lg:text-[min(29vw,54svh)]" />
            <span className="mt-3 block text-balance text-[26px] font-medium leading-[1.05] tracking-[-0.04em] lg:mb-[0.9vw] lg:mt-0 lg:text-[clamp(36px,3.4vw,64px)]">{r.what}</span>
          </h3>
          <span className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
            <span className="block max-w-[620px] text-[16px] leading-[1.5] lg:text-[20px]">{r.how}</span>
            <span className="arrow-link shrink-0 !text-inherit">How we did it <span aria-hidden="true">→</span></span>
          </span>
        </Link>
      ))}
    </section>
  );
}

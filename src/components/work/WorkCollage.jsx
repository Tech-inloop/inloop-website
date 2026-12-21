"use client";

// A wall of our work: columns drifting at different speeds as you scroll, behind one big line.
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLink } from "@/components/gs/Blocks";
import { photo } from "@/data/placements";
import Media from "@/components/work/Media";

const post = (f) => ({ img: photo(f, 560), shape: "aspect-[4/5]" });
const reel = (vid, from) => ({ vid, from, shape: "aspect-[9/16]" });
const film = (vid) => ({ vid, shape: "aspect-video" });
// Phones show the first and third columns
const COLS = [
  { move: -8, tiles: [post("evara/image-12"), reel("atmosfere-living/video-7"), post("lume/image-2"), reel("dear-massami/video-3"), post("khuraak/ad11"), post("moneshrey/a-c3-c2")] },
  { move: -34, tiles: [post("feminista/image-14"), reel("flyball/reel-slm-520-vl"), post("atmosfere/image-8"), reel("evara/video-30", 1), post("khuraak/native-ad2"), post("atmosfere-living/image-9"), post("evara/image-17")] },
  { move: -16, tiles: [post("moneshrey/b-c3-a7"), reel("feminista/video-5"), post("evara/image-8"), post("atmosfere/image-16"), reel("flyball/reel-ug-900-uhh"), post("khuraak/ad17")] },
  { move: -40, tiles: [post("lume/image-5"), reel("rayve/film-1"), post("evara/image-41"), post("feminista/image-19"), film("flyball/amazon-ug-300"), post("moneshrey/b-c2-a10"), post("atmosfere/image-10"), post("evara/image-38")] },
  { move: -12, tiles: [post("khuraak/ad6"), reel("evara/video-35", 1), post("atmosfere-living/image-10"), post("moneshrey/a-c1-c2"), post("feminista/image-12"), post("atmosfere/image-15")] },
];

function Column({ c, p, className }) {
  const y = useTransform(p, [0, 1], ["0%", `${c.move}%`]);
  return (
    <motion.div style={{ y }} className={`flex flex-col gap-2 lg:gap-4 ${className}`}>
      {c.tiles.map((t) => (
        <div key={t.vid || t.img} className={`relative shrink-0 overflow-hidden rounded-[10px] bg-[#131315] brightness-[0.6] transition-[filter,scale] duration-500 hover:z-10 hover:scale-[1.04] hover:brightness-100 lg:rounded-[16px] ${t.shape}`}>
          <Media vid={t.vid} from={t.from} img={t.img} w={400} className="absolute inset-0 h-full w-full object-cover object-top" />
        </div>
      ))}
    </motion.div>
  );
}

export default function WorkCollage() {
  const box = useRef(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  return (
    <section ref={box} id="our-work" data-chapter="Our work" className="relative h-[150vh] overflow-clip lg:h-[230vh] bg-black">
      <div className="absolute inset-x-[-4vw] top-0 grid grid-cols-2 items-start gap-2 lg:grid-cols-5 lg:gap-4">
        {COLS.map((c, i) => <Column key={i} c={c} p={scrollYProgress} className={i !== 0 && i !== 2 ? "max-lg:hidden" : ""} />)}
      </div>
      <div className="pointer-events-none sticky top-0 z-20 flex h-screen flex-col items-center justify-center">
        <h2 className="text-center text-[60px] font-medium leading-[0.9] tracking-[-0.055em] text-white [text-shadow:0_2px_50px_rgba(0,0,0,0.65)] lg:text-[clamp(110px,13vw,210px)]">Made to<br />be noticed</h2>
        <p className="mt-6 max-w-[300px] text-center text-[17px] leading-[1.4] text-white [text-shadow:0_1px_24px_#000] lg:mt-9 lg:max-w-none lg:text-[24px]">For beauty, audio, food, furniture, fashion and wedding brands.</p>
        <ArrowLink href="/work" className="pointer-events-auto mt-8 rounded-full bg-black/75 px-6 py-3.5 backdrop-blur-sm lg:mt-10">See all our work</ArrowLink>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[30vh] bg-[linear-gradient(#000,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30vh] bg-[linear-gradient(transparent,#000)]" />
    </section>
  );
}

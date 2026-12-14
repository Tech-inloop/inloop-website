import { RevealLines } from "@/components/home/SectionHead";
import PostCard from "@/components/PostCard";
import { POSTS } from "@/data/posts";

const NEWEST = [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

export default function HomeInsights() {
  return (
    <section className="bg-[#000000] pt-[100px] pb-[60px]">
      <div className="gs-wrap">
        <RevealLines lines={["Latest marketing insights"]} className="gs-h2" />
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
          {NEWEST.map((p) => <PostCard key={p.slug} p={p} as="h3" meta={false} />)}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { P, PageHead } from "@/components/gs/Blocks";
import PostCard from "@/components/PostCard";
import { POSTS, POST_CATEGORIES } from "@/data/posts";

const [ALL] = POST_CATEGORIES;

export default function BlogClient() {
  const [cat, setCat] = useState(ALL);
  const list = cat === ALL ? POSTS : POSTS.filter((p) => p.category === cat);

  return (
    <>
      <PageHead h1="Digital marketing insights and guides">
        <P>Playbooks on SEO, paid media, branding, e-commerce, content and creators, written by the team building growth for real brands.</P>
      </PageHead>
      <section className="bg-[#000000] pb-[100px]">
        <div className="gs-wrap-64">
          <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2.5">
            {POST_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`cursor-pointer rounded-full border px-5 py-2.5 text-[15px] transition-colors ${cat === c ? "border-white bg-white text-black" : "border-white/25 text-white hover:border-white"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <PostCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}

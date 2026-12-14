import Link from "next/link";
import Media from "@/components/gs/Media";
import { niceDate } from "@/data/posts";

/** An article card. `meta` adds the date and the author (blog page). */
export default function PostCard({ p, as: T = "h2", meta = true }) {
  return (
    <article className="group">
      <Link href={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true" data-cursor="Read" className="relative block aspect-[4/3] overflow-hidden bg-[#111]">
        <span className="absolute inset-0 block transition-transform duration-700 group-hover:scale-[1.05]"><Media src={p.media} position="top" /></span>
      </Link>
      <div className="mt-5 text-[14px] text-[var(--brand)]">
        {p.category}
        {meta && <time dateTime={p.date} className="text-white/55"> · {niceDate(p.date)}</time>}
      </div>
      <T className="mt-2 text-[22px] md:text-[25px] font-medium leading-[1.22] text-white">
        <Link href={`/blog/${p.slug}`} className="transition-colors hover:text-[var(--brand)]">{p.title}</Link>
      </T>
      <p className="mt-3 text-[16px] font-light leading-[1.55] text-white/80">{p.excerpt}</p>
      {meta && <p className="mt-3 text-[14px] text-white/55">By {p.author}</p>}
      <Link href={`/blog/${p.slug}`} aria-label={`Read the guide: ${p.title}`} className="arrow-link mt-5">Read the guide <span aria-hidden="true">→</span></Link>
    </article>
  );
}

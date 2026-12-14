import Link from "next/link";
import CTA from "@/components/CTA";
import Media from "@/components/gs/Media";
import PostCard from "@/components/PostCard";
import { Button, Faq, H2, Table } from "@/components/gs/Blocks";
import { POSTS, getPost, niceDate } from "@/data/posts";
import { getService } from "@/data/services";

const TEXT = "text-[17px] md:text-[18px] font-light leading-[1.7] text-white/85";

function Block({ b }) {
  if (b.h) return <h2 className="mt-10 text-[27px] md:text-[36px] font-medium leading-[1.18] tracking-[-0.015em] text-white">{b.h}</h2>;
  if (b.h3) return <h3 className="mt-3 text-[20px] md:text-[23px] font-medium leading-[1.3] text-white">{b.h3}</h3>;
  if (b.quote) return <blockquote className="my-5 border-l-2 border-[var(--brand)] pl-6 text-[22px] md:text-[28px] font-light leading-[1.35] text-white">{b.quote}</blockquote>;
  if (b.table) return <Table head={b.table.head} rows={b.table.rows} className="my-3" />;
  if (b.box)
    return (
      <div className="my-2 flex flex-col gap-3 rounded-[12px] border border-[var(--brand)]/40 bg-[var(--brand)]/[0.08] p-6">
        {b.box.map((t) => <p key={t} className="text-[17px] md:text-[18px] leading-[1.5] text-white">{t}</p>)}
      </div>
    );
  if (b.ul || b.ol) {
    const L = b.ul ? "ul" : "ol";
    return (
      <L className={`flex flex-col gap-3 pl-6 marker:text-[var(--brand)] ${b.ul ? "list-disc" : "list-decimal"}`}>
        {(b.ul || b.ol).map((li) => <li key={li} className={`${TEXT} pl-1`}>{li}</li>)}
      </L>
    );
  }
  return <p className={TEXT}>{b.p}</p>;
}

export default function PostClient({ slug }) {
  const p = getPost(slug);
  const s = getService(p.service.slug);
  const more = POSTS.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="bg-[#000000]">
        <header className="relative overflow-hidden pb-12 pt-[140px] md:pt-[180px]">
          <div className="absolute inset-0 opacity-40"><Media src={p.media} position="top" /></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black/70 to-black/60" />
          <div className="gs-wrap-64 relative">
            <div className="mx-auto max-w-[860px]">
              <nav aria-label="Breadcrumb" className="text-[14px] text-white/70">
                <Link href="/" className="hover:text-white">Home</Link> / <Link href="/blog" className="hover:text-white">Insights</Link> / <span className="text-[var(--brand)]">{p.category}</span>
              </nav>
              <h1 className="mt-6 text-[36px] md:text-[60px] font-medium leading-[1.08] tracking-[-0.025em] text-white">{p.title}</h1>
              <p className="mt-7 text-[15px] leading-[1.7] text-white/80">
                By {p.author}<br />
                Published <time dateTime={p.date}>{niceDate(p.date)}</time> · Updated <time dateTime={p.updated}>{niceDate(p.updated)}</time>
              </p>
            </div>
          </div>
        </header>

        <div className="gs-wrap-64 pb-10 pt-8">
          <div className="mx-auto flex max-w-[860px] flex-col gap-6">
            <div className="rounded-[14px] border border-white/20 p-6 md:p-8">
              <p className="text-[17px] font-medium text-[var(--brand)]">Key takeaways</p>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-[var(--brand)]">
                {p.takeaways.map((t) => <li key={t} className="text-[17px] leading-[1.55] text-white">{t}</li>)}
              </ul>
            </div>
            {p.body.map((b, i) => <Block key={i} b={b} />)}
            <aside className="mt-10 flex flex-col justify-between gap-6 rounded-[14px] bg-[radial-gradient(120%_140%_at_100%_0%,rgba(129,140,248,0.35),rgba(129,140,248,0.08)_60%)] p-7 sm:flex-row sm:items-center md:p-9">
              <p className="text-[22px] md:text-[26px] font-medium leading-[1.25] text-white">{p.service.text}</p>
              <Button href={`/services/${s.slug}`}>{p.service.label}</Button>
            </aside>
          </div>
        </div>

        <Faq title="Frequently asked questions" items={p.faqs} />
      </article>

      <section className="bg-[#000000] py-16 md:py-20">
        <div className="gs-wrap-64">
          <h2 className={H2}>More insights</h2>
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
            {more.map((m) => <PostCard key={m.slug} p={m} as="h3" />)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

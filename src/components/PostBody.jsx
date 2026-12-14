import { Table } from "@/components/gs/Blocks";

const TEXT = "text-[16px] leading-[1.6] text-white/90";

function Block({ b }) {
  if (b.h) return <h2 className="mt-6 text-[26px] md:text-[32px] leading-[1.3] text-white">{b.h}</h2>;
  if (b.h3) return <h3 className="mt-2 text-[20px] md:text-[22px] leading-[1.3] text-white">{b.h3}</h3>;
  if (b.quote) return <blockquote className="my-4 border-l-2 border-[var(--brand)] pl-6 text-[20px] md:text-[24px] font-light leading-[1.4] text-white">{b.quote}</blockquote>;
  if (b.table) return <Table head={b.table.head} rows={b.table.rows} className="my-3" />;
  if (b.box)
    return (
      <div className="flex flex-col gap-2 border border-[#383838] p-6">
        {b.box.map((t) => <p key={t} className={TEXT}>{t}</p>)}
      </div>
    );
  if (b.ul || b.ol) {
    const L = b.ul ? "ul" : "ol";
    return (
      <L className={`flex flex-col gap-2 pl-7 ${b.ul ? "list-disc" : "list-decimal"}`}>
        {(b.ul || b.ol).map((li) => <li key={li} className={TEXT}>{li}</li>)}
      </L>
    );
  }
  return <p className={TEXT}>{b.p}</p>;
}

/** The text of an article (see src/data/posts.js for the kinds of block). */
export default function PostBody({ body }) {
  return body.map((b, i) => <Block key={i} b={b} />);
}

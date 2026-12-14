import Link from "next/link";
import { H2, P } from "@/components/gs/Blocks";
import { EMAIL } from "@/data/team";

const applyHref = (r) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${r.title}`)}`;

function RoleDetails({ r }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-20">
        {[["Responsibilities", r.responsibilities], ["Requirements", r.requirements]].map(([h, list]) => (
          <div key={h}>
            <h4 className="text-[20px] font-medium text-white">{h}</h4>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5">
              {list.map((li) => <li key={li} className="text-[16px] font-light leading-[1.55] text-white/85">{li}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-8 text-[16px] text-white/85"><span className="text-[var(--brand)]">Tools: </span>{r.skills.join(", ")}.</p>
    </>
  );
}

/** One role on its own page. */
export default function RolePage({ r }) {
  return (
    <section className="bg-[#000000] pb-24 pt-[150px] md:pt-[190px]">
      <div className="gs-wrap-64">
        <Link href="/careers" className="text-[15px] text-white/70 transition-colors hover:text-[var(--brand)]">← All open positions</Link>
        <h1 className={`mt-8 ${H2} md:!text-[72px]`}>{r.title}</h1>
        <p className="mt-5 text-[18px] text-[var(--brand)]">Noida ({r.mode})</p>
        <P className="mt-6 max-w-[760px] md:!text-[21px]">{r.experience} {r.summary}</P>
        <a href={applyHref(r)} className="liquid-btn liquid-btn-white mt-9"><span>Apply now</span></a>
        <div className="mt-16 border-t border-white/20 pt-12"><RoleDetails r={r} /></div>
      </div>
    </section>
  );
}

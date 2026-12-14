import Link from "next/link";
import { EMAIL, PHONES, INSTAGRAM, COMPANY_LINKEDIN } from "@/data/team";
import { ABOUT_LINE, ADDRESS, DIRECTIONS } from "@/data/site";
import { MAIN_SERVICES } from "@/data/services";
import { BrandMark } from "@/components/layout/Header";

// An item without href has no page yet: it shows as plain text
const SERVICES = [
  ...MAIN_SERVICES.map((s) => ({ label: s.footer || s.nav, href: `/services/${s.slug}` })),
  { label: "CRM", href: "/work#product" },
  { label: "Automation" },
];
const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Digital marketing agency in Noida", href: "/digital-marketing-agency-noida" },
];
const LEGAL = [{ label: "Privacy policy" }, { label: "Terms" }];

const label = "text-[14px] font-medium text-[var(--brand)]";
const text = "text-[15px] leading-[1.55] text-white";
const link = `${text} transition-colors hover:text-[var(--brand)]`;

const Item = ({ l, className = link }) => (l.href ? <Link href={l.href} className={className}>{l.label}</Link> : <span className={className.replace("transition-colors hover:text-[var(--brand)]", "")}>{l.label}</span>);

function List({ title, items }) {
  return (
    <div>
      <div className={label}>{title}</div>
      <ul className="mt-5 flex list-none flex-col gap-3 p-0">
        {items.map((l) => <li key={l.label}><Item l={l} /></li>)}
      </ul>
    </div>
  );
}

export default function SystemFooter() {
  return (
    <footer className="bg-[#000000] pb-10 pt-[100px]">
      <div className="gs-wrap">
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-block"><BrandMark size="footer" /></Link>
            <p className={`${text} mt-7 max-w-[340px] !text-white/80`}>{ABOUT_LINE}</p>
          </div>
          <List title="Services" items={SERVICES} />
          <List title="Company" items={COMPANY} />
          <div className="flex flex-col gap-9">
            <div>
              <div className={label}>Visit us</div>
              <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className={`${link} mt-5 block max-w-[260px]`}>{ADDRESS.line}</a>
            </div>
            <div>
              <div className={label}>Talk to us</div>
              <ul className="mt-5 flex list-none flex-col gap-2 p-0">
                <li><a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></li>
                <li><a href={`tel:${PHONES[0].tel}`} className={link}>{PHONES[0].label}</a></li>
              </ul>
            </div>
            <div>
              <div className={label}>We work with brands</div>
              <p className={`${text} mt-5`}>across India · global</p>
            </div>
            <div>
              <div className={label}>Follow</div>
              <p className="mt-5 flex gap-6">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
                <a href={COMPANY_LINKEDIN} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-white/70 sm:flex-row sm:items-center">
          <p>© 2026 Inloop Media, part of AMS Group. All rights reserved.</p>
          <p className="flex gap-6 sm:pr-14">{LEGAL.map((l) => <Item key={l.label} l={l} className="transition-colors hover:text-[var(--brand)]" />)}</p>
        </div>
      </div>
    </footer>
  );
}

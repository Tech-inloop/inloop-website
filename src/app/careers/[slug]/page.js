import { notFound } from "next/navigation";
import { RolePage } from "@/components/CareersClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, jobLd, pageMeta } from "@/lib/seo";
import { ROLES, getRole } from "@/data/careers";

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const x = getRole((await params).slug);
  return x ? pageMeta({ title: `${x.title} Job in Noida | Inloop Media`, description: `${x.experience} ${x.summary} ${x.mode} role at Inloop Media, Noida.`.trim(), path: `/careers/${x.slug}` }) : {};
}

export default async function Page({ params }) {
  const x = getRole((await params).slug);
  if (!x) notFound();
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Careers", "/careers"], [x.title, `/careers/${x.slug}`]]), jobLd(x)]} />
      <RolePage r={x} />
    </>
  );
}

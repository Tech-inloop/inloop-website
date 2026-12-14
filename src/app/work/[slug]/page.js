import { notFound } from "next/navigation";
import CaseStudyClient from "@/components/CaseStudyClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, caseStudyLd, pageMeta } from "@/lib/seo";
import { CASE_STUDIES, getCaseStudy } from "@/data/caseStudies";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const x = getCaseStudy((await params).slug);
  return x ? pageMeta({ ...x.meta, path: `/work/${x.slug}`, type: "article", publishedTime: x.published }) : {};
}

export default async function Page({ params }) {
  const x = getCaseStudy((await params).slug);
  if (!x) notFound();
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Work", "/work"], [x.name, `/work/${x.slug}`]]), caseStudyLd(x)]} />
      <CaseStudyClient slug={x.slug} />
    </>
  );
}

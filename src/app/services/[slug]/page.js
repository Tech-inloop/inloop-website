import { notFound } from "next/navigation";
import ServiceDetailClient from "@/components/ServiceDetailClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/seo";
import { SERVICES, getService } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const x = getService((await params).slug);
  return x ? pageMeta({ ...x.meta, path: `/services/${x.slug}`, index: x.seo !== false }) : {};
}

export default async function Page({ params }) {
  const x = getService((await params).slug);
  if (!x) notFound();
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Services", "/services"], [x.nav, `/services/${x.slug}`]]), serviceLd(x), ...(x.faqs ? [faqLd(x.faqs)] : [])]} />
      <ServiceDetailClient slug={x.slug} />
    </>
  );
}

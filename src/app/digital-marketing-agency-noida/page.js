import NoidaClient from "@/components/NoidaClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, localBusinessLd, faqLd, pageMeta } from "@/lib/seo";
import { NOIDA } from "@/data/noida";

export const metadata = pageMeta({
  path: "/digital-marketing-agency-noida",
  title: "Digital Marketing Agency in Noida | Inloop Media",
  description: "Looking for a digital marketing agency in Noida? Inloop Media handles branding, social, websites, SEO and ads for brands across Noida and Delhi NCR.",
});

export default function NoidaPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Digital marketing agency in Noida", "/digital-marketing-agency-noida"]]), localBusinessLd, faqLd(NOIDA.faqs)]} />
      <NoidaClient />
    </>
  );
}

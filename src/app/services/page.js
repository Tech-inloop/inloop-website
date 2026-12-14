import ServicesClient from "@/components/ServicesClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/services",
  title: "Digital Marketing Services in India | Inloop Media",
  description: "Branding, social media, content, websites, SEO and performance marketing from one team. See every Inloop Media service and how they work together.",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Services", "/services"]])]} />
      <ServicesClient />
    </>
  );
}

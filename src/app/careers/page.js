import CareersClient from "@/components/CareersClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/careers",
  title: "Marketing & Creative Jobs in Noida | Careers at Inloop",
  description: "Open roles at Inloop Media in Noida: performance marketing, graphic design, video editing and social media. Hybrid and on-site positions.",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Careers", "/careers"]])]} />
      <CareersClient />
    </>
  );
}

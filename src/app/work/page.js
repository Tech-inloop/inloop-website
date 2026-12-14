import WorkClient from "@/components/WorkClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/work",
  title: "Case Studies & Work | Inloop Media",
  description: "Real results from Inloop Media: 5M+ app downloads, a 40% conversion-rate lift and 4.3x ROAS in month one. Case studies, websites and video ads.",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Work", "/work"]])]} />
      <WorkClient />
    </>
  );
}

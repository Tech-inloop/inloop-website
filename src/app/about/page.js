import AboutClient from "@/components/AboutClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/about",
  title: "About Inloop Media | Growth Marketing Agency in India",
  description: "Meet Inloop Media, a full-service growth marketing agency in India and part of AMS Group. Strategy, creative, performance and tech in one senior-led team.",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["About", "/about"]])]} />
      <AboutClient />
    </>
  );
}

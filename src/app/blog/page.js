import BlogClient from "@/components/BlogClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/blog",
  title: "Digital Marketing Insights & Guides | Inloop Media Blog",
  description: "Practical guides on SEO, performance marketing, branding, e-commerce, content and influencer marketing from the Inloop Media team in Noida.",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Insights", "/blog"]])]} />
      <BlogClient />
    </>
  );
}

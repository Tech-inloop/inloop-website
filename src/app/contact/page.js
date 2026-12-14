import ContactClient from "@/components/ContactClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, localBusinessLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/contact",
  title: "Contact Inloop Media | Digital Marketing Agency, India",
  description: "Tell us about your brand and we'll share how we'd grow it. Call +91 92112 25929 or email business@inloopmedia.com. Most engagements start within a week.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Contact", "/contact"]]), localBusinessLd]} />
      <ContactClient />
    </>
  );
}

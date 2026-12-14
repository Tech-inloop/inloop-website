import { SITE_URL } from "@/data/site";
import { SERVICES } from "@/data/services";
import { CASE_STUDIES } from "@/data/caseStudies";
import { POSTS } from "@/data/posts";
import { ROLES } from "@/data/careers";

export default function sitemap() {
  const pages = ["", "/about", "/services", "/work", "/blog", "/careers", "/contact", "/digital-marketing-agency-noida"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...SERVICES.filter((s) => s.seo !== false).map((s) => ({ url: `${SITE_URL}/services/${s.slug}` })),
    ...CASE_STUDIES.map((c) => ({ url: `${SITE_URL}/work/${c.slug}` })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated })),
    ...ROLES.map((r) => ({ url: `${SITE_URL}/careers/${r.slug}`, lastModified: r.posted })),
  ];
}

import { posterOf } from "@/lib/media";
// Titles, descriptions, canonicals, share cards and structured data (JSON-LD) for every page.
import { SITE_URL, SITE_NAME, ADDRESS, OFFICE_HOURS_SCHEMA, GEO, GOOGLE_PROFILE } from "@/data/site";
import { EMAIL, PHONES, INSTAGRAM, COMPANY_LINKEDIN } from "@/data/team";

const abs = (path) => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);
const ORG = { "@id": `${SITE_URL}/#organization` };
const OG_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630, alt: "Inloop Media" };

/** Next metadata for a page. `index: false` keeps it out of Google. */
export function pageMeta({ title, description, path, type = "website", index = true, ...og }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "en_IN", type, images: [OG_IMAGE], ...og },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export const organizationLd = {
  "@type": "Organization",
  ...ORG,
  name: SITE_NAME,
  url: SITE_URL,
  logo: abs("/images/logo.png"),
  email: EMAIL,
  telephone: PHONES[0].tel,
  sameAs: [INSTAGRAM, COMPANY_LINKEDIN],
  parentOrganization: { "@type": "Organization", name: "AMS Group" },
};

export const websiteLd = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, publisher: ORG };

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: ADDRESS.street,
  addressLocality: ADDRESS.city,
  addressRegion: ADDRESS.region,
  ...(ADDRESS.pin ? { postalCode: ADDRESS.pin } : {}),
  addressCountry: ADDRESS.country,
};

export const localBusinessLd = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#office`,
  name: SITE_NAME,
  url: SITE_URL,
  image: abs("/images/og.jpg"),
  telephone: PHONES[0].tel,
  email: EMAIL,
  address: postalAddress,
  areaServed: ["Noida", "Delhi NCR", "India"],
  parentOrganization: ORG,
  ...(GEO ? { geo: { "@type": "GeoCoordinates", latitude: GEO[0], longitude: GEO[1] } } : {}),
  ...(OFFICE_HOURS_SCHEMA ? { openingHours: OFFICE_HOURS_SCHEMA } : {}),
  ...(GOOGLE_PROFILE ? { hasMap: GOOGLE_PROFILE } : {}),
};

/** crumbs: [["Services", "/services"], ["Branding", "/services/branding"]] — Home is added. */
export const breadcrumbLd = (crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...crumbs].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const faqLd = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceLd = (s) => ({
  "@type": "Service",
  name: s.nav,
  description: s.meta.description,
  url: abs(`/services/${s.slug}`),
  provider: ORG,
  areaServed: ["Noida", "Delhi NCR", "India"],
});

export const caseStudyLd = (c) => ({
  "@type": "Article",
  headline: c.h1,
  description: c.meta.description,
  url: abs(`/work/${c.slug}`),
  image: abs("/images/og.jpg"),
  datePublished: c.published,
  author: ORG,
  publisher: ORG,
});

// author is the team until each article has a named writer (then: { "@type": "Person", name })
export const postLd = (p) => ({
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  url: abs(`/blog/${p.slug}`),
  image: abs(p.media.endsWith(".mp4") ? posterOf(p.media) : p.media),
  datePublished: p.date,
  dateModified: p.updated,
  author: p.person ? { "@type": "Person", name: p.person } : { "@type": "Organization", name: p.author, url: SITE_URL },
  publisher: ORG,
});

export const jobLd = (r) => ({
  "@type": "JobPosting",
  title: r.title,
  description: `<p>${r.summary}</p><p>Responsibilities</p><ul>${r.responsibilities.map((x) => `<li>${x}</li>`).join("")}</ul><p>Requirements</p><ul>${r.requirements.map((x) => `<li>${x}</li>`).join("")}</ul>`,
  datePosted: r.posted,
  employmentType: r.employmentType,
  hiringOrganization: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL, logo: abs("/images/logo.png") },
  jobLocation: { "@type": "Place", address: postalAddress },
  directApply: false,
});

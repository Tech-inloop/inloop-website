/** Structured data for Google: <JsonLd data={[a, b]} /> */
export default function JsonLd({ data }) {
  const json = { "@context": "https://schema.org", "@graph": [data].flat() };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }} />;
}

import { notFound } from "next/navigation";
import PostClient from "@/components/PostClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, faqLd, pageMeta, postLd } from "@/lib/seo";
import { POSTS, getPost } from "@/data/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const x = getPost((await params).slug);
  return x ? pageMeta({ title: x.title, description: x.description, path: `/blog/${x.slug}`, type: "article", publishedTime: x.date, modifiedTime: x.updated }) : {};
}

export default async function Page({ params }) {
  const x = getPost((await params).slug);
  if (!x) notFound();
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Insights", "/blog"], [x.title, `/blog/${x.slug}`]]), postLd(x), faqLd(x.faqs)]} />
      <PostClient slug={x.slug} />
    </>
  );
}

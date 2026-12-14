import ComingSoon from "@/components/ComingSoon";
import FullHome from "@/components/home/FullHome";
import JsonLd from "@/components/JsonLd";
import { COMING_SOON } from "@/data/site";
import { localBusinessLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  title: "Creative Marketing Agency in India | Inloop Media",
  description: "Inloop Media is a creative and digital marketing agency in India. Branding, social media, websites, SEO and performance marketing for growing brands.",
});

export default function Home() {
  if (COMING_SOON) return <ComingSoon />;
  return (
    <>
      <JsonLd data={localBusinessLd} />
      <FullHome />
    </>
  );
}

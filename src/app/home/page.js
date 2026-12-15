import FullHome from "@/components/home/FullHome";
import { pageMeta } from "@/lib/seo";

// The full homepage at /home, while / still shows "Coming soon". Kept out of Google so it stays a private preview.
export const metadata = pageMeta({
  path: "/home",
  title: "Creative Marketing Agency in India | Inloop Media",
  description: "Inloop Media is a creative and digital marketing agency in India. Branding, social media, websites, SEO and performance marketing for growing brands.",
  index: false,
});

export default function HomePreview() {
  return <FullHome />;
}

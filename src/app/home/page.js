import { permanentRedirect } from "next/navigation";

// /home was the private preview of the homepage while / showed "Coming soon". The site is live now, so it
// sends people (and old links) to the real homepage.
export default function HomePreview() {
  permanentRedirect("/");
}

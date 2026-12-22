import { Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import SystemFooter from "@/components/layout/SystemFooter";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";
import MetaPixel from "@/components/MetaPixel";
import GoogleTagManager from "@/components/GoogleTagManager";
import { SITE_URL } from "@/data/site";
import { organizationLd, websiteLd } from "@/lib/seo";

// Overused Grotesk (SIL OFL 1.1, see src/fonts/OverusedGrotesk-LICENSE.txt)
const overused = localFont({
  src: "../fonts/OverusedGrotesk-VF.woff2",
  variable: "--font-overused",
  weight: "300 900",
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Creative Marketing Agency in India | Inloop Media",
  description: "Inloop Media is a creative and digital marketing agency in India. Branding, social media, websites, SEO and performance marketing for growing brands.",
  // Proves to Meta Business that this domain is ours
  verification: { other: { "facebook-domain-verification": "ohputrbvv0qi1om95uwdy7301auczi" } },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${overused.variable} ${playfair.variable} dark antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#000000] text-white font-sans selection:bg-white selection:text-black">
        <GoogleTagManager />
        <MetaPixel />
        <JsonLd data={[organizationLd, websiteLd]} />
        <LenisProvider>
          <CustomCursor />
          <Preloader />
          <BackToTop />
          <Header />
          <main className="flex-1 relative">{children}</main>
          <SystemFooter />
        </LenisProvider>
      </body>
    </html>
  );
}

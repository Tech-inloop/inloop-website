// Google Tag Manager. Rendered once, in the root layout, so it loads on every page.
// Google Analytics is set up inside Tag Manager, never here as well, or every visit would count twice.
import Script from "next/script";

const GTM_ID = "GTM-W24N3ZSZ"; // container "Inloop Website"

export default function GoogleTagManager() {
  // Not on the local dev server, so our own work never shows up as visits
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
      </noscript>
    </>
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // Pages that moved
  async redirects() {
    return [
      ["/services/ai", "/services/creative-studio"],
      ["/services/creator-management", "/services/influencer"],
      ["/services/production", "/services/content"],
      ["/services/ecommerce", "/services/website"],
      ["/services", "/#our-services"],
      ["/services/pr", "/#our-services"],
      ["/work/fmcg-health-brand", "/work/snack-shack-fmcg-brand-launch"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // Only www.inloopmedia.com belongs in Google, not the *.vercel.app copies
  async headers() {
    return [{ source: "/:path*", has: [{ type: "host", value: ".*\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;

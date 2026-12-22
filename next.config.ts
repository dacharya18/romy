import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  // Nobody can put our pages, checkout button or key page inside theirs, and a link followed from the thank-you page
  // doesn't pass its address on.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Prices live in one place, the home page's pricing section, so the page scrolls up to the top
  // like everywhere else. Old links to /pricing land there.
  async redirects() {
    return [{ source: "/pricing", destination: "/#pricing", permanent: true }];
  },
  partialPrefetching: true,
  // 90 for the Mac's full-screen picture, where a face fills the screen (MacHero); 75 everywhere else.
  images: { qualities: [75, 90] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

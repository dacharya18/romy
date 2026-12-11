import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Prices live in one place, the home page's pricing section, so the page scrolls up to the top
  // like everywhere else. Old links to /pricing land there.
  async redirects() {
    return [{ source: "/pricing", destination: "/#pricing", permanent: true }];
  },
  partialPrefetching: true,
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

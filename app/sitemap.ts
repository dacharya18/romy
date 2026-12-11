import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/support", "/privacy", "/terms"].map((path) => ({ url: `https://romy.video${path}`, lastModified: "2026-12-11" }));
}

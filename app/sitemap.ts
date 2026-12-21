import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Change the date when a page's words change.
export default function sitemap(): MetadataRoute.Sitemap {
  const changed: Record<string, string> = { "/mac": "2026-12-21", "/mac/pricing": "2026-12-21" };
  return ["", "/mac", "/mac/pricing", "/support", "/privacy", "/terms"].map((path) => ({ url: `${site}${path}`, lastModified: changed[path] ?? "2026-12-12" }));
}

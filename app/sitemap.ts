import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Change the date when a page's words change.
export default function sitemap(): MetadataRoute.Sitemap {
  const changed: Record<string, string> = { "/mac": "2026-12-22", "/mac/pricing": "2026-12-22", "/mac/help": "2026-12-22", "/support": "2026-12-22", "/terms": "2026-12-22" };
  return ["", "/mac", "/mac/pricing", "/mac/help", "/support", "/privacy", "/terms"].map((path) => ({ url: `${site}${path}`, lastModified: changed[path] ?? "2026-12-12" }));
}

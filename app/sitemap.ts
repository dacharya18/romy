import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Change the date when a page's words change.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/mac", "/support", "/privacy", "/terms"].map((path) => ({ url: `${site}${path}`, lastModified: "2026-12-12" }));
}

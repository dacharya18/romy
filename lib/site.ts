import type { Metadata } from "next";

/** The site's one address. romy.video redirects here, so every canonical link, the sitemap and robots.txt
 *  name www.romy.video, never an address that redirects. */
export const site = "https://www.romy.video";

/** The picture shown when a link is shared (app/opengraph-image.png). */
const shareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Romy, the smart teleprompter for iPhone: Always know what to say on camera. A phone shows the script over a woman filming (an illustration, made with AI).",
};

/** What a page says about itself to search engines and when shared: its title, a one-line description
 *  (about 150 characters, as Google shows), and its own address. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page's own share details replace the site's, picture included, so the picture is named again here.
    openGraph: { title: `${title} · Romy`, description, url: path, siteName: "Romy", type: "website", locale: "en_US", images: [shareImage] },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

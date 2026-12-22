import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

// Search and sharing (12 Dec 2026): the words people search for, "teleprompter app for iPhone", lead the title;
// the description leads with what people get, then what it is (owner, 19 Dec 2026). The picture shared with links is app/opengraph-image.png.
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Romy: Teleprompter App for iPhone That Follows Your Voice", template: "%s · Romy" },
  description:
    "Always know what to say on camera, on video calls and in webinars. Romy is a teleprompter app for iPhone that follows your voice, with your script right under the lens.",
  applicationName: "Romy",
  authors: [{ name: "Novara LLC" }],
  openGraph: { siteName: "Romy", type: "website", url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: "Romy" },
};

// The phone's browser bar matches the dark page (owner, 21 Dec 2026: dark, after a day in light).
export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

/** Says a Windows PC is one before anything is drawn, so the Mac page never shows it a Mac download first and swaps it
 *  (node_modules/next/dist/docs, "Preventing flash before hydration"). It stays in the page: nothing is sent. */
const os = `if(/Windows NT/.test(navigator.userAgent))document.documentElement.dataset.os="windows"`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: os }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Visit counts for the website only: no cookies, nothing that identifies anyone. The app has no analytics. */}
        <Analytics />
      </body>
    </html>
  );
}

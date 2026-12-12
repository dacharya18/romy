import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

// Search and sharing (12 Dec 2026): the words people search for, "teleprompter app for iPhone", lead the title;
// the description says what it does in plain words. The picture shared with links is app/opengraph-image.png.
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Romy: Teleprompter App for iPhone That Follows Your Voice", template: "%s · Romy" },
  description:
    "A voice-activated teleprompter app for iPhone. Your script sits under the camera and scrolls as you talk, for videos, video calls and webinars.",
  applicationName: "Romy",
  authors: [{ name: "Novara LLC" }],
  openGraph: { siteName: "Romy", type: "website", url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: "Romy" },
};

// The phone's browser bar matches the dark page.
export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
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

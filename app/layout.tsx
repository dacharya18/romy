import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

// Bright pop's type, for everything (owner, 12 Dec 2026), as on the app's first screens.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://romy.video"),
  title: { default: "Romy: Smart Teleprompter for iPhone", template: "%s · Romy" },
  description:
    "The smart teleprompter for iPhone. It follows your voice, so you always know what to say on camera, on video calls and in webinars.",
  openGraph: { siteName: "Romy", type: "website", url: "https://romy.video", images: ["/app-icon.png"] },
  appleWebApp: { title: "Romy" },
};

// The phone's browser bar matches the cream page.
export const viewport: Viewport = { themeColor: "#fff6ec", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} h-full antialiased`}>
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

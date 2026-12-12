import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
// The display font for headings, as on outfika.com.
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://romy.video"),
  title: { default: "Romy: Video Teleprompter for iPhone", template: "%s · Romy" },
  description:
    "Always know what to say on camera, on video calls and in webinars. No more freezing up or starting over: your script sits under the lens and keeps up with you.",
  openGraph: { siteName: "Romy", type: "website", url: "https://romy.video", images: ["/app-icon.png"] },
  appleWebApp: { title: "Romy" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} h-full antialiased`}>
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

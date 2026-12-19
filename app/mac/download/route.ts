import { NextResponse, type NextRequest } from "next/server";
import { getCheckout } from "@/lib/stripe";

/** The latest Romy for Mac, a signed and notarized disk image, for someone who has paid (owner, 19 Dec
 *  2026: bought before it's downloaded). The link on the thank-you page carries the checkout, which is
 *  checked here; anyone else goes to the Mac page. The file lives on GitHub's releases for this repo
 *  (free, and the same file Sparkle updates from), so the site never hosts a 100 MB file. It does nothing
 *  without a key, so this is about the order of things, not a lock. */
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (sessionId && /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(sessionId)) {
    try {
      const session = await getCheckout(sessionId);
      if (session.payment_status === "paid" && session.metadata?.product === "romy-mac") {
        const url = process.env.MAC_DOWNLOAD_URL ?? "https://github.com/dacharya18/romy/releases/latest/download/Romy.dmg";
        return NextResponse.redirect(url, 302);
      }
    } catch (error) {
      console.error("mac download", error);
    }
  }
  return NextResponse.redirect(new URL("/mac/license", request.url), 302);
}

import { NextResponse } from "next/server";

/** The latest Romy for Mac, a signed and notarized disk image, free to download (owner, 19 Dec 2026: try it
 *  first, then buy in the app or on /mac). Served by romy.video itself from public/mac (owner, 20 Dec 2026:
 *  no GitHub link, so no username shows), named by version so a new one is never served stale from a cache.
 *  Old thank-you links with a session_id land here too. */
const LATEST_MAC_DMG = "/mac/Romy-1.0.18.dmg";

export function GET(request: Request) {
  return NextResponse.redirect(new URL(process.env.MAC_DOWNLOAD_URL ?? LATEST_MAC_DMG, request.url), 302);
}

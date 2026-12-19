import { NextResponse } from "next/server";

/** The latest Romy for Mac, a signed and notarized disk image, free to download (owner, 19 Dec 2026: try it
 *  first, then buy in the app or on /mac). The file lives on GitHub's releases for this repo (free, and the
 *  same file Sparkle updates from), so the site never hosts a 100 MB file. Old thank-you links with a
 *  session_id land here too. */
export function GET() {
  const url = process.env.MAC_DOWNLOAD_URL ?? "https://github.com/dacharya18/romy/releases/latest/download/Romy.dmg";
  return NextResponse.redirect(url, 302);
}

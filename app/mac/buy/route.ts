import { NextResponse, type NextRequest } from "next/server";
import { macOfferNow } from "@/lib/macOffer";
import { promotionCode, startMacCheckout } from "@/lib/stripe";
import { site } from "@/lib/site";

/** "Buy" in the app and on /mac come here: a new Stripe checkout, then straight on to it. At most a few a
 *  minute from one address, so nobody can make thousands of empty checkouts, or guess at codes.
 *
 *  /mac/buy?code=… is a private link (owner, 22 Dec 2026): a promotion code made in Stripe, 100% off for our own
 *  testing or for a reviewer. There's no box for codes at checkout: it would send every buyer looking for one. A code
 *  that no longer works says so on /mac, never a full-price checkout nobody asked for. This repo is public: a real code
 *  never goes in it. */
const recent = new Map<string, number[]>();
const limit = 6;

function allowed(ip: string): boolean {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (times.length >= limit) return false;
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 5000) recent.clear();
  return true;
}

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowed(ip)) {
    return new NextResponse("Too many tries. Wait a minute, then try again.", { status: 429 });
  }
  const origin = process.env.VERCEL_ENV === "production" ? site : request.nextUrl.origin;
  try {
    const code = request.nextUrl.searchParams.get("code");
    const promotion = code && /^[A-Za-z0-9-]{4,60}$/.test(code) ? await promotionCode(code) : null;
    if (code !== null && !promotion) return NextResponse.redirect(`${origin}/mac?checkout=code`, 303);
    const offer = await macOfferNow();
    const session = await startMacCheckout(origin, offer.priceId, promotion ?? undefined);
    if (!session.url) throw new Error("no checkout url");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("mac checkout", error);
    return NextResponse.redirect(`${origin}/mac?checkout=unavailable`, 303);
  }
}

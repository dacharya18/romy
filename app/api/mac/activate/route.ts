import { NextResponse, type NextRequest } from "next/server";
import { readMacLicense } from "@/lib/license";
import { clientIP, rateLimiter } from "@/lib/limit";
import { macRefunded } from "@/lib/stripe";
import { activateMac, getMacLicense, saveMacLicense } from "@/lib/supabase";

/** Romy for Mac asks here when a key goes in, and every few days after (owner, 19 Dec 2026: one key works
 *  on up to 3 Macs, and a refund switches it off). The app sends the key and a one-way code for the Mac
 *  (never its name or serial number). Answers, as JSON { status }:
 *    200 "ok"        this Mac is on the key
 *    409 "limit"     the key is on its 3 Macs already (the number is never shown to people)
 *    410 "refunded"  the payment was refunded or disputed
 *    400 "invalid"   not a key we made, or one we switched off for sharing or resale (`revoked`)
 *  Anything else (503, no answer) and the app keeps working: a paying customer is never locked out because
 *  this server or Supabase is down. */
const macsPerKey = 3;
const allowed = rateLimiter(20);
const day = 24 * 60 * 60 * 1000;

function answer(status: "ok" | "limit" | "refunded" | "invalid" | "busy" | "down", code: number) {
  return NextResponse.json({ status }, { status: code, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  if (!allowed(clientIP(request.headers))) return answer("busy", 429);
  const body = (await request.json().catch(() => null)) as { key?: unknown; mac?: unknown } | null;
  const mac = typeof body?.mac === "string" ? body.mac.toLowerCase() : "";
  const license = typeof body?.key === "string" ? readMacLicense(body.key) : null;
  if (!license || !/^[a-f0-9]{32,64}$/.test(mac)) return answer("invalid", 400);
  // A test purchase's key never unlocks the real thing.
  if (process.env.VERCEL_ENV === "production" && license.id.startsWith("cs_test_")) return answer("invalid", 400);

  try {
    // Stripe is asked at most once a day per key.
    const row = await getMacLicense(license.id);
    if (row?.revoked) return answer("invalid", 400);
    const stale = !row?.checked_at || Date.now() - Date.parse(row.checked_at) > day;
    if (stale) {
      const refunded = await macRefunded(license.id).catch((error) => {
        console.error("mac activate: stripe", error);
        return row?.refunded ?? null;
      });
      await saveMacLicense(license.id, refunded === true);
    }
    const result = await activateMac(license.id, mac, macsPerKey);
    return answer(result, result === "ok" ? 200 : result === "limit" ? 409 : 410);
  } catch (error) {
    console.error("mac activate", error);
    return answer("down", 503);
  }
}

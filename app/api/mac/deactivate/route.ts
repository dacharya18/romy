import { NextResponse, type NextRequest } from "next/server";
import { readMacLicense } from "@/lib/license";
import { clientIP, rateLimiter } from "@/lib/limit";
import { removeMac } from "@/lib/supabase";

/** "Remove from this Mac" in Romy's Settings: frees the Mac's place on the key, to use it on another. */
const allowed = rateLimiter(20);

export async function POST(request: NextRequest) {
  const headers = { "Cache-Control": "no-store" };
  if (!allowed(clientIP(request.headers))) return NextResponse.json({ status: "busy" }, { status: 429, headers });
  const body = (await request.json().catch(() => null)) as { key?: unknown; mac?: unknown } | null;
  const mac = typeof body?.mac === "string" ? body.mac.toLowerCase() : "";
  const license = typeof body?.key === "string" ? readMacLicense(body.key) : null;
  if (!license || !/^[a-f0-9]{32,64}$/.test(mac)) return NextResponse.json({ status: "invalid" }, { status: 400, headers });
  try {
    await removeMac(license.id, mac);
    return NextResponse.json({ status: "ok" }, { headers });
  } catch (error) {
    console.error("mac deactivate", error);
    return NextResponse.json({ status: "down" }, { status: 503, headers });
  }
}

import { NextResponse, type NextRequest } from "next/server";
import { clientIP, rateLimiter } from "@/lib/limit";
import { joinWindowsList } from "@/lib/supabase";
import { isHuman } from "@/lib/turnstile";

/** "Tell me when it's on Windows" (owner, 22 Dec 2026: build it if about 300 people ask). Takes { email, token } and
 *  answers { status }: "ok" (also when the email was there already: we never say who's on the list), "email" (not
 *  an email), "bot" (the check didn't pass), "busy" (too many tries) or "down". */
const allowed = rateLimiter(6);

function answer(status: "ok" | "email" | "bot" | "busy" | "down", code: number) {
  return NextResponse.json({ status }, { status: code, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const ip = clientIP(request.headers);
  if (!allowed(ip)) return answer("busy", 429);
  const body = (await request.json().catch(() => null)) as { email?: unknown; token?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const token = typeof body?.token === "string" ? body.token : "";
  if (email.length < 6 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email)) return answer("email", 400);
  if (!token || token.length > 2048) return answer("bot", 403);
  try {
    if (!(await isHuman(token, ip))) return answer("bot", 403);
    await joinWindowsList(email);
    return answer("ok", 200);
  } catch (error) {
    console.error("windows list", error);
    return answer("down", 503);
  }
}

import { connection, NextResponse, type NextRequest } from "next/server";
import { touch } from "@/lib/supabase";

/** Vercel runs this once a day (vercel.json), so the free Supabase project is never paused for being idle,
 *  which would leave new Macs unchecked. With CRON_SECRET set, only Vercel's own call gets through. */
export async function GET(request: NextRequest) {
  // Only when it's called, never tried out while the site is being built.
  await connection();
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ status: "no" }, { status: 401 });
  }
  try {
    await touch();
    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("keepalive", error);
    return NextResponse.json({ status: "down" }, { status: 503 });
  }
}

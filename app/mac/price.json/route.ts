import { NextResponse } from "next/server";
import { macOffer } from "@/lib/macOffer";

/** The Mac app's Buy button reads the price here (MacPrice in the app), so it follows the early price and the
 *  switch to the later one without an app update. */
export async function GET() {
  const offer = await macOffer();
  return NextResponse.json({ price: offer.price }, { headers: { "Cache-Control": "public, max-age=60" } });
}

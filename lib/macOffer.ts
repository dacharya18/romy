import "server-only";
import { cacheLife } from "next/cache";
import { paidMacLicenses } from "@/lib/stripe";

/** Early pricing for Romy for Mac (owner, 20 Dec 2026, after slideshow.sh): the first 97 licenses are $29.99,
 *  the next 50 are $39.99, then it's $49.99. The count is real, from Stripe's paid checkouts, never typed in:
 *  no made-up urgency. Checkout counts afresh, so the price charged always matches. Every price includes tax. */
export const steps = [
  { licenses: 97, price: "$29.99", env: "STRIPE_MAC_PRICE_ID" },
  { licenses: 50, price: "$39.99", env: "STRIPE_MAC_NEXT_PRICE_ID" },
  { licenses: Infinity, price: "$49.99", env: "STRIPE_MAC_LATER_PRICE_ID" },
] as const;

export type MacOffer = {
  /** The price someone pays now. */
  price: string;
  /** Which step is on sale (0, 1 or 2), and how many licenses are left at its price (null on the last step). */
  step: number;
  left: number | null;
  /** False when Stripe couldn't be asked: the first price shows, with no count. */
  counted: boolean;
};

function offerFor(sold: number | null): MacOffer {
  if (sold === null) return { price: steps[0].price, step: 0, left: null, counted: false };
  let before = 0;
  for (let i = 0; i < steps.length; i++) {
    const end = before + steps[i].licenses;
    if (sold < end) return { price: steps[i].price, step: i, left: Number.isFinite(end) ? end - sold : null, counted: true };
    before = end;
  }
  return { price: steps[steps.length - 1].price, step: steps.length - 1, left: null, counted: true };
}

/** For checkout: counted now. */
export async function macOfferNow(): Promise<MacOffer & { priceId: string }> {
  const offer = offerFor(await paidMacLicenses());
  const priceId = process.env[steps[offer.step].env];
  if (!priceId) throw new Error(`${steps[offer.step].env} is not set`);
  return { ...offer, priceId };
}

/** For the pages and the app: counted at most once a minute. If Stripe can't be asked, the first price shows
 *  without a count rather than a wrong one. */
export async function macOffer(): Promise<MacOffer> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  try {
    return offerFor(await paidMacLicenses());
  } catch (error) {
    console.error("mac offer", error);
    return offerFor(null);
  }
}

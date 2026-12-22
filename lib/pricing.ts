/** Romy's plans in the US App Store. The app always shows Apple's real price for each country;
 *  change these when the App Store prices change (the app's PlanTerms and the store listing too). */
export const pricing = {
  yearly: "$29.99",
  monthly: "$4.99",
  once: "$49.99",
  trialDays: 7,
  freeTakes: 5,
  /** Romy for Mac, one payment on romy.video through Stripe (owner, 19 Dec 2026). Change it with the Stripe
   *  price and public/mac/price.json, which the Mac app reads. */
  mac: "$29.99",
  /** A refund only when something in Romy for Mac doesn't work and we can't fix it, asked for within this many days
   *  of buying (owner, 22 Dec 2026; it was 14 days, no questions asked). Said in the questions, support and terms
   *  only, never on a selling page or at checkout. content/terms.md and support.md repeat the number. */
  macRefundDays: 30,
} as const;

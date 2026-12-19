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
} as const;

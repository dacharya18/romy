import type { Metadata } from "next";
import MacLicenseOffer from "@/components/MacLicenseOffer";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Buy Romy, the Teleprompter for Mac: One Payment, a Lifetime License",
  "Know what to say on camera from now on. One time fee, no more subscriptions, every update included, full refund within 14 days.",
  "/mac/pricing",
);

/** Where "Buy license" on /mac leads (owner, 20 Dec 2026): the license and one button to buy it, nothing else. */
export default function MacPricingPage() {
  return (
    <main>
      <MacLicenseOffer heading="h1" />
    </main>
  );
}

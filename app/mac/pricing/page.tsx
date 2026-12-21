import type { Metadata } from "next";
import MacLicenseOffer from "@/components/MacLicenseOffer";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Buy Romy for Mac: one payment, a lifetime license",
  "Pay once and know what to say on every call from now on. No subscription, every update included, full refund within 14 days.",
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

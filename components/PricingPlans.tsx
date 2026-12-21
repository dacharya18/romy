import Link from "next/link";
import LicenseCard from "@/components/LicenseCard";
import EarlyPricing from "@/components/EarlyPricing";
import MacActions from "@/components/MacActions";
import { pricing } from "@/lib/pricing";

const plans = [
  {
    name: "Yearly",
    price: pricing.yearly,
    per: "a year",
    tag: `${pricing.trialDays} days free`,
    points: [
      "About $2.50 a month.",
      "Cancel anytime in Settings.",
    ],
  },
  {
    name: "Monthly",
    price: pricing.monthly,
    per: "a month",
    tag: `${pricing.trialDays} days free`,
    points: [
      "Cancel anytime in Settings.",
    ],
  },
  {
    name: "Lifetime",
    price: pricing.once,
    per: "once",
    tag: "No subscription",
    points: [
      "Pay once. It never expires.",
    ],
  },
];

function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-peach">
      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The three plans side by side (stacked on phones), yearly first as in the app: in the home page's pricing section. */
export default function PricingPlans() {
  return (
    <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
      {plans.map((plan) => (
        <div key={plan.name} className="flex flex-col rounded-2xl border border-white/10 bg-[#17171A] p-6 text-left">
          <h3 className="text-sm font-semibold tracking-wider text-peach uppercase">{plan.name}</h3>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl leading-none font-extrabold tracking-tight text-white">{plan.price}</span>
            <span className="text-lg text-[#A9A29B]">{plan.per}</span>
          </p>
          <p className="mt-4">
            <span className="inline-flex rounded-full bg-peach/15 px-3 py-1 text-[14px] font-semibold text-peach">{plan.tag}</span>
          </p>
          <ul className="mt-5 space-y-2.5">
            {plan.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[16px] leading-relaxed text-[#BDB6AF]">
                <Tick />
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Romy for Mac's one price, as wide as the three iPhone plans above it (owner, 19 Dec 2026: pricing broken down
 *  for both). One obvious choice, Buy, with a quiet link to the Mac page beside it. */
export function MacPlan() {
  // The license card and the same two choices as /mac (owner, 19 Dec 2026).
  return (
    <div className="rounded-2xl border border-white/10 bg-[#17171A] px-5 py-8 sm:px-8">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1fr]">
        <LicenseCard className="mx-auto w-full max-w-[380px]" />
        <div className="text-center md:text-left">
          <p className="text-[19px] leading-relaxed text-[#BDB6AF]">
            Look people in the eye on every call, with your script under the camera and out of the screen share.
          </p>
          <p className="mt-3 text-[16px] leading-relaxed text-[#BDB6AF]">One payment, no subscription. A lifetime license, updates included.</p>
          <Link href="/mac" className="mt-3 inline-flex min-h-11 items-center text-[16px] font-semibold text-white underline underline-offset-4 hover:text-peach">
            See Romy for Mac
          </Link>
        </div>
      </div>
      <EarlyPricing className="mt-8" />
      <MacActions className="mt-6" />
    </div>
  );
}

/** Every plan has every feature. The free tries aren't sold here (owner, 12 Dec 2026): they're in the app and the terms. */
export function PricingIntro({ className = "" }: { className?: string }) {
  return (
    <p className={`mx-auto max-w-xl text-lg leading-relaxed text-balance text-[#BDB6AF] ${className}`}>
      Every feature in every plan, on iPhone and on Mac.
    </p>
  );
}

import { pricing } from "@/lib/pricing";

const plans = [
  {
    name: "Yearly",
    price: pricing.yearly,
    per: "a year",
    tag: `${pricing.trialDays} days free`,
    points: [
      `Free for the first ${pricing.trialDays} days, then ${pricing.yearly} a year.`,
      "About $1.67 a month.",
      "Renews automatically. Cancel any time in your iPhone's Settings.",
    ],
  },
  {
    name: "Monthly",
    price: pricing.monthly,
    per: "a month",
    tag: `${pricing.trialDays} days free`,
    points: [
      `Free for the first ${pricing.trialDays} days, then ${pricing.monthly} a month.`,
      "Renews automatically. Cancel any time in your iPhone's Settings.",
    ],
  },
  {
    name: "Lifetime",
    price: pricing.once,
    per: "once",
    tag: "No subscription",
    points: [
      "Every feature, yours for good.",
      "Nothing renews, and there's nothing to cancel.",
      "Comes back on a new iPhone with Restore.",
    ],
  },
];

function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-rust">
      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The three plans side by side (stacked on phones), yearly first as in the app: in the home page's pricing section. */
export default function PricingPlans() {
  return (
    <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
      {plans.map((plan) => (
        <div key={plan.name} className="flex flex-col rounded-2xl border border-forest/10 bg-white p-6 text-left shadow-sm">
          <h3 className="text-sm font-semibold tracking-wider text-rust uppercase">{plan.name}</h3>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="font-serif text-6xl leading-none text-forest">{plan.price}</span>
            <span className="text-lg text-gray-600">{plan.per}</span>
          </p>
          <p className="mt-4">
            <span className="inline-flex rounded-full bg-terracotta/10 px-3 py-1 text-[14px] font-semibold text-rust">{plan.tag}</span>
          </p>
          <ul className="mt-5 space-y-2.5">
            {plan.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[16px] leading-relaxed text-gray-700">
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

/** "Every plan has every feature. Start with a free week, or tap Not now in the app for 5 free takes." */
export function PricingIntro({ className = "" }: { className?: string }) {
  return (
    <p className={`mx-auto max-w-xl text-lg leading-relaxed text-balance text-gray-700 ${className}`}>
      Every plan gets every feature. No account, no credits, no watermark, no weekly plan. Try it free for a week, or tap{" "}
      <span className="whitespace-nowrap">Not now</span> in the app for {pricing.freeTakes} free takes. One free week per Apple Account.
    </p>
  );
}

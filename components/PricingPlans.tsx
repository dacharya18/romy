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
      "Pay once, yours for good.",
    ],
  },
];

function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-pop">
      <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The three plans side by side (stacked on phones), yearly first as in the app: in the home page's pricing section. */
export default function PricingPlans() {
  return (
    <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
      {plans.map((plan) => (
        <div key={plan.name} className="flex flex-col rounded-[22px] border-2 border-ink bg-white p-6 text-left">
          <h3 className="text-sm font-extrabold tracking-wider text-ink uppercase">{plan.name}</h3>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-5xl leading-none font-extrabold tracking-tight text-ink">{plan.price}</span>
            <span className="text-lg font-medium text-muted">{plan.per}</span>
          </p>
          <p className="mt-4">
            <span className="inline-flex rounded-full border-2 border-ink bg-sun px-3 py-0.5 text-[14px] font-bold text-ink">{plan.tag}</span>
          </p>
          <ul className="mt-5 space-y-2.5">
            {plan.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[16px] leading-relaxed font-medium text-ink">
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

/** Every plan has every feature. The free tries aren't sold here (owner, 12 Dec 2026): they're in the app and the terms. */
export function PricingIntro({ className = "" }: { className?: string }) {
  return (
    <p className={`mx-auto max-w-xl text-lg leading-relaxed font-medium text-balance text-muted ${className}`}>
      Every feature in every plan. Try it free for a week.
    </p>
  );
}

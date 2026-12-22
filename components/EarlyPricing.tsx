import { macOffer, steps } from "@/lib/macOffer";

/** "Early pricing. 97 left at $29.99, then $39.99." with the three steps under it (owner, 20 Dec 2026, after
 *  slideshow.sh): 97 at $29.99 (owner: "start with 97"), the next 50 at $39.99, then $49.99. The count is real (lib/macOffer.ts) and the
 *  bar empties as licenses go. Gone on the last step, or when the count can't be had: never a made-up number. */
export default async function EarlyPricing({ className = "" }: { className?: string }) {
  const offer = await macOffer();
  if (!offer.counted || offer.left === null) return null;
  const labels = ["First 97", "Next 50", "From then on"];
  return (
    <div className={`mx-auto max-w-[600px] ${className}`}>
      <p className="text-center text-[19px] leading-snug text-balance text-[#A9A29B] sm:text-[21px]">
        <span className="font-bold text-white">Early pricing.</span> {offer.left} left at {offer.price}, then {steps[offer.step + 1].price}.
      </p>
      <div className="mt-6 grid grid-cols-3 gap-4">
        {steps.map((step, i) => {
          const now = i === offer.step;
          const share = now && offer.left !== null ? offer.left / step.licenses : 0;
          return (
            <div key={step.price}>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                {now && <div className="h-full rounded-full bg-peach" style={{ width: `${Math.max(share * 100, 4)}%` }} />}
              </div>
              <p className={`mt-3 text-[20px] font-extrabold sm:text-[24px] ${now ? "text-white" : i < offer.step ? "text-[#6F6963] line-through" : "text-[#A9A29B]"}`}>{step.price}</p>
              <p className={`text-[14px] sm:text-[15px] ${now ? "font-semibold text-peach" : "text-[#A9A29B]"}`}>
                {now ? `${offer.left} left` : labels[i]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

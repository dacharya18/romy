import { macOffer } from "@/lib/macOffer";

/** The Mac license as a card you'd keep in a wallet (owner, 19 Dec 2026, from a picture the owner liked): the price
 *  once, and a key that never expires. The key is masked: real keys are longer than a card line. Tilted a
 *  little, flat with Reduce Motion. */
export default async function LicenseCard({ className = "" }: { className?: string }) {
  const { price } = await macOffer();
  return (
    <div className={`[perspective:1400px] ${className}`} aria-label={`Romy for Mac license, ${price} once. A lifetime license, updates included.`} role="img">
      <div className="license-card relative flex aspect-[1.586/1] w-full flex-col justify-between rounded-[22px] p-5 text-[#1A1614] sm:p-7">
        <div className="flex items-start justify-between">
          <span className="text-[20px] font-extrabold tracking-[-0.03em] sm:text-[22px]">romy</span>
          <span className="rounded-full border border-black/15 bg-white/60 px-3 py-1 text-[13px] font-bold">Lifetime</span>
        </div>
        <div>
          <p className="flex items-baseline gap-2">
            <span className="text-[3.4rem] leading-none font-extrabold tracking-[-0.04em] sm:text-[4.4rem]">{price}</span>
            <span className="text-[18px] font-semibold text-black/45">once</span>
          </p>
          <p className="mt-3 font-mono text-[15px] tracking-wide text-black/75 sm:text-[17px]">ROMY-••••-••••-••••-••••</p>
          <p className="mt-1 text-[13px] font-semibold text-black/50">Lifetime license · updates included</p>
        </div>
      </div>
    </div>
  );
}

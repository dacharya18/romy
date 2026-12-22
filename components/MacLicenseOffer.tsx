import EarlyPricing from "@/components/EarlyPricing";
import LicenseCard from "@/components/LicenseCard";
import LicenseOutcomes from "@/components/LicenseOutcomes";
import { Headline } from "@/components/Marked";
import DownloadForMac from "@/components/DownloadForMac";
import { macOffer } from "@/lib/macOffer";
import { pricing } from "@/lib/pricing";

/** The license on its own (owner, 20 Dec 2026, after slideshow.sh): what you pay and what you get, the early
 *  price, and a button to try it free beside the one to buy (owner, 21 Dec 2026; there was no download here from 20 Dec): "Buy license" on /mac comes to /mac/pricing, where this is
 *  the page; the bottom of /mac and the home page's pricing show it too (`plain`: under their own title). */
export default async function MacLicenseOffer({ heading = "h2", plain = false }: { heading?: "h1" | "h2"; plain?: boolean }) {
  const offer = await macOffer();
  const Title = heading;
  return (
    <section className={plain ? "" : "mx-auto max-w-5xl px-4 py-16"}>
      {!plain && (
        <Title className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">
          <Headline text="One time fee, no more subscriptions" word="no more subscriptions" />
        </Title>
      )}
      <p className={`mx-auto max-w-xl text-center text-[18px] leading-relaxed text-pretty text-[#BDB6AF] ${plain ? "" : "mt-4"}`}>
        Your license never expires, and every update is included.
      </p>
      <div className="mt-12 grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
        <LicenseCard className="mx-auto w-full max-w-[440px]" />
        <LicenseOutcomes />
      </div>
      <EarlyPricing className="mt-14" />
      {/* Try it free or buy, side by side, here too (owner, 21 Dec 2026: the pricing page needs both). */}
      <div className="mx-auto mt-8 max-w-[600px]">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DownloadForMac />
          <a
            href="/mac/buy"
            className="buy-glow inline-flex min-h-16 items-center justify-center rounded-2xl px-5 text-[19px] font-bold whitespace-nowrap text-white"
          >
            Buy a license · {offer.price}
          </a>
        </div>
        <p className="mt-4 text-center text-[15px] leading-relaxed text-[#A9A29B]">
          Try it free first. Paid through Stripe, and your key shows right after checkout. Full refund within {pricing.macRefundDays} days.
        </p>
      </div>
    </section>
  );
}

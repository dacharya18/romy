import EarlyPricing from "@/components/EarlyPricing";
import LicenseCard from "@/components/LicenseCard";
import { Headline } from "@/components/Marked";
import { macOffer } from "@/lib/macOffer";
import { pricing } from "@/lib/pricing";

/** What a license gets you, said as what you can do (owner, 19 Dec 2026: outcomes first, never features). */
const peach = "bg-peach/15 text-peach";
const sand = "bg-[#DDCBB7]/15 text-[#E9D8C8]";
const sage = "bg-[#82896E]/30 text-[#D3D9BE]";
const clay = "bg-[#A86545]/30 text-[#F0B08C]";
const outcomes: [string, string, string, string][] = [
  ["Look people", "in the eye", "on every call", peach],
  ["Keep", "your notes", "out of the screen share", sand],
  ["Never", "go blank", "mid-sentence", sage],
  ["Film", "the video", "you keep putting off", clay],
  ["Turn", "a Word file or PDF", "into your script", sand],
  ["Get", "the voiceover", "done in one sitting", peach],
  ["Sound sure", "in a new language", "", sage],
];

/** The license on its own (owner, 20 Dec 2026, after slideshow.sh): what you pay and what you get, the early
 *  price, and one big button to buy. No download here: "Buy license" on /mac comes to /mac/pricing, where this is
 *  the page; the bottom of /mac and the home page's pricing show it too (`plain`: under their own title). */
export default async function MacLicenseOffer({ heading = "h2", plain = false }: { heading?: "h1" | "h2"; plain?: boolean }) {
  const offer = await macOffer();
  const Title = heading;
  return (
    <section className={plain ? "" : "mx-auto max-w-5xl px-4 py-16"}>
      {!plain && (
        <Title className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">
          Pay once. <Headline text="Know what to say on every call from now on." word="every call" />
        </Title>
      )}
      <p className={`mx-auto max-w-xl text-center text-[18px] leading-relaxed text-pretty text-[#BDB6AF] ${plain ? "" : "mt-4"}`}>
        One payment, no subscription. Your license lasts a lifetime, and every update is included.
      </p>
      <div className="mt-12 grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
        <LicenseCard className="mx-auto w-full max-w-[440px]" />
        <ul className="mx-auto space-y-4 text-[19px] leading-snug text-[#BDB6AF] sm:text-[20px]">
          {outcomes.map(([before, chip, after, tone]) => (
            <li key={chip}>
              {before}
              <span className={`mx-1 inline-block rounded-lg px-2 py-0.5 font-bold ${tone}`}>{chip}</span>
              {after}
            </li>
          ))}
        </ul>
      </div>
      <EarlyPricing className="mt-14" />
      <div className="mx-auto mt-8 max-w-[560px]">
        <a
          href="/mac/buy"
          className="flex min-h-16 w-full items-center justify-center rounded-2xl bg-white px-6 text-[19px] font-bold text-[#141414] shadow-[0_18px_50px_-14px_rgba(232,162,124,0.55)] hover:bg-[#F6F1EA]"
        >
          Buy a license · {offer.price}
        </a>
        <p className="mt-4 text-center text-[15px] leading-relaxed text-[#A9A29B]">
          Paid through Stripe. Your key shows right after checkout. Full refund within {pricing.macRefundDays} days.
        </p>
      </div>
    </section>
  );
}

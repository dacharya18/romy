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
  ["Know", "what comes next", "every time you speak", sage],
  ["Film", "the video", "you keep putting off", clay],
  ["Look good", "in any room", "with a new background", sand],
  ["Turn", "a Word file or PDF", "into your script", sage],
  ["Get", "the voiceover", "done in one sitting", peach],
  ["Sound sure", "in a new language", "", clay],
];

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
          Pay once. <Headline text="Know what to say on camera from now on." word="on camera" />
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
      {/* Against a monthly app, in plain sums (owner, 21 Dec 2026, after Moody's page). Only our own facts and
          arithmetic: no other app's name or price. */}
      <table className="mx-auto mt-14 w-full max-w-[560px] text-left text-[16px]">
        <caption className="sr-only">Romy for Mac compared with a monthly teleprompter app</caption>
        <thead>
          <tr className="text-[14px] text-[#A9A29B]">
            <th scope="col" className="pb-3 font-semibold"><span className="sr-only">What</span></th>
            <th scope="col" className="pb-3 font-semibold">A monthly app</th>
            <th scope="col" className="pb-3 font-bold text-white">Romy for Mac</th>
          </tr>
        </thead>
        <tbody className="text-[#BDB6AF]">
          {[
            ["You pay", "Every month", `${offer.price}, once`],
            ["After a year", "$120 at $10 a month", `Still ${offer.price}`],
            ["Updates", "While you keep paying", "Included for life"],
          ].map(([what, monthly, romy]) => (
            <tr key={what} className="border-t border-white/10">
              <th scope="row" className="py-3 pr-4 font-semibold text-[#A9A29B]">{what}</th>
              <td className="py-3 pr-4">{monthly}</td>
              <td className="py-3 font-bold text-white">{romy}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <EarlyPricing className="mt-14" />
      {/* Try it free or buy, side by side, here too (owner, 21 Dec 2026: the pricing page needs both). */}
      <div className="mx-auto mt-8 max-w-[560px]">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="/mac/download"
            className="inline-flex min-h-16 items-center justify-center gap-2.5 rounded-2xl bg-peach px-6 text-[18px] font-bold text-[#1A1310] hover:bg-[#F0B08C]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
            Download free
          </a>
          <a
            href="/mac/buy"
            className="buy-white inline-flex min-h-16 items-center justify-center rounded-2xl px-6 text-[18px] font-bold"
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

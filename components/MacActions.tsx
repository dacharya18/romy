import { macOffer } from "@/lib/macOffer";

/** The Mac's two choices, side by side and the same size (owner, 19 Dec 2026, from a picture the owner liked): try it
 *  free, or buy the license now. On a narrow phone they stack. No Apple logo: Apple allows it only in its own
 *  badges. The line under them says what you need and what you pay. */
export default async function MacActions({ className = "", note = true }: { className?: string; note?: boolean }) {
  const offer = await macOffer();
  return (
    <div className={className}>
      <div className="mx-auto grid max-w-[520px] grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href="/mac/download"
          className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-peach px-6 text-[17px] font-bold text-[#1A1310] hover:bg-[#F0B08C]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v11" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 20h14" />
          </svg>
          Download for Mac
        </a>
        <a
          href="/mac/pricing"
          className="buy-white inline-flex min-h-14 items-center justify-center rounded-2xl px-6 text-[17px] font-bold"
        >
          Buy license · {offer.price}
        </a>
      </div>
      {note && (
        // Three short facts with ticks, as other Mac apps' pages do, not one long line (owner, 21 Dec 2026:
        // the hero was too busy). Lifetime updates said here too (owner, 21 Dec 2026); the refund is on the pricing page.
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[14px] text-[#A9A29B]">
          {["Free to try", "Pay once", "Lifetime updates included", "macOS 15 or later"].map((fact) => (
            <li key={fact} className="inline-flex items-center gap-1.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 text-peach" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
              {fact}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

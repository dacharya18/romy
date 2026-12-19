import { pricing } from "@/lib/pricing";

/** The Mac's two choices, side by side and the same size (owner, 19 Dec 2026, from a picture the owner liked): try it
 *  free, or buy the license now. On a narrow phone they stack. No Apple logo: Apple allows it only in its own
 *  badges. The line under them says what you need and what you pay. */
export default function MacActions({ className = "" }: { className?: string }) {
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
          href="/mac/buy"
          className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-peach/35 bg-[#17171A] px-6 text-[17px] font-bold text-white shadow-[0_14px_40px_-12px_rgba(232,162,124,0.45)] hover:border-peach"
        >
          Buy license · {pricing.mac}
        </a>
      </div>
      <p className="mt-4 text-center text-[15px] leading-relaxed text-[#A9A29B]">
        <span className="whitespace-nowrap">macOS 15 or later</span> ·{" "}
        <span className="whitespace-nowrap">Pay once, no subscription</span> ·{" "}
        <span className="whitespace-nowrap">Full refund within {pricing.macRefundDays} days</span>
      </p>
    </div>
  );
}

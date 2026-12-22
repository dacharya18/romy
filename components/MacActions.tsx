import DownloadForMac from "@/components/DownloadForMac";
import QuickDemo from "@/components/QuickDemo";
import { WindowsForm } from "@/components/WindowsForm";
import { macOffer } from "@/lib/macOffer";

/** The Mac's two choices, side by side and the same size (owner, 19 Dec 2026, from a picture the owner liked): try it
 *  free, or buy the license now. On a narrow phone they stack. The download is the
 *  off-white button with the Apple logo, and Buy is the same with a moving light (owner, 22 Dec 2026). The line under them says what you need and what you pay.
 *  A Windows PC can't run it, so there it's the form that says when it can (owner, 22 Dec 2026), and a quiet way to the
 *  download for someone who has a Mac too. The hero also has "See quick demo" (owner, 22 Dec 2026): `demo`. */
export default async function MacActions({ className = "", note = true, demo = false }: { className?: string; note?: boolean; demo?: boolean }) {
  const offer = await macOffer();
  return (
    <div className={className}>
      <div className="hidden windows:block">
        <WindowsForm main />
        <a href="/mac/pricing" className="mt-1 inline-flex min-h-11 items-center text-[16px] font-semibold text-[#BDB6AF] underline decoration-white/30 underline-offset-4 hover:text-white">
          Have a Mac too? Get Romy for Mac
        </a>
      </div>
      <div className="windows:hidden">
      <div className="mx-auto grid max-w-[560px] grid-cols-1 gap-3 sm:grid-cols-2">
        <DownloadForMac />
        <a
          href="/mac/pricing"
          className="buy-glow inline-flex min-h-16 items-center justify-center rounded-2xl px-5 text-[19px] font-bold whitespace-nowrap"
        >
          Buy license · {offer.price}
        </a>
      </div>
      {demo && (
        <div className="mt-6">
          <QuickDemo />
        </div>
      )}
      {note && (
        // Three short facts with ticks, as other Mac apps' pages do, not one long line (owner, 21 Dec 2026:
        // the hero was too busy). Lifetime updates said here too (owner, 21 Dec 2026); the refund is on the pricing page.
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[14px] text-[#A9A29B]">
          {["Free to try", "One time fee", "Lifetime updates included", "macOS 15 or later"].map((fact) => (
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
    </div>
  );
}

/** The two ways to get Romy, side by side (owner, 21 Dec 2026): the iPhone app on the App Store, coming soon
 *  until launch (a dark button with a clear edge that says so and goes nowhere yet; it becomes the App Store link at launch), and
 *  the Mac, which goes to its page, where it can be downloaded free or bought (owner, 21 Dec 2026). No Apple logo: Apple allows it only inside
 *  its own badge. On a narrow phone they stack. */
export default function AppStoreSoon({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto grid w-full max-w-[460px] grid-cols-1 gap-3 min-[420px]:grid-cols-2 ${className}`}>
      <span
        role="link"
        aria-disabled="true"
        aria-label="iPhone app on the App Store, coming soon"
        className="inline-flex min-h-14 cursor-default flex-col items-center justify-center rounded-2xl border border-white/25 bg-[#1C1C20] px-5 text-white"
      >
        <span className="text-[12px] leading-none font-semibold text-white/80">Coming soon to the</span>
        <span className="mt-1 text-[17px] leading-none font-bold">App Store</span>
      </span>
      <a
        href="/mac"
        className="inline-flex min-h-14 flex-col items-center justify-center rounded-2xl bg-peach px-5 text-[#1A1310] hover:bg-[#F0B08C]"
      >
        <span className="text-[12px] leading-none font-semibold text-[#1A1310]/75">Get it for</span>
        <span className="mt-1 text-[17px] leading-none font-bold">Mac</span>
      </a>
    </div>
  );
}

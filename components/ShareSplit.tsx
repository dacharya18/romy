import { Headline } from "@/components/Marked";

/** The screen-share moment (owner, 21 Dec 2026, after Moody's page): the same screen twice, what you see
 *  with your script under the camera, and what people on the call see, without it. Drawn, not a screenshot. */
function Screen({ withScript, label }: { withScript: boolean; label: string }) {
  return (
    <figure className="w-full">
      <div className="rounded-[1rem] bg-[#0E0E10] p-[6px] shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.7rem] bg-[#F6F1EA]">
          {/* A slide being presented. */}
          <div className="absolute inset-x-[10%] top-[30%]">
            <div className="h-3 w-[55%] rounded-full bg-[#264025]" />
            <div className="mt-3 h-2 w-[80%] rounded-full bg-[#264025]/25" />
            <div className="mt-2 h-2 w-[70%] rounded-full bg-[#264025]/25" />
            <div className="mt-6 flex items-end gap-2">
              {[40, 62, 52, 80].map((h) => (
                <div key={h} className="w-[12%] rounded-t-md bg-[#A86545]/80" style={{ height: `${h}px` }} />
              ))}
            </div>
          </div>
          {/* The notch, and under it the script, only on your own screen. */}
          <div className="absolute top-0 left-1/2 h-[6%] w-[16%] -translate-x-1/2 rounded-b-md bg-black" />
          {withScript && (
            <div className="absolute top-0 left-1/2 w-[46%] -translate-x-1/2 rounded-b-xl bg-black px-3 pt-[7%] pb-2 text-center text-[clamp(8px,1.2vw,12px)] leading-snug font-bold">
              <span className="text-peach">Revenue grew 8 percent,</span> <span className="text-white">and most of it came from the new plan.</span>
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[15px] font-semibold text-[#BDB6AF]">{label}</figcaption>
    </figure>
  );
}

export default function ShareSplit() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className="text-center text-[2rem] leading-tight font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.6rem]">
        <Headline text="Keep your notes to yourself" word="to yourself" />
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-[#BDB6AF]">
        Share your whole screen, record it or take a screenshot, and Romy isn&rsquo;t in any of them. Check what others see shows you exactly what your share shows, before the call starts.
      </p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <Screen withScript label="What you see" />
        <Screen withScript={false} label="What they see" />
      </div>
    </section>
  );
}

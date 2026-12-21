import type { ReactNode } from "react";
import { Headline } from "@/components/Marked";

/** The /mac page after the hero (owner, 21 Dec 2026: "short, great outcomes, not a lot of scrolling, keywords
 *  and title points, not long descriptions"): the mess without Romy against one calm screen with it, then
 *  everything it does as short tiles: what you can do, then how (owner, 21 Dec 2026: "wording that is user outcome friendly and understood by real users";
 *  never "lost your place"). Only what the Mac app does. */

const card = "rounded-2xl border border-white/10 bg-[#141416]";
const heading = "text-center text-[2rem] leading-tight font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.6rem]";

/** Grey lines standing in for text. */
function Lines({ widths, tone = "bg-gray-300" }: { widths: number[]; tone?: string }) {
  return (
    <>
      {widths.map((w, i) => (
        <div key={i} className={`mt-1 h-[3px] rounded-full ${tone}`} style={{ width: `${w}%` }} />
      ))}
    </>
  );
}

/** The slide being shared, drawn plainly. */
function Slide() {
  return (
    <div className="absolute inset-x-[12%] top-[32%]">
      <div className="h-2.5 w-[50%] rounded-full bg-[#264025]" />
      <div className="mt-2.5 h-1.5 w-[78%] rounded-full bg-[#264025]/25" />
      <div className="mt-1.5 h-1.5 w-[64%] rounded-full bg-[#264025]/25" />
    </div>
  );
}

function Screen({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="rounded-[0.9rem] bg-[#0E0E10] p-[5px] shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6rem] bg-[#F6F1EA]">
          {children}
          <div className="absolute top-0 left-1/2 h-[6%] w-[16%] -translate-x-1/2 rounded-b-md bg-black" />
        </div>
      </div>
    </div>
  );
}

/** Without Romy: notes in every corner, the slide buried under them. */
function Mess() {
  return (
    <Screen>
      <Slide />
      {/* A notes document over the left of the slide. */}
      <div className="absolute top-[14%] left-[3%] w-[40%] -rotate-1 rounded-md border border-gray-300 bg-white p-2 shadow-lg">
        <div className="mb-1 flex gap-1">
          {["bg-red-400", "bg-amber-400", "bg-green-500"].map((c) => (
            <span key={c} className={`h-1.5 w-1.5 rounded-full ${c}`} />
          ))}
        </div>
        <Lines widths={[92, 80, 95, 70, 88, 60, 90, 76]} />
        {/* Where was I? */}
        <div className="mt-1 h-[3px] w-[64%] rounded-full bg-red-400" />
        <Lines widths={[84, 92, 58]} />
      </div>
      {/* A second document on the right. */}
      <div className="absolute top-[30%] right-[3%] w-[36%] rotate-2 rounded-md border border-gray-300 bg-white p-2 shadow-lg">
        <Lines widths={[90, 74, 86, 66, 92, 54, 80]} />
      </div>
      {/* Sticky notes. */}
      <div className="absolute bottom-[6%] left-[8%] w-[20%] -rotate-6 bg-[#FFE27A] p-1.5 shadow-md">
        <Lines widths={[90, 70, 80]} tone="bg-amber-700/40" />
      </div>
      <div className="absolute right-[24%] bottom-[8%] w-[17%] rotate-3 bg-[#FFD1A8] p-1.5 shadow-md">
        <Lines widths={[85, 65]} tone="bg-orange-800/40" />
      </div>
      <div className="absolute top-[8%] right-[6%] w-[15%] rotate-6 bg-[#FFE27A] p-1.5 shadow-md">
        <Lines widths={[80, 60]} tone="bg-amber-700/40" />
      </div>
    </Screen>
  );
}

/** With Romy: the slide alone, the script under the camera. */
function Calm() {
  return (
    <Screen>
      <Slide />
      <div className="absolute top-0 left-1/2 w-[48%] -translate-x-1/2 rounded-b-xl bg-black px-2 pt-[7%] pb-1.5 text-center text-[clamp(7px,1.05vw,11px)] leading-snug font-bold">
        <span className="text-peach">Thanks for joining.</span> <span className="text-white">Here&rsquo;s where the launch stands.</span>
      </div>
    </Screen>
  );
}

export function WithoutWith() {
  const sides = [
    { title: "Without Romy", picture: <Mess />, points: ["You look away to read", "You stop to find your notes", "Everyone sees your notes", "Windows all over your screen"] },
    { title: "With Romy", picture: <Calm />, points: ["You look right at people", "You always know what's next", "Only you see your notes", "One clean screen"] },
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h2 className={heading}>
        <Headline text="Look at people, not your notes" word="not your notes" />
      </h2>
      <div className="mt-9 grid gap-5 md:grid-cols-2">
        {sides.map(({ title, picture, points }, i) => (
          <div key={title} className={`${card} p-6 sm:p-7`}>
            <h3 className={`text-2xl font-extrabold ${i ? "text-peach" : "text-[#A9A29B]"}`}>{title}</h3>
            <div className="mt-5 mb-6">{picture}</div>
            <ul className="grid gap-x-4 gap-y-2 text-[16px] font-semibold sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {points.map((point) => (
                <li key={point} className={`flex items-center gap-2 ${i ? "text-white" : "text-[#A9A29B]"}`}>
                  <span aria-hidden="true" className={`text-[15px] ${i ? "text-peach" : "text-red-400"}`}>
                    {i ? "✓" : "✕"}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Everything it does, a keyword and a few words each (it replaces four longer sections). */
export function Features() {
  const features: [string, string][] = [
    ["Talk at your own pace", "It follows your voice and waits for you"],
    ["Look right at people", "Your words sit under the camera"],
    ["Share your screen", "Nobody else sees your script"],
    ["Change what's behind you", "Blur, a new room or a green screen"],
    ["Use the script you have", "Word, PowerPoint, PDF or text"],
    ["Speed up or slow down", "Press an arrow key while you talk"],
    ["Use your clicker", "It moves your script line by line"],
    ["Control it mid-call", "Start and pause from any app"],
    ["Film yourself", "Record, trim and save in one place"],
    ["Post with captions", "Made from what you said"],
    ["Record a voiceover", "Hands free, ready for any editor"],
    ["Practice out loud", "Nothing gets recorded"],
    ["Speak a new language", "Hear each line, then say it back"],
    ["Make it easy to read", "Pick the size, font and colors"],
    ["Use any screen", "MacBook, iMac or a second display"],
    ["Keep it to yourself", "Voice and scripts stay on your Mac"],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h2 className={heading}>
        <Headline text="Everything a teleprompter for Mac should do" word="should do" />
      </h2>
      <ul className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {features.map(([title, text]) => (
          <li key={title} className={`${card} px-4 py-3.5`}>
            <h3 className="text-[16px] font-bold text-white">{title}</h3>
            <p className="mt-0.5 text-[14px] text-[#A9A29B]">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

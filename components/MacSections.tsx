import { Headline } from "@/components/Marked";

/** The /mac page's sections after the hero (owner, 21 Dec 2026: "combine Moody, Notchie and Aira, their sites
 *  look very clean"): what changes with Romy, four moments every presenter knows, the controls, privacy, more
 *  than a teleprompter, and how to start. Our own words, only what the Mac app does. */

const card = "rounded-2xl border border-white/10 bg-[#141416]";
const heading = "text-center text-[2rem] leading-tight font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.6rem]";
const lead = "mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-pretty text-[#BDB6AF]";

/** A laptop drawn in a few lines: a slide, and the script under the camera or on a second screen. */
function Laptop({ script, side }: { script: boolean; side?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="rounded-[0.9rem] bg-[#0E0E10] p-[5px] shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6rem] bg-[#F6F1EA]">
          <div className="absolute inset-x-[12%] top-[32%]">
            <div className="h-2.5 w-[50%] rounded-full bg-[#264025]" />
            <div className="mt-2.5 h-1.5 w-[78%] rounded-full bg-[#264025]/25" />
            <div className="mt-1.5 h-1.5 w-[64%] rounded-full bg-[#264025]/25" />
          </div>
          <div className="absolute top-0 left-1/2 h-[6%] w-[16%] -translate-x-1/2 rounded-b-md bg-black" />
          {script && (
            <div className="absolute top-0 left-1/2 w-[48%] -translate-x-1/2 rounded-b-xl bg-black px-2 pt-[7%] pb-1.5 text-center text-[clamp(7px,1.05vw,11px)] leading-snug font-bold">
              <span className="text-peach">Thanks for joining.</span> <span className="text-white">Here&rsquo;s where the launch stands.</span>
            </div>
          )}
        </div>
      </div>
      {side && (
        <div className="absolute -right-3 -bottom-4 w-[42%] rounded-lg border border-white/15 bg-white p-2 shadow-xl sm:-right-6">
          {[90, 70, 84, 60, 76].map((w) => (
            <div key={w} className="mt-1 h-1 rounded-full bg-gray-300" style={{ width: `${w}%` }} />
          ))}
          <p className="mt-1.5 text-[9px] font-semibold text-gray-500">Notes on another screen</p>
        </div>
      )}
    </div>
  );
}

export function WithoutWith() {
  const rows: [string, string[]][] = [
    ["Without Romy", ["Eyes drift to notes beside the slides", "You lose the thread when you look back", "Needs a second screen or paper"]],
    ["With Romy", ["Your words sit right under the camera", "It moves with your voice and waits when you pause", "Works on one screen, out of the share"]],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className={heading}>
        <Headline text="Look at people, not your notes" word="not your notes" />
      </h2>
      <p className={lead}>Notes off to the side pull your eyes away from the camera. Romy puts them where your eyes already are.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {rows.map(([title, points], i) => (
          <div key={title} className={`${card} p-6 sm:p-8`}>
            <h3 className={`text-2xl font-extrabold ${i ? "text-peach" : "text-[#A9A29B]"}`}>{title}</h3>
            <div className="mt-6 mb-8">
              <Laptop script={i === 1} side={i === 0} />
            </div>
            <ul className="space-y-2.5 text-[16px] text-[#BDB6AF]">
              {points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i ? "bg-peach" : "bg-white/30"}`} />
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

export function Moments() {
  const moments: [string, string, string][] = [
    ["Ten minutes before the call", "Paste your notes or open the Word file, PDF or deck. Romy turns it into a script, points and all.", "Ready in seconds"],
    ["While you talk", "Romy follows your voice and waits while you think. Point at it to pause. No buttons to look for.", "Keep your eyes up"],
    ["When someone asks a question", "Answer it, then pick up where you were. Romy finds your place as you start talking again, or Up and Down move a line.", "Go off script and come back"],
    ["When you share your screen", "They see your slides. You see your notes. Romy stays out of the share and out of recordings.", "Only you see it"],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className={heading}>
        <Headline text="Made for the moments that go wrong" word="go wrong" />
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {moments.map(([moment, text, outcome]) => (
          <div key={moment} className={`${card} p-6`}>
            <p className="text-[14px] font-semibold text-[#A9A29B]">{moment}</p>
            <h3 className="mt-2 text-xl font-extrabold text-white">{outcome}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-[#BDB6AF]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Controls() {
  const controls: [string, string][] = [
    ["Speed on the go", "Left and Right make it faster or slower while it scrolls by itself."],
    ["Your clicker works", "Page Up and Page Down move a line, so a presentation remote steps through it."],
    ["From any app", "Control-Option and Space or an arrow start, pause and move it without leaving your slides."],
    ["In the menu bar", "Start, pause, hide and close it from the top of the screen."],
    ["Any screen", "Hang it under the camera of the screen you pick, or float it anywhere."],
    ["Easy on the eyes", "Pick the text size, font, color and how see-through it is."],
    ["Know how far you are", "A thin line along the bottom and the time left."],
    ["Cues in the script", "Write [pause] or [smile] and they show in color, never read out."],
    ["Show it in a demo", "Turn off hiding from screen shares when you want people to see it."],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className={heading}>
        <Headline text="In control without looking away" word="without looking away" />
      </h2>
      <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {controls.map(([title, text]) => (
          <li key={title}>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="mt-1 text-[16px] leading-relaxed text-[#BDB6AF]">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Privacy() {
  const points: [string, string][] = [
    ["Understood on your Mac", "Your voice is heard on your Mac and never sent anywhere."],
    ["Out of the share", "Hidden from screen shares, recordings and screenshots."],
    ["No account", "Download it and open it. Nothing to sign up for."],
    ["Your scripts stay here", "Kept on your Mac, not in someone's cloud."],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <div className={`${card} grid gap-8 p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-4`}>
        {points.map(([title, text]) => (
          <div key={title}>
            <h3 className="text-[17px] font-bold text-white">{title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#BDB6AF]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MoreThan() {
  const extras: [string, string][] = [
    ["Film the video you keep putting off", "Record yourself with your Mac's camera, in a few short shots, the words by the lens."],
    ["Get the voiceover done in one sitting", "Read into the mic hands-free while the words follow your voice. Saved as a WAV file."],
    ["Walk into the call ready", "Read it out loud first with nothing recorded, so the words feel like yours."],
    ["Sound sure in a new language", "Romy says each sentence, then listens while you say it back."],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className={heading}>More than a teleprompter</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {extras.map(([title, text]) => (
          <div key={title} className={`${card} p-6`}>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="mt-1.5 text-[16px] leading-relaxed text-[#BDB6AF]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GetStarted() {
  const steps: [string, string][] = [
    ["Download", "Free to try, no account."],
    ["Drag to Applications", "Like any Mac app."],
    ["Open a script", "Paste it, type it or open a file, then Show Under Camera."],
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className={heading}>Ready in a minute</h2>
      <ol className="mt-10 grid gap-5 sm:grid-cols-3">
        {steps.map(([title, text], i) => (
          <li key={title} className={`${card} p-6`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-peach text-[15px] font-extrabold text-[#1A1310]">{i + 1}</span>
            <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
            <p className="mt-1 text-[16px] leading-relaxed text-[#BDB6AF]">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

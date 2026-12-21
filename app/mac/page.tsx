import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutNotice from "@/components/CheckoutNotice";
import EarlyPricing from "@/components/EarlyPricing";
import LicenseCard from "@/components/LicenseCard";
import MacActions from "@/components/MacActions";
import MacHero from "@/components/MacHero";
import { Headline } from "@/components/Marked";
import { pricing } from "@/lib/pricing";
import { pageMeta } from "@/lib/site";

// Outcome first, then how (owner, 19 Dec 2026: "give users the output not the features").
export const metadata: Metadata = pageMeta(
  "Romy for Mac: know what to say on every call",
  "Look people in the eye and sound sure of every word on calls, demos and videos. Your script sits under your Mac's camera, follows your voice and stays off the screen share. $29.99 once.",
  "/mac",
);

// What the Mac gets someone, then how (owner, 11 and 19 Dec 2026: the outcome, never the feature, as the
// headline, and never "lose your place"). Only what the Mac app was seen doing (19 Dec 2026).
const features: { title: string; word: string; text: string }[] = [
  {
    title: "Look people in the eye",
    word: "in the eye",
    text: "Your words hang right under your Mac's camera, two or three lines at a time, so your eyes stay close to the lens instead of drifting to notes at the side of the screen.",
  },
  {
    title: "Keep your notes to yourself",
    word: "to yourself",
    text: "Share your whole screen, record it or take a screenshot, and Romy isn't in any of them. Check what others see shows you exactly what your share shows, before the call starts.",
  },
  {
    title: "Never blank mid-sentence",
    word: "blank",
    text: "The next words are always under the camera. Romy listens and moves with you, and waits while you stop to think. What you say is understood on your Mac and never sent anywhere.",
  },
  {
    title: "Make the video you keep putting off",
    word: "putting off",
    text: "Film yourself with your Mac's camera or webcam, the words by the lens. Do it in a few short shots, then save it or share it.",
  },
  {
    title: "Present like you know it by heart",
    word: "by heart",
    text: "Keep your talk or a few points in view while you present. Point at it to pause, make it bigger, or drag it anywhere. The arrow keys step through it, and shortcuts work from any app.",
  },
  {
    title: "Your script, ready in seconds",
    word: "ready in seconds",
    text: "Open a Word file, a PDF, Markdown or a PowerPoint deck, and its words or speaker notes become your script, points and all.",
  },
];

// More of what someone gets from Romy on the Mac, as a plain list.
const extras: [string, string][] = [
  ["Walk into the call ready", "Read it out loud first with nothing recorded, so the words feel like yours."],
  ["Get the voiceover done in one sitting", "Read into the mic, hands-free, while the words follow your voice. Saved as a WAV file."],
  ["Hear it before anyone else does", "Romy reads your script to you in a natural voice, so clunky lines show up early."],
  ["Say it with confidence in a new language", "Romy says each sentence, then listens while you say it back."],
];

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

const questions: [string, string][] = [
  [
    "Can I try it before I buy?",
    "Yes. Download it free and use it on your next few calls and videos. When you're ready, buy a license in the app or here, and it unlocks with one click.",
  ],
  [
    "Is it a subscription?",
    "No. You pay once, and the license lasts a lifetime.",
  ],
  [
    "Are updates included?",
    "Yes, every one. Romy tells you when there's a new version and installs it with one click. Your license carries over.",
  ],
  [
    "How do I get my license key?",
    "It's shown right after checkout, with a button that unlocks Romy in one click. You can also paste it into Romy when it asks.",
  ],
  [
    "Can I use it on more than one Mac?",
    "Yes. One license works on your own Macs. Your scripts stay on each Mac and aren't synced between them. If we see a key being shared around or resold, we switch it off, and we may not refund it.",
  ],
  [
    "Can I get a refund?",
    `Yes. If Romy isn't right for you, email romy@novarasolutions.app within ${pricing.macRefundDays} days of buying and you'll get a full refund. No questions asked.`,
  ],
  [
    "Will people on my call see my script?",
    "No. Romy keeps all its windows out of screen shares, screenshots and screen recordings. Apple can change how screen capture works in an update, so Romy's Check what others see button shows you exactly what your share shows, before the call. A screen mirrored to a TV or projector shows everything, Romy included.",
  ],
  [
    "Does my iPhone plan cover the Mac?",
    "No. Romy for Mac and Romy for iPhone are separate purchases, each with its own scripts.",
  ],
  [
    "Which Macs does it run on?",
    "Any Mac with macOS 15 Sequoia or later. Writing help needs macOS 26 and Apple Intelligence, and captions need macOS 26: on an older Mac, Romy says so when you tap them, and everything else works.",
  ],
  [
    "Is there a version for Windows or my phone?",
    "Not for Windows. On iPhone there's Romy for iPhone, coming soon to the App Store, sold separately.",
  ],
  [
    "I lost my license key",
    "Email romy@novarasolutions.app from the address you paid with and we'll send it again.",
  ],
];

export default function MacPage() {
  return (
    <main>
      <MacHero>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-balance text-[#BDB6AF] sm:text-xl lg:mt-3">
          Look people in the eye and sound sure of every word.
        </p>
        {/* Try it free or buy the license, side by side (owner, 19 Dec 2026). */}
        <MacActions className="mt-8 lg:mt-5" />
        <Suspense fallback={null}>
          <CheckoutNotice />
        </Suspense>
      </MacHero>

      {features.map((feature) => (
        <section key={feature.title} className="mx-auto max-w-3xl px-4 py-10 text-center">
          <h2 className="text-[2rem] font-extrabold tracking-[-0.025em] leading-tight text-balance text-white sm:text-[2.6rem]">
            <Headline text={feature.title} word={feature.word} />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#BDB6AF]">{feature.text}</p>
        </section>
      ))}

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Also in Romy for Mac</h2>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-x-14 gap-y-8 sm:grid-cols-2">
            {extras.map(([title, text]) => (
              <li key={title}>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-[#BDB6AF]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The license as a card, what it gets you beside it, then the same two choices (owner, 19 Dec 2026). */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">
          Pay once. <Headline text="Know what to say on every call from now on." word="every call" />
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-[18px] leading-relaxed text-pretty text-[#BDB6AF]">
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
        <MacActions className="mt-8" note={false} />
        <p className="mt-4 text-center text-[15px] leading-relaxed text-[#A9A29B]">
          Paid through Stripe. Your key shows right after checkout. Full refund within {pricing.macRefundDays} days.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-6">
        <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Common questions</h2>
        <div className="mt-6 space-y-3">
          {questions.map(([question, answer], i) => (
            <details key={question} open={i < 2} className="group rounded-2xl border border-white/10 bg-[#17171A] p-5">
              <summary className="cursor-pointer list-none text-lg font-bold text-white marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {question}
                  <span aria-hidden="true" className="text-peach transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                </span>
              </summary>
              <p className="mt-3 text-[17px] leading-relaxed text-[#BDB6AF]">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

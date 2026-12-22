import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutNotice from "@/components/CheckoutNotice";
import MacBackgrounds from "@/components/MacBackgrounds";
import MacActions from "@/components/MacActions";
import MacHero from "@/components/MacHero";
import MacLicenseOffer from "@/components/MacLicenseOffer";
import { WithoutWith } from "@/components/MacSections";
import MacFilm from "@/components/MacFilm";
import { WindowsLater } from "@/components/WindowsForm";
import { macOffer } from "@/lib/macOffer";
import { pricing } from "@/lib/pricing";
import { pageMeta, site } from "@/lib/site";

// Outcome first, then how (owner, 19 Dec 2026: "give users the output not the features").
// Search (owner, 21 Dec 2026: "optimize for people searching for a teleprompter for Mac"): the words people
// type lead the title and the description; the page itself still leads with the outcome.
export const metadata: Metadata = pageMeta(
  "Teleprompter for Mac That Follows Your Voice",
  "Romy is a teleprompter for Mac that sits right under your camera, follows your voice and stays out of screen shares. For videos, calls, demos and webinars. Free to try, then a one time fee.",
  "/mac",
);

/** Its answer has a link to the form at the bottom of the page. */
const windowsQuestion = "Is there a version for Windows or my phone?";

const questions: [string, string][] = [
  [
    "How is Romy different from other teleprompters for Mac?",
    "It sits right under the camera, so you look at people while you read. It follows your voice and waits when you pause, stays out of screen shares and opens Word, PDF and PowerPoint files. It can also film you with a new background, record a voiceover or help you practice. You pay once.",
  ],
  [
    "Can I try it before I buy?",
    "Yes. Download it and use it free on your next few calls and videos. When you're ready, buy a license in the app or here, and it unlocks with one click.",
  ],
  [
    "Is it a subscription?",
    "No. You pay once, and the license lasts a lifetime.",
  ],
  [
    "Are updates included?",
    "Yes, for life. Every new version is included: Romy tells you when there's a new version and installs it with one click. Your license carries over.",
  ],
  [
    "Can I use it on more than one Mac?",
    "Yes. One license works on your own Macs. Your scripts stay on each Mac and aren't synced between them. If we see a key being shared around or resold, we switch it off, and we may not refund it.",
  ],
  [
    "Can I get a refund?",
    `If something in Romy doesn't work on your Mac, email romy@novarasolutions.app and we'll help you fix it. If we can't, you get a full refund within ${pricing.macRefundDays} days of buying. You can try Romy free first, so we don't refund a change of mind, unless the law where you live gives you that right.`,
  ],
  [
    "Will people on my call see my script?",
    "No. Romy keeps all its windows out of screen shares, screenshots and screen recordings. Apple can change how screen capture works in an update, so Romy's Check what others see button shows you exactly what your share shows, before the call. A screen mirrored to a TV or projector shows everything, Romy included. For a demo, turn off Hide Romy from screen shares in Settings.",
  ],
  [
    "Can I change the background behind me?",
    "Yes, in the videos you record. Blur your room, pick one of the backgrounds that come with Romy, use your own picture, or choose a green screen to add something else in your video editor. You don't need a real green screen. Your original recording is kept, so you can change your mind later. In a live call, use the background setting in your call app.",
  ],
  [
    "Does it work with my video call app?",
    "Yes. Romy sits on your screen, not inside the call, so it works with any video call, webinar or recording app that uses your Mac's camera.",
  ],
  [
    "Does it work on an iMac, an external screen or a Mac without a notch?",
    "Yes. Romy hangs from the top of the screen with the camera, the built-in one at first. Move it to another screen once and it opens there from then on, or drag it anywhere you like. Without a notch, it hangs from the top middle, under the camera.",
  ],
  [
    "What does Romy need permission for?",
    "The microphone and speech recognition, so it can follow your voice, and the camera when you record. It never asks for Accessibility, and it works offline apart from license and update checks. Check what others see asks to record the screen only when you use it, so it can show you your share.",
  ],
  [
    "Which Macs does it run on?",
    "Any Mac with macOS 15 Sequoia or later, Apple silicon or Intel. Writing help needs macOS 26 and Apple Intelligence, and captions need macOS 26: on an older Mac, Romy says so when you tap them, and everything else works.",
  ],
  [
    windowsQuestion,
    "Not on Windows yet. Leave your email and we'll let you know when it's available. On iPhone there's Romy for iPhone, coming soon to the App Store, sold separately: a Mac license doesn't cover it.",
  ],
  [
    "I lost my license key",
    "Email romy@novarasolutions.app from the address you paid with and we'll send it again.",
  ],
];

export default async function MacPage() {
  const offer = await macOffer();
  // What search engines read about the app and its questions.
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Romy for Mac",
        alternateName: "Romy Teleprompter for Mac",
        url: `${site}/mac`,
        image: `${site}/app-icon.png`,
        operatingSystem: "macOS 15 or later",
        applicationCategory: "BusinessApplication",
        description: "A teleprompter for Mac that sits under the camera, follows your voice and stays out of screen shares, for videos, calls, demos and webinars.",
        offers: { "@type": "Offer", price: offer.price.replace("$", ""), priceCurrency: "USD", url: `${site}/mac/pricing` },
        publisher: { "@type": "Organization", name: "Novara LLC" },
      },
      {
        "@type": "FAQPage",
        mainEntity: questions.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      },
    ],
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
      <MacHero>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-balance text-[#BDB6AF] sm:text-xl lg:mt-3">
          The teleprompter for Mac that sits under your camera and follows your voice, in videos, calls and demos.
        </p>
        {/* Try it free or buy the license, side by side (owner, 19 Dec 2026). */}
        <MacActions className="mt-8 lg:mt-5" demo />
        <Suspense fallback={null}>
          <CheckoutNotice />
        </Suspense>
        {/* The film first, then the switch between the two screens (owner, 21 Dec 2026). */}
        <MacFilm />
      </MacHero>

      <WithoutWith />
      <MacBackgrounds />

      {/* The license, what it gets you and one way to buy it (owner, 20 Dec 2026: no download here). */}
      <MacLicenseOffer />

      <section className="mx-auto max-w-3xl px-4 py-6">
        <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Common questions</h2>
        <div className="mt-6 space-y-3">
          {questions.map(([question, answer], i) => (
            <details key={question} className="group rounded-2xl border border-white/10 bg-[#17171A] p-5">
              <summary className="cursor-pointer list-none text-lg font-bold text-white marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {question}
                  <span aria-hidden="true" className="text-peach transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                </span>
              </summary>
              <p className="mt-3 text-[17px] leading-relaxed text-[#BDB6AF]">{answer}</p>
              {question === windowsQuestion && (
                <a href="#windows" className="mt-1 inline-flex min-h-11 items-center text-[17px] font-semibold text-peach underline underline-offset-4">
                  Notify me about Windows
                </a>
              )}
            </details>
          ))}
        </div>
        <p className="mt-6 text-center">
          <a href="/mac/help" className="inline-flex min-h-11 items-center text-[17px] font-semibold text-peach underline underline-offset-4">
            How to use Romy on your Mac
          </a>
        </p>
      </section>
      <WindowsLater />
    </div>
  );
}

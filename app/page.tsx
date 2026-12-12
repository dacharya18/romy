import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AppStoreSoon from "@/components/AppStoreSoon";
import { Headline } from "@/components/Marked";
import PricingPlans, { PricingIntro } from "@/components/PricingPlans";
import RotatingHero from "@/components/RotatingHero";
import { pricing } from "@/lib/pricing";

const steps = [
  ["Add your script", "Paste it, type it, or get a first draft from a topic."],
  ["Hit record and talk", "The words sit under the lens and wait when you pause."],
  ["Post it", "Add captions, then save or share."],
];

// Each picture is a real screen in a phone with one real piece of it lifted out, drawn by the app repo's
// scripts/store/store-posters.swift in its "web" mode (the same art as the App Store pictures, without their headlines).
type Feature = { title: string; underline: string; text: string; art: string; alt: string };

const features: Feature[] = [
  {
    title: "Look at the camera, not your notes",
    underline: "camera",
    text: "The line you're reading sits right under the lens, so your eyes stay on your viewers. Romy also tells you when the phone is at eye level.",
    art: "/art/2026-12-12/eye-line.png",
    alt: "Romy's camera with the script under the lens over a woman's face (an illustration, made with AI) and the note Eyes level with the lens, shown larger beside the phone",
  },
  {
    title: "Never lose your place",
    underline: "place",
    text: "Romy listens and scrolls with you. Pause or go off script and it waits. Rather have a steady scroll? Pick Auto and set the speed.",
    art: "/art/2026-12-12/keeps-up.png",
    alt: "Romy's camera before recording, a woman on it (an illustration, made with AI), with the choice of following your voice or scrolling by itself at 1x, shown larger beside the phone",
  },
  {
    title: "Sound like you, not a script",
    underline: "you",
    text: "Write a few points instead of every word and talk around them. Romy moves on when you start the next one.",
    art: "/art/2026-12-12/points.png",
    alt: "A few points on Romy's camera over a woman filming (an illustration, made with AI), the one being talked about in a soft box, shown larger",
  },
  {
    title: "Speak English. Post in Spanish",
    underline: "Spanish",
    text: "Or French, Japanese and 20+ more. The captions come from what you said, translated on your iPhone.",
    art: "/art/2026-12/other-language-es.png",
    alt: "A take playing in Romy with Spanish captions, the caption lo que era shown larger beside the phone",
  },
  {
    title: "Cut the ums. Post it today",
    underline: "today",
    text: "Cut the pauses, \"um\"s and false starts in one tap. Add captions and it's ready to post.",
    art: "/art/2026-12-12/cut-ums.png",
    alt: "A take of a woman (an illustration, made with AI) in Romy, offering to make it 5 seconds shorter by cutting pauses, shown larger beside the phone",
  },
];

// The same script that follows your voice, used to practice rather than film.
const practice: Feature[] = [
  {
    title: "Speak it with confidence",
    underline: "confidence",
    text: "For learning a language or working on an accent. Pick Repeat: Romy says each sentence in a natural voice, then you say it back.",
    art: "/art/2026-12/repeat.png",
    alt: "Romy's Repeat practice: a sentence on screen and Your turn, shown larger beside the phone",
  },
  {
    title: "Practice until it flows",
    underline: "flows",
    text: "For voice actors and narrators. Rehearse hands-free with Read, then record just your voice with Voiceover, saved as a WAV file.",
    art: "/art/2026-12/voice-actors.png",
    alt: "Romy recording a voiceover, the words already read in peach and the timer shown larger beside the phone",
  },
];

function FeatureRow({ feature, flip }: { feature: Feature; flip: boolean }) {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16">
      <div className={`text-center md:text-left ${flip ? "md:order-2" : ""}`}>
        <h2 className="text-[2.15rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-ink sm:text-5xl">
          <Headline text={feature.title} word={feature.underline} />
        </h2>
        <p className="mt-4 text-lg leading-relaxed font-medium text-muted">{feature.text}</p>
      </div>
      <div className="mx-auto w-full max-w-[330px] md:max-w-[370px]">
        <Image src={feature.art} alt={feature.alt} width={660} height={1280} className="h-auto w-full" />
      </div>
    </section>
  );
}

const extras = [
  ["Never stare at a blank page", "Give it a topic and get a script to edit. Needs Apple Intelligence."],
  ["Look good in a dark room", "Your screen becomes a soft light, with the script still on it."],
  ["Catch clunky lines early", "Hear your script read aloud before you record."],
  ["Your notes on every call", "Keep your script on screen over other apps and video calls."],
  ["Film it a part at a time", "Record in shots. Romy joins them into one video."],
  ["Film in landscape too", "Turn the phone and the script moves beside the lens."],
];

const faqs: [string, ReactNode][] = [
  ["Do I need an account?", "No. Open Romy, add a script and hit record."],
  [
    "Will people see I'm reading?",
    "Your eyes stay by the lens, where the line you're on sits. Talk around a few points to sound even more like yourself.",
  ],
  ["Can you see my scripts or videos?", "No. They stay on your iPhone unless you share them."],
  [
    "What does it cost?",
    <>
      {pricing.yearly} a year or {pricing.monthly} a month, each with {pricing.trialDays} days free, or {pricing.once} once (US
      prices).{" "}
      <Link href="/#pricing" className="font-bold text-ink underline decoration-pop decoration-2 underline-offset-2">See pricing</Link>
    </>,
  ],
  ["Is there an Android or Mac version?", "Not yet. iPhone only for now."],
];

// The three steps' cards take turns of Bright pop's colours.
const stepColors = ["bg-sun", "bg-white", "bg-blush"];
const extraColors = ["bg-white", "bg-sun", "bg-white", "bg-blush", "bg-white", "bg-sun"];
const heading = "text-[2.15rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-ink sm:text-5xl";

export default function Home() {
  return (
    <>
      <RotatingHero />

      <section className="border-y-2 border-ink bg-white py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className={`text-center ${heading}`}>
            <Headline text="From script to video in minutes" word="minutes" />
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className={`rounded-[22px] border-2 border-ink p-6 ${stepColors[i]}`}>
                <h3 className="text-xl font-extrabold text-ink">{i + 1}. {title}</h3>
                <p className="mt-1.5 text-[17px] leading-relaxed font-medium text-ink">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {features.map((feature, i) => (
        <FeatureRow key={feature.title} feature={feature} flip={i % 2 === 1} />
      ))}

      <div className="border-y-2 border-ink bg-white">
        <section className="px-4 pt-14 pb-2 text-center">
          <h2 className={heading}>
            <Headline text="More than a teleprompter" word="More" />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed font-medium text-muted">
            Practice speaking, for a new language or a long read.
          </p>
        </section>
        {practice.map((feature, i) => (
          <FeatureRow key={feature.title} feature={feature} flip={i % 2 === 1} />
        ))}
      </div>

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className={`text-center ${heading}`}>Also in Romy</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map(([title, text], i) => (
              <div key={title} className={`rounded-[22px] border-2 border-ink p-5 ${extraColors[i % extraColors.length]}`}>
                <h3 className="text-lg font-extrabold text-ink">{title}</h3>
                <p className="mt-1 text-[16px] leading-relaxed font-medium text-ink">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The one place for prices: Pricing in the header and footer, and the old /pricing address, land here. */}
      <section id="pricing" className="mx-auto max-w-5xl scroll-mt-6 px-4 pt-6 text-center">
        <h2 className={heading}>
          <Headline text="A fair price. No catches." word="No catches" />
        </h2>
        <PricingIntro className="mt-4" />
        <div className="mt-8">
          <PricingPlans />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-[28px] border-2 border-ink bg-sun px-5 py-10 text-center sm:px-12">
          <h2 className={heading}>Open it and start talking</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed font-medium text-ink">
            No account and nothing to upload. Your scripts and videos stay on your iPhone.
          </p>
          <div className="mt-7 flex justify-center">
            <AppStoreSoon />
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl scroll-mt-6 px-4 py-6">
        <h2 className={`text-center ${heading}`}>Common questions</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer], i) => (
            <details key={question} open={i < 2} className="group rounded-[22px] border-2 border-ink bg-white p-5">
              <summary className="cursor-pointer list-none text-lg font-extrabold text-ink marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {question}
                  <span aria-hidden="true" className="text-2xl leading-none text-pop transition-transform group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-[17px] leading-relaxed font-medium text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

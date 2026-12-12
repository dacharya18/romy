import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AppStoreSoon from "@/components/AppStoreSoon";
import { Headline } from "@/components/Marked";
import PricingPlans, { PricingIntro } from "@/components/PricingPlans";
import RotatingHero from "@/components/RotatingHero";
import { pricing } from "@/lib/pricing";

const steps = [
  ["Drop in your script", "Paste it, type it, or give Write it for me a topic and get a first draft."],
  ["Hit record and talk", "The words sit right under the lens and keep pace with you. Pause, take a breath, go off script for a bit. They wait."],
  ["Post it", "Add captions, save it to Photos, and share it wherever you post."],
];

// Each picture is a real screen in a phone with one real piece of it lifted out, drawn by the app repo's
// scripts/store/store-posters.swift in its "web" mode (the same art as the App Store pictures, without their headlines).
type Feature = { title: string; underline: string; text: string; art: string; alt: string };

const features: Feature[] = [
  {
    title: "Look at the camera, not your notes",
    underline: "camera",
    text: "We've all watched someone read off to the side of the camera. Romy puts the line you're on right under the lens, so your eyes stay where your viewers are. Before you hit record, it tells you if the phone needs to go up or down to sit at eye level.",
    art: "/art/2026-12/eye-line.png",
    alt: "Romy's camera with the script under the lens and the note Eyes level with the lens, shown larger beside the phone",
  },
  {
    title: "Never lose your place",
    underline: "place",
    text: "No more hunting for where you were. Romy listens and moves the script with you: no tapping, no chasing a scroll speed. Slow down, pause, riff for a second, and it waits. The words you've said turn warm, so you always know where you are. Rather have a steady scroll? Tap Auto and pick your speed.",
    art: "/art/2026-12/keeps-up.png",
    alt: "Romy's camera before recording, with the choice of following your voice or scrolling by itself at 1x, shown larger beside the phone",
  },
  {
    title: "Sound like you, not a script",
    underline: "you",
    text: "The best videos don't sound read. Jot down a few points, each on a line starting with a dash, and talk about them in your own words. Romy keeps your place and moves on when you start the next one.",
    art: "/art/2026-12/points.png",
    alt: "A few points on Romy's camera, the one being talked about in a soft box",
  },
  {
    title: "Speak English. Post in Spanish",
    underline: "Spanish",
    text: "Reach people who don't speak your language. Film in English and post with Spanish captions, or film in Italian and caption it in English. Captions come from what you said, word by word, and the translating happens right on your iPhone, in any language it can translate into.",
    art: "/art/2026-12/other-language-es.png",
    alt: "A take playing in Romy with Spanish captions, the caption lo que era shown larger beside the phone",
  },
  {
    title: "Cut the ums. Post it today",
    underline: "today",
    text: "Nobody needs to see the long pauses, the \"um\"s or the false starts. Cut them in one tap, and undo it if you liked it better before. Add captions in your style, fix any word, and it's ready to post.",
    art: "/art/2026-12/cut-ums.png",
    alt: "A take in Romy offering to make it 5 seconds shorter by cutting pauses, shown larger beside the phone",
  },
];

// The same script that follows your voice, used to practice rather than film.
const practice: Feature[] = [
  {
    title: "Speak it with confidence",
    underline: "confidence",
    text: "Get comfortable saying it out loud. Learning a language or working on your accent? Paste in a lesson, a news story or a few lines from a show you love, and pick Repeat. Romy says each sentence clearly in a natural voice, then it's your turn. At the end, replay the words it didn't catch, slower if you want.",
    art: "/art/2026-12/repeat.png",
    alt: "Romy's Repeat practice: a sentence on screen and Your turn, shown larger beside the phone",
  },
  {
    title: "Practice until it flows",
    underline: "flows",
    text: "Get a clean read without losing your place. For voice actors and narrators: pick Read and your script follows your voice, hands-free, with nothing recorded, so you can run it as many times as it takes. When the read feels right, switch to Voiceover and record just your voice as a WAV file.",
    art: "/art/2026-12/voice-actors.png",
    alt: "Romy recording a voiceover, the words already read in peach and the timer shown larger beside the phone",
  },
];

function FeatureRow({ feature, flip }: { feature: Feature; flip: boolean }) {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16">
      <div className={`text-center md:text-left ${flip ? "md:order-2" : ""}`}>
        <h2 className="font-serif text-4xl leading-tight text-balance text-forest sm:text-5xl">
          <Headline text={feature.title} word={feature.underline} />
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-700">{feature.text}</p>
      </div>
      <div className="mx-auto w-full max-w-[330px] md:max-w-[370px]">
        <Image src={feature.art} alt={feature.alt} width={660} height={1280} className="h-auto w-full" />
      </div>
    </section>
  );
}

const extras = [
  ["Never stare at a blank page", "Give Write it for me a topic and get a script you can make your own. Improve makes it shorter, simpler or into points. On iPhones with Apple Intelligence."],
  ["Look good in a dark room", "Filming somewhere dark? Tap the sun and your screen becomes a soft light, with your script still on it."],
  ["Catch clunky lines early", "Hear your script read aloud in a natural voice before you record, so you catch the clunky bits early."],
  ["Your notes on every call", "Keep your script on screen while you film in another camera app or hop on a video call."],
  ["Film it a part at a time", "Record one shot at a time. Done joins the shots into one video, up to an hour long."],
  ["Film in landscape too", "Phone on its side? The script moves beside the lens and the picture sits next to it."],
];

const faqs: [string, ReactNode][] = [
  ["Do I need an account?", "No. There's nothing to sign up for. Open Romy, add a script and hit record."],
  [
    "Will people see I'm reading?",
    "Your eyes stay right by the lens, because that's where the line you're on sits, and Romy helps you get the phone to eye level before you start. Want to sound even more like yourself? Talk around a few points instead of reading every word.",
  ],
  ["Can you see my scripts or videos?", "No. They never leave your iPhone unless you share them. No account, no ads, no tracking."],
  [
    "What does it cost?",
    <>
      {pricing.yearly} a year or {pricing.monthly} a month, both with the first {pricing.trialDays} days free, or {pricing.once} once (US
      prices). Not ready to choose? Close the plans in the app for {pricing.freeTakes} free tries.{" "}
      <Link href="/#pricing" className="font-semibold text-rust underline underline-offset-2">See pricing</Link>
    </>,
  ],
  ["Is there an Android or Mac version?", "Not yet. Romy is iPhone only for now."],
];

export default function Home() {
  return (
    <>
      <RotatingHero />

      <section className="bg-cream py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-serif text-4xl text-balance text-forest sm:text-5xl">
            <Headline text="From script to video in minutes" word="minutes" />
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="rounded-2xl border border-forest/10 bg-white/70 p-6 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-base font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-forest">{title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-gray-700">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {features.map((feature, i) => (
        <FeatureRow key={feature.title} feature={feature} flip={i % 2 === 1} />
      ))}

      <section className="bg-cream px-4 pt-14 pb-2 text-center">
        <h2 className="font-serif text-4xl text-balance text-forest sm:text-5xl">
          <Headline text="More than a teleprompter" word="More" />
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">
          Get comfortable speaking, whether it&apos;s a new language or a long read.
        </p>
      </section>
      <div className="bg-cream">
        {practice.map((feature, i) => (
          <FeatureRow key={feature.title} feature={feature} flip={i % 2 === 1} />
        ))}
      </div>

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-serif text-4xl text-balance text-forest sm:text-5xl">Also in Romy</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-forest/10 bg-cream p-5 shadow-sm">
                <h3 className="text-lg font-bold text-forest">{title}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-gray-700">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The one place for prices: Pricing in the header and footer, and the old /pricing address, land here. */}
      <section id="pricing" className="mx-auto max-w-5xl scroll-mt-6 px-4 pt-14 text-center">
        <h2 className="font-serif text-4xl text-balance text-forest sm:text-5xl">
          <Headline text="A fair price. No catches." word="No catches" />
        </h2>
        <PricingIntro className="mt-4" />
        <div className="mt-8">
          <PricingPlans />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-3xl bg-forest px-5 py-10 text-center sm:px-12">
          <h2 className="font-serif text-4xl text-balance text-cream sm:text-5xl">Open it and start talking</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-sand-deep">
            No account, nothing to upload, no waiting around. Everything runs on your iPhone, so Romy&apos;s ready the moment you are, and your scripts and videos stay yours.
          </p>
          <div className="mt-7 flex justify-center">
            <AppStoreSoon light />
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl scroll-mt-6 px-4 py-6">
        <h2 className="text-center font-serif text-4xl text-balance text-forest sm:text-5xl">Common questions</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer], i) => (
            <details key={question} open={i < 2} className="group rounded-2xl border border-forest/10 bg-cream p-5 shadow-sm">
              <summary className="cursor-pointer list-none text-lg font-bold text-forest marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {question}
                  <span aria-hidden="true" className="text-rust transition-transform group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-[17px] leading-relaxed text-gray-700">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AppStoreSoon from "@/components/AppStoreSoon";
import { Headline } from "@/components/Marked";
import PricingPlans, { PricingIntro } from "@/components/PricingPlans";
import RotatingHero from "@/components/RotatingHero";
import { pricing } from "@/lib/pricing";

const steps = [
  ["Add your script", "Paste what you have, type it, or let Write it for me draft one from a topic."],
  ["Press record and talk", "The words sit right under the lens and move as you speak. Pause or go off script and they wait for you."],
  ["Save or share", "Save the take to Photos, add captions, or share it to any app."],
];

// Each picture is a real screen in a phone with one real piece of it lifted out, drawn by the app repo's
// scripts/store/store-posters.swift in its "web" mode (the same art as the App Store pictures, without their headlines).
type Feature = { title: string; underline: string; text: string; art: string; alt: string };

const features: Feature[] = [
  {
    title: "Look at the camera, not your notes",
    underline: "camera",
    text: "The line you're reading sits right under the lens, so your eyes stay close to it. Before you record, Romy tells you when to raise or lower the phone to eye level, and when it's right.",
    art: "/art/2026-12/eye-line.png",
    alt: "Romy's camera with the script under the lens and the note Eyes level with the lens, shown larger beside the phone",
  },
  {
    title: "Just talk. It keeps up",
    underline: "keeps up",
    text: "Romy listens as you speak and moves the script along with you. The words you've said turn warm, so you never lose your place. Rather keep a steady pace? Tap Auto and set the speed.",
    art: "/art/2026-12/keeps-up.png",
    alt: "Romy's camera before recording, with the choice of following your voice or scrolling by itself at 1x, shown larger beside the phone",
  },
  {
    title: "Talk around a few points",
    underline: "points",
    text: "Not every video needs a script. Start a line with a dash and it becomes a point. Say it in your own words, and Romy moves on when you start the next one, so you sound like yourself.",
    art: "/art/2026-12/points.png",
    alt: "A few points on Romy's camera, the one being talked about in a soft box",
  },
  {
    title: "Captions in another language",
    underline: "language",
    text: "Speak English and caption it in Spanish, or speak Italian and caption it in English. Captions come from what you said, word by word, and the translating happens on your iPhone. Romy offers every language your iPhone can translate into.",
    art: "/art/2026-12/other-language.png",
    // Until the Spanish captions are captured on an iPhone: the real list of languages to caption in.
    alt: "Romy's captions page with the list of languages to caption in, a few of them shown larger",
  },
  {
    title: "Cut the ums. Post it today",
    underline: "today",
    text: "Cut the pauses, \"um\"s and restarts in one tap, and undo it if you like. Add captions in your style, fix any word, then save it to Photos or share it.",
    art: "/art/2026-12/cut-ums.png",
    alt: "A take in Romy offering to make it 5 seconds shorter by cutting pauses, shown larger beside the phone",
  },
];

// The same script that follows your voice, used to practice rather than film.
const practice: Feature[] = [
  {
    title: "Hear it. Then say it",
    underline: "say it",
    text: "Learning a language or working on an accent? Paste in a lesson, a news story or lines from a show and pick Repeat. Romy says each sentence clearly in a natural voice, then listens while you say it back. Afterwards, hear the words it didn't catch again, slower if you like.",
    art: "/art/2026-12/repeat.png",
    alt: "Romy's Repeat practice: a sentence on screen and Your turn, shown larger beside the phone",
  },
  {
    title: "Rehearse every read",
    underline: "read",
    text: "For voice actors and narrators. Pick Read and the script follows your voice hands-free, with nothing recorded, as many times as you like. When the read is right, Voiceover records just your voice and saves it as a WAV file.",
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
  ["Write it for me", "No script yet? Give it a topic and get one you can change. Improve makes it shorter, simpler or into points. On iPhones with Apple Intelligence."],
  ["A light for your face", "Tap the sun and the screen turns into a soft light, with your script still on it."],
  ["Hear it first", "A natural voice reads your script aloud, so you know how it sounds before you record."],
  ["Over other apps", "Keep your script in view while you film in another camera app or join a video call."],
  ["Record in shots", "Film it a part at a time. Done joins the shots into one video, up to an hour long."],
  ["On its side too", "Turn the phone and the script moves beside the lens, with the picture next to it."],
];

const faqs: [string, ReactNode][] = [
  ["Do I need an account?", "No. There's nothing to sign up for. Open Romy, add a script and press record."],
  [
    "Will people see I'm reading?",
    "Romy keeps the line you're reading right under the lens, so your eyes stay close to it. Before you record, it helps you hold the phone at eye level. Talking around a few points instead of reading every word helps too.",
  ],
  ["Can you see my scripts or videos?", "No. They stay on your iPhone. There's no account, no server, no ads and no tracking."],
  [
    "What does it cost?",
    <>
      {pricing.yearly} a year or {pricing.monthly} a month, both with the first {pricing.trialDays} days free, or {pricing.once} once (US
      prices). Not ready to choose? Tap Not now in the app for {pricing.freeTakes} free takes.{" "}
      <Link href="/#pricing" className="font-semibold text-rust underline underline-offset-2">See pricing</Link>
    </>,
  ],
  ["Is there an Android or Mac version?", "Not yet. Romy is on iPhone for now."],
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
          A script that listens is good for practice too: a new language, an accent, a read you want to get right.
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
            No account to make, nothing to upload. The listening, captions, voice and writing help all happen right on your iPhone, so Romy is ready the moment you are, and your scripts and videos stay with you.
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

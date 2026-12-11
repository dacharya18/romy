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

const features: { title: string; underline: string; text: string; screen: string; alt: string }[] = [
  {
    title: "Look at the camera, not your notes",
    underline: "camera",
    text: "The line you're reading sits right under the lens, so your eyes stay close to it. Turn on A few words at a time and Romy shows three to five words in one spot, with the next ones waiting just below. Before you record, it tells you when to raise or lower the phone to eye level.",
    screen: "/screens/2026-12/few-words.png",
    alt: "Romy's camera showing a few words at a time right under the lens, the next words faint below",
  },
  {
    title: "Just talk. It keeps up",
    underline: "keeps up",
    text: "Romy listens as you speak and moves the script along with you. The words you've said turn warm, so you never lose your place. Rather keep a steady pace? Tap Auto and set the speed.",
    screen: "/screens/2026-12/auto.png",
    alt: "Romy's camera before recording, with the choice of following your voice or scrolling by itself at 1x",
  },
  {
    title: "Talk around a few points",
    underline: "points",
    text: "Not every video needs a script. Start a line with a dash and it becomes a point. Say it in your own words, and Romy moves on when you start the next one, so you sound like yourself.",
    screen: "/screens/2026-12/points.png",
    alt: "A few points on Romy's camera, the one being talked about in a soft box",
  },
  {
    title: "Captions done. Post it today",
    underline: "today",
    text: "Captions come from what you said, word by word. Fix any word, pick a style, and cut the long pauses and \"um\"s in one tap. Then save it to Photos or share it.",
    screen: "/screens/2026-12/captions.png",
    alt: "Captions on a take in Romy, with the styles to pick from",
  },
];

const extras = [
  ["Write it for me", "Give it a topic and get a script you can change. Improve makes one shorter, simpler or into points. Needs Apple Intelligence."],
  ["Practice without recording", "Read follows your voice with nothing recorded, for a meeting or a run-through. Repeat says each sentence, then listens while you say it back."],
  ["Hear it first", "A natural voice reads your script aloud, so you know how it sounds before you record."],
  ["Over other apps", "Keep your script in view while you film in another camera app or join a video call."],
  ["Record in shots", "Stop between parts and carry on when you're ready. Done joins the shots into one video, up to an hour long."],
  ["On its side too", "Turn the phone and the script stays by the lens, with the picture beside it."],
];

const faqs: [string, ReactNode][] = [
  ["Do I need an account?", "No. There's nothing to sign up for. Open Romy, add a script and press record."],
  [
    "Will people see I'm reading?",
    "Romy keeps the line you're reading right under the lens, and can show a few words at a time in one spot so your eyes barely move. Before you record, it helps you hold the phone at eye level. Talking around a few points instead of reading every word helps too.",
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

function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="rounded-[2.6rem] bg-[#161616] p-2.5 shadow-xl shadow-forest/20">
      <Image src={src} alt={alt} width={603} height={1311} priority={priority} className="h-auto w-full rounded-[2.1rem]" />
    </div>
  );
}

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
        <section key={feature.title} className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16">
          <div className={`text-center md:text-left ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <h2 className="font-serif text-4xl leading-tight text-balance text-forest sm:text-5xl">
              <Headline text={feature.title} word={feature.underline} />
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">{feature.text}</p>
          </div>
          <div className="mx-auto w-full max-w-[280px] md:max-w-[300px]">
            <Phone src={feature.screen} alt={feature.alt} />
          </div>
        </section>
      ))}

      <section className="bg-cream py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-serif text-4xl text-balance text-forest sm:text-5xl">Also in Romy</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-forest/10 bg-white/70 p-5 shadow-sm">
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
          <Headline text="Pay yearly, monthly or once." word="once" />
        </h2>
        <PricingIntro className="mt-4" />
        <div className="mt-8">
          <PricingPlans />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-3xl bg-forest px-5 py-10 text-center sm:px-12">
          <h2 className="font-serif text-4xl text-cream sm:text-5xl">Your words stay on your iPhone</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-sand-deep">
            There&apos;s no account, no server and no tracking. Speech, captions, the voice and writing help all run on your iPhone, so your scripts and videos never leave it unless you share them.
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

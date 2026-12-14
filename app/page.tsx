import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AppStoreSoon from "@/components/AppStoreSoon";
import { Headline } from "@/components/Marked";
import PricingPlans, { PricingIntro } from "@/components/PricingPlans";
import RotatingHero from "@/components/RotatingHero";
import { pricing } from "@/lib/pricing";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const steps = [
  ["Add your script", "Paste it, type it, or get a first draft from a topic."],
  ["Hit record and talk", "The words sit under the lens and wait when you pause."],
  ["Post it", "Add captions, then save or share."],
];

// Each step has its own colour and sign, so the three read as three moves (owner, 12 Dec 2026: they all
// looked the same). Dark words on every colour, well past AA.
const stepLooks = [
  { card: "bg-peach", icon: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </>
  ) },
  { card: "bg-sand", icon: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" fill="#D64532" stroke="none" />
    </>
  ) },
  { card: "bg-sage", icon: (
    <>
      <path d="M12 3v12M7 8l5-5 5 5" />
      <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
    </>
  ) },
];

// Each picture is a real screen in a phone with one real piece of it lifted out, drawn by the app repo's
// scripts/store/store-posters.swift in its "web" mode (the same art as the App Store pictures, without their headlines).
type Feature = { title: string; underline: string; text: string; art: string; alt: string };

const features: Feature[] = [
  {
    title: "Look at the camera, not your notes",
    underline: "camera",
    text: "The line you're reading sits right under the lens, so your eyes stay on your viewers. Romy also tells you when the phone is at eye level.",
    art: "/art/2026-12-14/eye-line.png",
    alt: "Romy's camera with the script right under the lens, above a woman on the camera (an illustration, made with AI), and the note Eyes level with the lens, shown larger beside the phone",
  },
  {
    title: "Go at your own pace",
    underline: "own pace",
    text: "Romy listens and scrolls with you. Pause or go off script and it waits. Rather have a steady scroll? Pick Auto and set the speed.",
    art: "/art/2026-12-14/keeps-up.png",
    alt: "Romy's camera before recording, the script above a woman on it (an illustration, made with AI), with the choice of following your voice or scrolling by itself at 1x, shown larger beside the phone",
  },
  {
    title: "Read your script in any camera app",
    underline: "any camera app",
    text: "Tap Over other apps and your script floats on top of the iPhone's Camera app or a video call, still following your voice. Film where you always do.",
    art: "/art/2026-12-14/over-other-apps.png",
    alt: "Romy's script floating in a small window over the iPhone's Camera app while a man films (an illustration, made with AI), the window shown larger",
  },
  {
    title: "Sound like you, not a script",
    underline: "you",
    text: "Write a few points instead of every word and talk around them. Romy moves on when you start the next one.",
    art: "/art/2026-12-14/points.png",
    alt: "A few points above Romy's camera while a man films (an illustration, made with AI), the one being talked about in a soft box, shown larger",
  },
  {
    title: "Say it once. Caption it in another language",
    underline: "another language",
    text: "Spanish, French, Japanese and 20 more. The captions come from what you said, translated on your iPhone, and it works the other way round too.",
    art: "/art/2026-12-14/other-language-es.png",
    alt: "A take of a man (an illustration, made with AI) playing in Romy with Spanish captions, the caption lo que era shown larger beside the phone",
  },
  {
    title: "Cut the ums. Post it today",
    underline: "today",
    text: "Cut the pauses, \"um\"s and false starts in one tap. Add captions and it's ready to post.",
    art: "/art/2026-12-14/cut-ums.png",
    alt: "A take of a woman (an illustration, made with AI) in Romy, offering to make it 5 seconds shorter by cutting pauses, shown larger beside the phone",
  },
];

// The same script that follows your voice, used to practice rather than film.
const practice: Feature[] = [
  {
    title: "Speak it with confidence",
    underline: "confidence",
    text: "For learning a language or working on an accent. Pick Repeat: Romy says each sentence in a natural voice, then you say it back.",
    art: "/art/2026-12-14/repeat.png",
    alt: "Romy's Repeat practice: a sentence on screen and Your turn, shown larger beside the phone",
  },
  {
    title: "Practice until it flows",
    underline: "flows",
    text: "For voice actors and narrators. Rehearse hands-free with Read, then record just your voice with Voiceover, saved as a WAV file.",
    art: "/art/2026-12-14/voice-actors.png",
    alt: "Romy recording a voiceover, the words already read turning peach, shown larger beside the phone",
  },
];

function FeatureRow({ feature, flip }: { feature: Feature; flip: boolean }) {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16">
      <div className={`text-center md:text-left ${flip ? "md:order-2" : ""}`}>
        <h2 className="text-[2rem] font-extrabold tracking-[-0.025em] leading-tight text-balance text-white sm:text-[2.7rem]">
          <Headline text={feature.title} word={feature.underline} />
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-[#BDB6AF]">{feature.text}</p>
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

// The answers as plain words too, for search engines (FAQPage below). Only true, checked answers.
const faqs: [string, ReactNode, string?][] = [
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
      <Link href="/#pricing" className="font-semibold text-peach underline underline-offset-2">See pricing</Link>
    </>,
    `${pricing.yearly} a year or ${pricing.monthly} a month, each with ${pricing.trialDays} days free, or ${pricing.once} once (US prices).`,
  ],
  [
    "Can I post my videos to TikTok, Instagram or YouTube?",
    "Yes. Film upright or with your iPhone on its side, add captions if you like, then share the video to any app from your iPhone's share sheet.",
  ],
  [
    "Which languages does it follow?",
    "We test English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Chinese and Hindi. Other languages work where your iPhone supports them.",
  ],
  ["Is there an Android or Mac version?", "Not yet. iPhone only for now."],
];

/** What the page is about, in the words search engines read (schema.org). No ratings or reviews until there are real
 *  ones; prices and the App Store link go in once Romy is out. */
const structured = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site}/#novara`, name: "Novara LLC", email: "romy@novarasolutions.app", brand: { "@type": "Brand", name: "Romy" } },
    { "@type": "WebSite", "@id": `${site}/#website`, url: site, name: "Romy", publisher: { "@id": `${site}/#novara` }, inLanguage: "en" },
    {
      "@type": "MobileApplication",
      name: "Romy",
      alternateName: "Romy Teleprompter",
      url: site,
      image: `${site}/app-icon.png`,
      operatingSystem: "iOS 26 or later",
      applicationCategory: "MultimediaApplication",
      description:
        "A teleprompter app for iPhone that follows your voice. The script sits right under the camera and scrolls as you talk, for videos, video calls and webinars, with captions in 20+ languages and practice modes for speaking.",
      publisher: { "@id": `${site}/#novara` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer, plain]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: plain ?? String(answer) },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
      <RotatingHero />

      <section className="bg-[#121214] py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">
            <Headline text="From script to video in minutes" word="minutes" />
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className={`rounded-2xl p-6 text-[#1A120D] ${stepLooks[i].card}`}>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b0b0c] text-base font-extrabold text-white">{i + 1}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                    {stepLooks[i].icon}
                  </svg>
                </div>
                <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed font-medium">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {features.map((feature, i) => (
        <FeatureRow key={feature.title} feature={feature} flip={i % 2 === 1} />
      ))}

      <section className="bg-[#121214] px-4 pt-14 pb-2 text-center">
        <h2 className="text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">
          <Headline text="More than a teleprompter" word="More" />
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#BDB6AF]">
          Practice speaking, for a new language or a long read.
        </p>
      </section>
      <div className="bg-[#121214]">
        {practice.map((feature, i) => (
          <FeatureRow key={feature.title} feature={feature} flip={i % 2 === 1} />
        ))}
      </div>

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Also in Romy</h2>
          {/* A plain list, not six boxes the same size (unvibe check, owner's go, 12 Dec 2026). */}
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

      {/* The one place for prices: Pricing in the header and footer, and the old /pricing address, land here. */}
      <section id="pricing" className="mx-auto max-w-5xl scroll-mt-6 px-4 pt-14 text-center">
        <h2 className="text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">
          <Headline text="A fair price. No catches." word="No catches" />
        </h2>
        <PricingIntro className="mt-4" />
        <div className="mt-8">
          <PricingPlans />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-3xl border border-peach/40 bg-[#17171A] px-5 py-10 text-center sm:px-12">
          <h2 className="text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Open it and start talking</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#BDB6AF]">
            No account and nothing to upload. Your scripts and videos stay on your iPhone.
          </p>
          <div className="mt-7 flex justify-center">
            <AppStoreSoon />
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl scroll-mt-6 px-4 py-6">
        <h2 className="text-center text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Common questions</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer], i) => (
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
    </>
  );
}

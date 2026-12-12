"use client";

import Image from "next/image";
import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import AppStoreSoon from "./AppStoreSoon";
import { Sticker } from "./Marked";

/** Each step of the hero: the words that finish "Always know what to say…" (the app's first screen
 *  says the same), the tab under the button, and the real app screen the phone shows for it. The
 *  woman on the camera is made with AI, so that phone is labelled Illustration (owner, 12 Dec 2026). */
const slides = [
  { words: "on camera", tab: "Video", screen: "/screens/2026-12-12/camera.png", illustration: true, alt: "Romy's camera while filming: a woman talking to the camera (an illustration, made with AI), the script on a see-through panel right under the lens, the words already said in peach" },
  { words: "on video calls", tab: "Calls", screen: "/screens/2026-12c/call.png", illustration: false, alt: "Notes for a meeting in Romy, on a light page, the first words already said in peach" },
  { words: "in webinars", tab: "Webinars", screen: "/screens/2026-12c/webinar.png", illustration: false, alt: "The opening of a webinar in Romy, the words already said in peach" },
] as const;

const stepMs = 2000;

/** "Always know what to say" lights up a word at a time once, as if read out on the camera, then
 *  settles. The app's first screen does the same. */
const opening = ["Always", "know", "what", "to", "say"];

/** The view a link asks for, e.g. romy.video/?view=calls, or -1. Read from the address, which
 *  doesn't change while the page is open; -1 on the server. */
const noChanges = () => () => {};
function linkedView() {
  const view = new URLSearchParams(window.location.search).get("view")?.toLowerCase();
  return slides.findIndex((slide) => slide.tab.toLowerCase() === view);
}

/** Where each phone sits. Phones show only the middle one; wider screens show the ones either
 *  side too, smaller and turned slightly outwards. */
const placeClass = {
  center: "z-30 opacity-100",
  right: "z-20 translate-x-[60%] scale-90 opacity-0 md:translate-x-[72%] md:translate-y-[6%] lg:translate-y-[3%] md:rotate-[5deg] md:scale-[0.84] md:opacity-100 lg:translate-x-[88%] xl:translate-x-[100%]",
  left: "z-20 -translate-x-[60%] scale-90 opacity-0 md:-translate-x-[72%] md:translate-y-[6%] lg:translate-y-[3%] md:-rotate-[5deg] md:scale-[0.84] md:opacity-100 lg:-translate-x-[88%] xl:-translate-x-[100%]",
  back: "z-10 scale-[0.7] opacity-0",
} as const;

/** The centered hero in Bright pop: the headline's last words, on an orange block, and the phone below
 *  move through filming, video calls and webinars together. Tapping a tab picks one and stops the
 *  cycle; with Reduce Motion on, nothing moves on its own. Every line sits in the same grid cell, so
 *  nothing jumps. */
export default function RotatingHero() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  // A link can open on one view, which stays put, like a tapped tab.
  const linked = useSyncExternalStore(noChanges, linkedView, () => -1);
  const index = picked ?? (linked >= 0 ? linked : step);
  const auto = picked === null && linked < 0;
  const pick = (i: number) => setPicked(i);
  const [lit, setLit] = useState(-1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = opening.map((_, i) => window.setTimeout(() => setLit(i), 500 + i * 240));
    timers.push(window.setTimeout(() => setLit(-1), 500 + opening.length * 240 + 800));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (!auto) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setStep((i) => (i + 1) % slides.length);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [auto]);

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-10 pb-16 text-center sm:pt-16 lg:pt-10">
        <Sticker className="-rotate-3 bg-sun">The smart teleprompter for iPhone</Sticker>
        <h1 className="mt-5 text-[2.9rem] leading-[1.02] font-extrabold tracking-[-0.045em] text-balance text-ink sm:text-[4.2rem] lg:text-[4.1rem]">
          {opening.map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="transition-colors duration-200 motion-reduce:transition-none" style={{ color: i <= lit ? "var(--color-pop)" : undefined }}>{word}</span>
            </Fragment>
          ))}
          <span className="sr-only"> on camera, on video calls and in webinars.</span>
          <span aria-hidden="true" className="mt-2 grid justify-items-center">
            {slides.map((slide, i) => (
              <span
                key={slide.words}
                className="col-start-1 row-start-1 transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none"
                style={{
                  opacity: i === index ? 1 : 0,
                  transform: i === index ? "none" : `translateY(${i < index ? "-0.35em" : "0.35em"})`,
                }}
              >
                <span className="inline-block -rotate-[1.5deg] rounded-[0.28em] bg-pop px-[0.22em] pb-[0.1em] text-white">{slide.words}.</span>
              </span>
            ))}
          </span>
        </h1>

        <p className="mt-6 max-w-md text-[19px] leading-snug font-medium text-balance text-muted sm:text-xl lg:mt-4">
          It follows your voice and waits when you pause. No freezing, no starting over.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 lg:mt-6">
          <AppStoreSoon />
        </div>

        <div role="tablist" aria-label="Where Romy helps" className="mt-11 flex gap-2 lg:mt-7">
          {slides.map((slide, i) => (
            <button
              key={slide.tab}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls="hero-phone"
              onClick={() => pick(i)}
              className={`min-h-11 rounded-full border-2 border-ink px-4 text-base font-bold transition-colors sm:px-6 ${
                i === index ? "bg-ink text-white" : "text-ink hover:bg-white"
              }`}
            >
              {slide.tab}
            </button>
          ))}
        </div>

        {/* The phones: the view picked in the middle, the ones before and after it either side
            (on wider screens), all gliding one step left with each change. A tilted orange card
            sits behind the middle one, with two stickers over its edges. */}
        <div id="hero-phone" className="relative mt-10 grid w-[290px] sm:w-[320px] lg:mt-8 lg:w-[340px]">
          <div aria-hidden="true" className="absolute inset-x-[-12px] top-[34px] bottom-[-22px] rotate-[4deg] rounded-[2.8rem] bg-pop" />
          {slides.map((slide, i) => {
            const place = (i - index + slides.length) % slides.length;
            const side = place === 1 || place === slides.length - 1;
            return (
              <div
                key={slide.screen}
                aria-hidden={place !== 0}
                onClick={side ? () => pick(i) : undefined}
                className={`relative col-start-1 row-start-1 transition-[translate,rotate,scale,opacity] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  placeClass[place === 0 ? "center" : place === 1 ? "right" : place === slides.length - 1 ? "left" : "back"]
                } ${side ? "cursor-pointer" : ""}`}
              >
                <div className="rounded-[2.6rem] bg-ink p-2.5">
                  {/* Dark while the screen loads, like the camera, never a white flash. */}
                  <div className="relative overflow-hidden rounded-[2.1rem] bg-ink">
                    {/* The Dynamic Island, where the iPhone has it, so the screen reads as a phone. */}
                    <div aria-hidden="true" className="absolute top-[1.3%] left-1/2 z-10 aspect-[125/37] w-[31%] -translate-x-1/2 rounded-full bg-black" />
                    <Image
                      src={slide.screen}
                      alt={place === 0 ? slide.alt : ""}
                      width={603}
                      height={1311}
                      priority={i === 0}
                      loading="eager"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                {slide.illustration && (
                  <span className="absolute -top-2 -right-4 rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">Illustration</span>
                )}
              </div>
            );
          })}
          <Sticker edged className="absolute top-[45%] -left-8 z-40 -rotate-6 bg-white sm:-left-12">Waits when you pause</Sticker>
          <Sticker edged className="absolute top-[72%] -right-7 z-40 rotate-[5deg] bg-sun sm:-right-12">Ums cut in one tap</Sticker>
        </div>
      </div>
    </section>
  );
}
